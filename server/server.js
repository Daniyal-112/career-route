import "dotenv/config";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import careerRoutes from "./routes/career.js";
import feedbackRoutes from "./routes/feedback.js";

const app = express();
const isProd = process.env.NODE_ENV === "production";

// needed behind Render / Railway / Nginx, otherwise every user looks like the same IP
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY) || 1);
app.disable("x-powered-by");

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'"],
        "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        "font-src": ["'self'", "https://fonts.gstatic.com", "data:"],
        "img-src": ["'self'", "data:", "blob:"],
        "connect-src": ["'self'"],
        "object-src": ["'none'"],
        "frame-ancestors": ["'none'"],
        "base-uri": ["'self'"],
        "form-action": ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  }),
);
app.use((_req, res, next) => {
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
  next();
});

// same origin by default (vite proxy in dev), only open CORS if the frontend is hosted elsewhere
const allowedOrigins = (process.env.CLIENT_ORIGIN || "").split(",").map((o) => o.trim()).filter(Boolean);
if (allowedOrigins.length) {
  app.use("/api", cors({ origin: allowedOrigins, methods: ["GET", "POST"], maxAge: 600 }));
}

// the client pings this to wake the free Render instance before someone submits, so it skips the rate limit
app.get("/api/health", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});

app.use("/api", express.json({ limit: "10kb", strict: true }));
app.use(
  "/api",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: "draft-7", legacyHeaders: false }),
);
app.use("/api", (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

app.use("/api/career", careerRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api", (_req, res) => res.status(404).json({ message: "Not found" }));

// serve the react build so the whole app runs as one deploy
const clientDist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { index: false, maxAge: isProd ? "7d" : 0 }));
  app.get("*", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ message: "Invalid JSON" });
  if (err.type === "entity.too.large") return res.status(413).json({ message: "Request too large" });
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Something went wrong. Please try again." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

mongoose.set("strictQuery", true);
mongoose.set("sanitizeFilter", true); // blocks {$ne: ...} style injection
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection failed (plans won't be saved / shareable):", err.message));
} else {
  console.warn("MONGO_URI not set: plans won't be saved or shareable.");
}

process.on("unhandledRejection", (err) => console.error("Unhandled rejection:", err));
