import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { AuthService } from "./authService";
import { loginSchema, registerSchema } from "@shared/schema";
import { ZodError } from "zod";
import { setupGoogleAuth } from "./googleAuth";
import session from "express-session";
import passport from "passport";
import jwt from "jsonwebtoken";

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware for Google Auth
  app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  }));

  app.use(passport.initialize());
  app.use(passport.session());

  // Setup both auth systems
  await setupAuth(app);
  setupGoogleAuth(app);

  // Email/Password Authentication Routes
  app.post('/api/auth/register', async (req, res) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      const { user, token } = await AuthService.register(validatedData);
      
      // Set secure HTTP-only cookie
      res.cookie('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      
      res.json({ 
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImageUrl: user.profileImageUrl,
          penoraCredits: user.penoraCredits,
          imagegeneCredits: user.imagegeneCredits,
        },
        message: 'Registration successful' 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: 'Validation error', 
          errors: error.errors 
        });
      }
      res.status(400).json({ 
        message: error instanceof Error ? error.message : 'Registration failed' 
      });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      const { user, token } = await AuthService.login(validatedData);
      
      // Set secure HTTP-only cookie
      res.cookie('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      
      res.json({ 
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImageUrl: user.profileImageUrl,
          penoraCredits: user.penoraCredits,
          imagegeneCredits: user.imagegeneCredits,
        },
        message: 'Login successful' 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: 'Validation error', 
          errors: error.errors 
        });
      }
      res.status(400).json({ 
        message: error instanceof Error ? error.message : 'Login failed' 
      });
    }
  });

  // Enhanced middleware to check both session and JWT token
  const enhancedAuth = async (req: any, res: any, next: any) => {
    // First check if user is authenticated via session (Google OAuth)
    if (req.isAuthenticated && req.isAuthenticated() && req.user?.claims?.sub) {
      return next();
    }

    // Check Google OAuth user
    if (req.user && req.user.id) {
      return next();
    }

    // Check JWT token from cookie
    const token = req.cookies.auth_token;
    if (token) {
      const user = await AuthService.getUserByToken(token);
      if (user) {
        req.user = { 
          claims: { sub: user.id },
          authUser: user,
          ...user
        };
        return next();
      }
    }

    return res.status(401).json({ message: "Unauthorized" });
  };

  // Enhanced Auth routes supporting both Google OAuth and email/password
  app.get('/api/auth/user', enhancedAuth, async (req: any, res) => {
    try {
      let user = req.user;
      
      // If user came from JWT token (email/password auth), use that data
      if (req.user.authUser) {
        user = req.user.authUser;
      }
      // If user came from Replit Auth, fetch from storage
      else if (req.user.claims?.sub) {
        const userId = req.user.claims.sub;
        user = await storage.getUser(userId);
      }
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        profileImageUrl: user.profileImageUrl,
        penoraCredits: user.penoraCredits,
        imagegeneCredits: user.imagegeneCredits,
      });
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Enhanced Logout route supporting both auth methods
  app.post('/api/auth/logout', async (req, res) => {
    try {
      // Handle JWT token logout
      const token = req.cookies.auth_token;
      if (token) {
        await AuthService.logout(token);
        res.clearCookie('auth_token');
      }
      
      // Handle session logout (Google OAuth)
      if (req.isAuthenticated && req.isAuthenticated()) {
        req.logout((err) => {
          if (err) {
            console.error("Session logout error:", err);
          }
        });
      }
      
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      console.error("Logout error:", error);
      res.status(500).json({ message: "Logout failed" });
    }
  });

  // Enhanced Credit management routes
  app.get("/api/user/credits", enhancedAuth, async (req: any, res) => {
    try {
      let user = req.user;
      
      // Get user data based on auth method
      if (req.user.authUser) {
        user = req.user.authUser;
      } else if (req.user.claims?.sub) {
        const userId = req.user.claims.sub;
        user = await storage.getUser(userId);
      }
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json({
        penoraCredits: user.penoraCredits || 100,
        imagegeneCredits: user.imagegeneCredits || 50,
        totalCreditsUsed: user.totalCreditsUsed || 0
      });
    } catch (error) {
      console.error("Error fetching credits:", error);
      res.status(500).json({ message: "Failed to fetch credits" });
    }
  });

  // Enhanced token generation for iframe integration
  app.get('/api/auth/token', enhancedAuth, async (req: any, res) => {
    try {
      let user = req.user;
      let userId = user.id;
      
      // Get user ID based on auth method
      if (req.user.authUser) {
        userId = req.user.authUser.id;
      } else if (req.user.claims?.sub) {
        userId = req.user.claims.sub;
        user = await storage.getUser(userId);
      }
      
      if (!user || !userId) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Generate proper JWT token for app integration
      const token = await AuthService.generateAppToken(userId, 'general');
      
      res.json({ token });
    } catch (error) {
      console.error("Error generating auth token:", error);
      res.status(500).json({ message: "Failed to generate auth token" });
    }
  });

  // App-specific token generation
  app.get('/api/auth/app-token/:appName', enhancedAuth, async (req: any, res) => {
    try {
      const { appName } = req.params;
      let userId = req.user.id;
      
      // Get user ID based on auth method
      if (req.user.authUser) {
        userId = req.user.authUser.id;
      } else if (req.user.claims?.sub) {
        userId = req.user.claims.sub;
      }
      
      if (!userId) {
        return res.status(404).json({ message: "User not found" });
      }
      
      if (!['penora', 'imagegene'].includes(appName.toLowerCase())) {
        return res.status(400).json({ message: 'Invalid app name' });
      }
      
      const appToken = await AuthService.generateAppToken(userId, appName);
      res.json({ token: appToken });
    } catch (error) {
      console.error("Error generating app token:", error);
      res.status(500).json({ message: "Failed to generate app token" });
    }
  });

  app.post("/api/user/credits/update", async (req: any, res) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { penoraCredits, imagegeneCredits } = req.body;
      const updatedUser = await storage.updateUserCredits(user.id, penoraCredits, imagegeneCredits);
      
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating credits:", error);
      res.status(500).json({ message: "Failed to update credits" });
    }
  });

  // Credit sync endpoint for external apps like Penora
  app.post("/api/credits/sync", enhancedAuth, async (req: any, res) => {
    try {
      let user = req.user;
      let userId = user.id;
      
      // Get user ID based on auth method
      if (req.user.authUser) {
        userId = req.user.authUser.id;
        user = req.user.authUser;
      } else if (req.user.claims?.sub) {
        userId = req.user.claims.sub;
        user = await storage.getUser(userId);
      }
      
      if (!user || !userId) {
        return res.status(401).json({ message: "User not found" });
      }

      const { penoraCreditsUsed, imagegeneCreditsUsed, timestamp } = req.body;
      
      // Calculate new credit amounts
      let newPenoraCredits = user.penoraCredits || 100;
      let newImagegeneCredits = user.imagegeneCredits || 50;
      
      if (penoraCreditsUsed) {
        newPenoraCredits = Math.max(0, newPenoraCredits - penoraCreditsUsed);
      }
      
      if (imagegeneCreditsUsed) {
        newImagegeneCredits = Math.max(0, newImagegeneCredits - imagegeneCreditsUsed);
      }
      
      // Update credits in database
      const updatedUser = await storage.updateUserCredits(userId, newPenoraCredits, newImagegeneCredits);
      
      console.log(`Credits synced for user ${userId}: Penora ${newPenoraCredits}, ImageGene ${newImagegeneCredits}`);
      
      res.json({
        success: true,
        penoraCredits: newPenoraCredits,
        imagegeneCredits: newImagegeneCredits,
        timestamp: timestamp || Date.now()
      });
    } catch (error) {
      console.error("Error syncing credits:", error);
      res.status(500).json({ message: "Failed to sync credits" });
    }
  });

  // SSO link for Penora - seamless login
  app.get("/penora_link", enhancedAuth, async (req: any, res) => {
    try {
      let user = req.user;
      let userId = user.id;
      
      // Get user data based on auth method
      if (req.user.authUser) {
        userId = req.user.authUser.id;
        user = req.user.authUser;
      } else if (req.user.claims?.sub) {
        userId = req.user.claims.sub;
        user = await storage.getUser(userId);
      }
      
      if (!user || !userId) {
        return res.status(401).json({ message: "User not found" });
      }

      // Generate short-lived JWT for SSO
      const now = Math.floor(Date.now() / 1000);
      const ssoToken = jwt.sign({
        sub: userId,
        email: user.email,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        picture: user.profileImageUrl,
        iss: "sukusuku.ai",
        aud: "penora",
        iat: now,
        exp: now + (20 * 60) // 20 minutes
      }, process.env.JWT_SECRET_KEY!);

      // Redirect to Penora with correct URL format and parameters
      const penoraUrl = "https://e1e07499-d292-4451-b55b-9647412a4052-00-3cl7v3i6gfvjy.spock.replit.dev";
      const redirectUrl = `${penoraUrl}/?jwt_token=${ssoToken}&user_id=${userId}&email=${encodeURIComponent(user.email || '')}&first_name=${encodeURIComponent(user.firstName || '')}&last_name=${encodeURIComponent(user.lastName || '')}`;
      
      console.log(`SSO redirect for user ${userId} to Penora: ${redirectUrl}`);
      res.redirect(redirectUrl);
    } catch (error) {
      console.error("Error generating Penora SSO link:", error);
      res.status(500).json({ message: "Failed to generate SSO link" });
    }
  });

  // Optional: Refresh token endpoint for long-running Penora sessions
  app.get("/penora_token", enhancedAuth, async (req: any, res) => {
    try {
      let user = req.user;
      let userId = user.id;
      
      // Get user data based on auth method
      if (req.user.authUser) {
        userId = req.user.authUser.id;
        user = req.user.authUser;
      } else if (req.user.claims?.sub) {
        userId = req.user.claims.sub;
        user = await storage.getUser(userId);
      }
      
      if (!user || !userId) {
        return res.status(401).json({ message: "User not found" });
      }

      // Generate fresh short-lived JWT
      const now = Math.floor(Date.now() / 1000);
      const refreshToken = jwt.sign({
        sub: userId,
        email: user.email,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        picture: user.profileImageUrl,
        iss: "sukusuku.ai",
        aud: "penora",
        iat: now,
        exp: now + (20 * 60) // 20 minutes
      }, process.env.JWT_SECRET_KEY!);

      res.json({ token: refreshToken });
    } catch (error) {
      console.error("Error generating fresh Penora token:", error);
      res.status(500).json({ message: "Failed to generate fresh token" });
    }
  });



  const httpServer = createServer(app);
  return httpServer;
}
