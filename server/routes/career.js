import express from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import Assessment from "../models/Assessment.js";
import { generateCareerAdvice } from "../services/careerAI.js";
import { requireValidAnswers } from "../middleware/validateAnswers.js";

const router = express.Router();

const tooMany = (message) => (_req, res) => res.status(429).json({ message });

// free AI tiers are small, so limit plans per IP
const aiBurstLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: tooMany("You've made a few plans already. Please try again in 15 minutes."),
});
const aiDailyLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: tooMany("Daily limit reached. Please come back tomorrow."),
});

const dbReady = () => mongoose.connection.readyState === 1;

// validate before the limiter so a bad request doesn't eat someone's quota
router.post("/analyze", requireValidAnswers, aiBurstLimiter, aiDailyLimiter, async (req, res, next) => {
  let doc = null;
  try {
    // if mongo is down the student still gets a plan, just without a share link
    if (dbReady()) doc = await Assessment.create({ answers: req.answers }).catch(() => null);

    const { provider, result } = await generateCareerAdvice(req.answers);

    if (doc) {
      Object.assign(doc, { provider, result, status: "done" });
      await doc.save().catch((e) => console.error("Save failed:", e.message));
    }
    res.json({ id: doc?.publicId ?? null, provider, result });
  } catch (err) {
    console.error("AI error:", err.message);
    if (doc) {
      Object.assign(doc, { status: "failed", error: String(err.message).slice(0, 500) });
      doc.save().catch(() => {});
    }
    if (err.message?.startsWith("All AI providers failed") || err.message?.startsWith("No AI provider")) {
      return res.status(err.allBusy ? 429 : 502).json({
        message: err.allBusy
          ? "The AI is busy right now. Please try again in a minute."
          : "We couldn't generate your plan. Please try again.",
      });
    }
    next(err);
  }
});

// shared plan page, never returns the answers
const PUBLIC_ID = /^[A-Za-z0-9_-]{16}$/;

router.get("/r/:publicId", async (req, res, next) => {
  try {
    const { publicId } = req.params;
    if (!PUBLIC_ID.test(publicId) || !dbReady()) return res.status(404).json({ message: "Plan not found" });

    const doc = await Assessment.findOne({ publicId: String(publicId), status: "done" })
      .select("publicId provider result -_id")
      .lean();
    if (!doc) return res.status(404).json({ message: "Plan not found or expired" });

    res.set("Cache-Control", "private, max-age=300");
    res.json({ id: doc.publicId, provider: doc.provider, result: doc.result });
  } catch (err) {
    next(err);
  }
});

export default router;
