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

// Enable CORS
app.use(cors());

 // --- API routes (all GET) ---
app.get("/api/home", (_req, res) => res.json(home));
app.get("/api/about", (_req, res) => res.json(about));
app.get("/api/projects", (_req, res) => res.json(projects));
app.get("/api/services", (_req, res) => res.json(services));
app.get("/api/contact", (_req, res) => res.json(contact));
 
 // Start the server
 app.listen(4242, () => {
  console.log(`Server is running on http://localhost:4242`);
 });