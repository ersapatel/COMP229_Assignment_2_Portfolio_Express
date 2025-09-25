import express from "express";
import "dotenv/config";
import cors from "cors";

import {
  home,
  about,
  projects,
  services,
  contact,
} from "./data/mockData.js";

const app = express();

// CORS (open for now; tighten later once Netlify URL is known)
app.use(cors());
app.use(express.json());

// --- Health check (for uptime monitors / sanity) ---
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// --- API routes (all GET) ---
app.get("/api/home", (_req, res) => res.json(home));
app.get("/api/about", (_req, res) => res.json(about));
app.get("/api/projects", (_req, res) => res.json(projects));
app.get("/api/services", (_req, res) => res.json(services));
app.get("/api/contact", (_req, res) => res.json(contact));

// --- 404 for unknown routes (optional) ---
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// IMPORTANT: bind to the port provided by Render
const PORT = process.env.PORT || 4242;
app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
