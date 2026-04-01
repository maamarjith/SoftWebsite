import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "amarsoft-secret-key-2026";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock Database
  const db = {
    services: [
      { id: 1, title: "Web Development", description: "Modern, scalable web applications built with React, Angular, and Node.js.", icon: "Globe", color: "from-blue-500 to-cyan-500" },
      { id: 2, title: "Mobile Apps", description: "Native and cross-platform mobile solutions for iOS and Android.", icon: "Smartphone", color: "from-purple-500 to-pink-500" },
      { id: 3, title: "AI & Machine Learning", description: "Custom AI models and data analytics to power your business intelligence.", icon: "Cpu", color: "from-orange-500 to-red-500" },
      { id: 4, title: "Cloud Solutions", description: "Secure cloud infrastructure, migration, and serverless architecture.", icon: "Cloud", color: "from-green-500 to-emerald-500" },
    ],
    projects: [
      { id: 1, title: "EcoTrack AI", category: "AI", image: "https://picsum.photos/seed/eco/800/600", tech: ["Python", "TensorFlow", "React"], desc: "AI-powered sustainability tracking platform for enterprises." },
      { id: 2, title: "FinStream", category: "Web", image: "https://picsum.photos/seed/fin/800/600", tech: ["Next.js", "Node.js", "PostgreSQL"], desc: "Real-time financial dashboard with predictive analytics." },
    ],
    blogs: [
      { id: 1, title: "The Future of AI in Enterprise Software", excerpt: "How generative AI is reshaping the way businesses operate.", author: "Amar Jith", date: "March 15, 2026", image: "https://picsum.photos/seed/ai-future/800/500", category: "AI & ML" },
    ],
    messages: [] as any[],
  };

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "AmarSoft API is running" });
  });

  app.get("/api/services", (req, res) => res.json(db.services));
  app.get("/api/projects", (req, res) => res.json(db.projects));
  app.get("/api/blogs", (req, res) => res.json(db.blogs));

  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    db.messages.push({ id: Date.now(), name, email, subject, message, date: new Date() });
    res.status(201).json({ message: "Message received" });
  });

  // Admin Auth
  app.post("/api/admin/login", async (req, res) => {
    const { password } = req.body;
    // In a real app, use bcrypt to compare with hashed password from DB
    if (password === "admin123") {
      const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "1h" });
      res.json({ token });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  // Protected Admin Routes
  app.get("/api/admin/messages", authenticateToken, (req, res) => res.json(db.messages));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
