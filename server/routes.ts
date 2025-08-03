import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { setupGoogleAuth } from "./googleAuth";
import session from "express-session";
import passport from "passport";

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

  // Auth routes
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      // Check Google OAuth user first
      if (req.user) {
        return res.json(req.user);
      }
      
      // Check Replit Auth user
      if (req.isAuthenticated()) {
        const userId = (req.user as any).claims.sub;
        const user = await storage.getUser(userId);
        return res.json(user);
      }
      
      return res.status(401).json({ message: "Unauthorized" });
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Logout route
  app.post('/api/auth/logout', (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Credit management routes
  app.get("/api/user/credits", async (req: any, res) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      
      res.json({
        penoraCredits: user.penoraCredits || "100",
        imagegeneCredits: user.imagegeneCredits || "50",
        totalCreditsUsed: user.totalCreditsUsed || "0"
      });
    } catch (error) {
      console.error("Error fetching credits:", error);
      res.status(500).json({ message: "Failed to fetch credits" });
    }
  });

  // Generate auth token for iframe integration
  app.get('/api/auth/token', async (req: any, res) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      
      // Generate a simple token with user info (in production, use proper JWT)
      const token = Buffer.from(JSON.stringify({
        userId: user.id,
        email: user.email,
        timestamp: Date.now()
      })).toString('base64');
      
      res.json({ token });
    } catch (error) {
      console.error("Error generating auth token:", error);
      res.status(500).json({ message: "Failed to generate auth token" });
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

  // Generate auth token for Penora/ImageGene integration
  app.get("/api/auth/token", async (req: any, res) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Create a simple token with user info for iframe apps
      const token = Buffer.from(JSON.stringify({
        userId: user.id,
        email: user.email,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        penoraCredits: user.penoraCredits || "0",
        imagegeneCredits: user.imagegeneCredits || "0",
        timestamp: Date.now()
      })).toString('base64');

      res.json({ token });
    } catch (error) {
      console.error("Error generating token:", error);
      res.status(500).json({ message: "Failed to generate token" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
