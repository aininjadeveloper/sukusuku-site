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

      // Primary Penora URL (updated to stable production server)
      const penoraUrl = "https://penora-writer-developeraim.replit.app";
      const redirectUrl = `${penoraUrl}/?jwt_token=${ssoToken}&user_id=${userId}&email=${encodeURIComponent(user.email || '')}&first_name=${encodeURIComponent(user.firstName || '')}&last_name=${encodeURIComponent(user.lastName || '')}`;
      
      console.log(`SSO redirect for user ${userId} to Penora: ${redirectUrl}`);
      
      // Add server availability check before redirect
      try {
        const fetch = (await import('node-fetch')).default as any;
        
        // Create AbortController for timeout handling
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        try {
          const healthResponse = await fetch(`${penoraUrl}/health`, { 
            method: 'GET',
            signal: controller.signal,
            headers: { 'User-Agent': 'SukuSuku-Health-Check' }
          });
          clearTimeout(timeoutId);
          
          if (healthResponse.ok) {
            res.redirect(redirectUrl);
            return;
          }
        } catch (healthError) {
          console.log('Health check failed, trying main URL:', healthError.message);
        }
        
        clearTimeout(timeoutId);
        
        // If health check fails, try the main URL
        const mainController = new AbortController();
        const mainTimeoutId = setTimeout(() => mainController.abort(), 3000);
        
        try {
          const mainResponse = await fetch(penoraUrl, { 
            method: 'HEAD',
            signal: mainController.signal,
            headers: { 'User-Agent': 'SukuSuku-SSO' }
          });
          clearTimeout(mainTimeoutId);
          
          if (mainResponse.ok) {
            res.redirect(redirectUrl);
            return;
          } else {
            throw new Error('Penora server returned non-200 status');
          }
        } catch (mainError) {
          clearTimeout(mainTimeoutId);
          throw new Error('Penora server unavailable');
        }
      } catch (fetchError) {
        console.error('Penora server check failed:', fetchError);
        // Return a user-friendly error page instead of JSON
        res.status(503).send(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Penora Temporarily Unavailable - SukuSuku™.ai</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              * { box-sizing: border-box; margin: 0; padding: 0; }
              body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', system-ui, sans-serif; 
                background: linear-gradient(135deg, #000000 0%, #111111 100%);
                color: #ffffff; 
                display: flex; 
                align-items: center; 
                justify-content: center; 
                min-height: 100vh; 
                text-align: center;
                line-height: 1.6;
              }
              .container { 
                max-width: 600px; 
                padding: 2rem;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(244, 0, 9, 0.2);
                border-radius: 16px;
                backdrop-filter: blur(10px);
              }
              .logo { 
                color: #F40009; 
                font-size: 2.5rem; 
                font-weight: 700; 
                margin-bottom: 1rem;
                text-shadow: 0 0 20px rgba(244, 0, 9, 0.3);
              }
              .status-code { 
                color: #F40009; 
                font-size: 4rem; 
                font-weight: 700; 
                margin: 1rem 0;
                opacity: 0.9;
              }
              .title { 
                font-size: 1.8rem; 
                font-weight: 600; 
                margin-bottom: 1.5rem;
                color: #ffffff;
              }
              .message { 
                margin: 1rem 0; 
                color: #cccccc; 
                font-size: 1.1rem;
              }
              .highlight { color: #F40009; font-weight: 600; }
              .btn-group { margin-top: 2rem; display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
              .btn { 
                background: #F40009; 
                color: white; 
                border: none; 
                padding: 14px 28px; 
                border-radius: 10px; 
                font-size: 1rem; 
                font-weight: 600;
                cursor: pointer; 
                transition: all 0.3s ease;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 8px;
              }
              .btn:hover { 
                background: #d4000a; 
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(244, 0, 9, 0.3);
              }
              .btn-secondary {
                background: transparent;
                border: 2px solid rgba(244, 0, 9, 0.5);
                color: #F40009;
              }
              .btn-secondary:hover {
                background: rgba(244, 0, 9, 0.1);
                border-color: #F40009;
                transform: translateY(-2px);
              }
              .support-text { 
                margin-top: 2rem; 
                font-size: 0.95rem; 
                color: #888;
                padding-top: 1.5rem;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
              }
              .pulse { animation: pulse 2s infinite; }
              @keyframes pulse {
                0%, 100% { opacity: 0.8; }
                50% { opacity: 1; }
              }
              @media (max-width: 600px) {
                .container { margin: 1rem; padding: 1.5rem; }
                .logo { font-size: 2rem; }
                .status-code { font-size: 3rem; }
                .title { font-size: 1.5rem; }
                .btn-group { flex-direction: column; align-items: stretch; }
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="logo pulse">SukuSuku™.ai</div>
              <div class="status-code">503</div>
              <h1 class="title">Penora is Temporarily Unavailable</h1>
              
              <div class="message">
                Our <span class="highlight">AI Writing Platform</span> is currently experiencing high traffic 
                or undergoing scheduled maintenance.
              </div>
              
              <div class="message">
                ✅ Your account and <span class="highlight">${user.penoraCredits || 100} credits</span> are completely safe<br>
                ⏱️ Service typically resumes within 2-5 minutes<br>
                🔄 We're working to restore access immediately
              </div>
              
              <div class="btn-group">
                <button class="btn" onclick="window.location.reload()">
                  🔄 Try Again
                </button>
                <a href="/" class="btn btn-secondary">
                  🏠 Back to Home
                </a>
              </div>
              
              <div class="support-text">
                <strong>Need immediate assistance?</strong><br>
                Contact our support team: <a href="mailto:hello@sukusuku.ai" style="color: #F40009;">hello@sukusuku.ai</a><br>
                <small>Reference ID: ${userId} | Timestamp: ${new Date().toISOString()}</small>
              </div>
            </div>
          </body>
          </html>
        `);
      }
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



  // Contact form endpoint with email functionality
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email address' });
      }

      // Import MailerSend for email sending
      const { MailerSend, EmailParams, Sender, Recipient } = await import('mailersend');
      
      if (!process.env.MAILERSEND_API_TOKEN) {
        console.error('MAILERSEND_API_TOKEN not configured');
        return res.status(500).json({ message: 'Email service not configured' });
      }

      const mailerSend = new MailerSend({
        apiKey: process.env.MAILERSEND_API_TOKEN,
      });

      // Send notification email to hello@sukusuku.ai
      const adminEmailParams = new EmailParams()
        .setFrom(new Sender("noreply@sukusuku.ai", "SukuSuku™.ai Contact Form"))
        .setTo([new Recipient("hello@sukusuku.ai", "SukuSuku Team")])
        .setSubject(`New Contact Form Submission from ${name}`)
        .setHtml(`
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
              .header { background: #000; color: #fff; padding: 20px; text-align: center; }
              .logo { color: #F40009; font-size: 24px; font-weight: bold; }
              .content { background: #fff; padding: 30px; border-radius: 8px; margin: 20px 0; }
              .field { margin: 15px 0; padding: 10px; background: #f5f5f5; border-radius: 4px; }
              .label { font-weight: bold; color: #F40009; }
              .message-box { background: #fff; border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin-top: 10px; }
              .footer { text-align: center; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <div class="logo">SukuSuku™.ai</div>
                <p>New Contact Form Submission</p>
              </div>
              <div class="content">
                <h2>Contact Form Details</h2>
                <div class="field">
                  <div class="label">Name:</div>
                  <div>${name}</div>
                </div>
                <div class="field">
                  <div class="label">Email:</div>
                  <div>${email}</div>
                </div>
                <div class="field">
                  <div class="label">Message:</div>
                  <div class="message-box">${message.replace(/\n/g, '<br>')}</div>
                </div>
                <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
              </div>
              <div class="footer">
                <p>SukuSuku™.ai Contact Form | Automated Message</p>
              </div>
            </div>
          </body>
          </html>
        `)
        .setText(`
          New Contact Form Submission
          
          Name: ${name}
          Email: ${email}
          Message: ${message}
          
          Submitted: ${new Date().toLocaleString()}
        `);

      // Send thank you email to the user
      const userEmailParams = new EmailParams()
        .setFrom(new Sender("hello@sukusuku.ai", "SukuSuku™.ai Team"))
        .setTo([new Recipient(email, name)])
        .setSubject("Thank you for contacting SukuSuku™.ai!")
        .setHtml(`
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #000 0%, #111 100%); }
              .header { text-align: center; padding: 30px 20px; }
              .logo { color: #F40009; font-size: 32px; font-weight: bold; margin-bottom: 10px; }
              .tagline { color: #F40009; font-size: 16px; margin-bottom: 20px; }
              .content { background: #fff; padding: 40px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
              .greeting { font-size: 24px; font-weight: bold; color: #000; margin-bottom: 20px; }
              .message { color: #333; margin: 15px 0; font-size: 16px; }
              .highlight { color: #F40009; font-weight: bold; }
              .footer { text-align: center; color: #999; font-size: 14px; margin-top: 30px; }
              .social { margin: 20px 0; text-align: center; }
              .social a { color: #F40009; text-decoration: none; margin: 0 10px; }
              .cta { background: #F40009; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <div class="logo">SukuSuku™.ai</div>
                <div class="tagline">From Script to Screen. With AI.</div>
              </div>
              <div class="content">
                <div class="greeting">Hi ${name}! 👋</div>
                
                <div class="message">
                  Thank you for reaching out to <span class="highlight">SukuSuku™.ai</span>! We've received your message and are excited to connect with you.
                </div>
                
                <div class="message">
                  <strong>Your message:</strong><br>
                  "${message}"
                </div>
                
                <div class="message">
                  Our team will review your inquiry and get back to you within <span class="highlight">24 hours</span>. In the meantime, feel free to explore our AI creative tools:
                </div>
                
                <div class="message">
                  🎬 <strong>Penora</strong> - AI Writing Platform for scripts and books<br>
                  🎨 <strong>ImageGene</strong> - AI Image Generation<br>
                  🎵 <strong>Audioku</strong> - AI Music & Voiceover (Coming Soon)<br>
                  🎥 <strong>Cineku</strong> - AI Video Generation (Coming Soon)
                </div>
                
                <div class="social">
                  <p>Connect with us:</p>
                  <a href="mailto:hello@sukusuku.ai">hello@sukusuku.ai</a> • 
                  <a href="https://x.com/sukusukuai">@sukusukuai</a>
                </div>
              </div>
              
              <div class="footer">
                <p>SukuSuku™.ai - Empowering creators worldwide through AI</p>
                <p>Made with ❤️ @ SukuSukuai</p>
              </div>
            </div>
          </body>
          </html>
        `)
        .setText(`
          Hi ${name}!
          
          Thank you for reaching out to SukuSuku™.ai! We've received your message and are excited to connect with you.
          
          Your message: "${message}"
          
          Our team will review your inquiry and get back to you within 24 hours.
          
          Best regards,
          The SukuSuku™.ai Team
          
          ---
          SukuSuku™.ai - From Script to Screen. With AI.
          hello@sukusuku.ai | @sukusukuai
        `);

      // Send both emails
      await Promise.all([
        mailerSend.email.send(adminEmailParams),
        mailerSend.email.send(userEmailParams)
      ]);

      console.log(`Contact form submission: ${name} (${email}) - Email notifications sent`);
      
      res.json({ 
        success: true, 
        message: 'Message sent successfully! Check your email for confirmation.' 
      });

    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ 
        message: 'Failed to send message. Please try again or contact us directly at hello@sukusuku.ai' 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
