import express from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import Feedback from "../models/Feedback.js";
import { cleanText } from "../middleware/validateAnswers.js";

const router = express.Router();

const PLAN_ID = /^[A-Za-z0-9_-]{16}$/;

// a real person sends one or two, this only stops someone flooding the collection
const feedbackLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (_req, res) => res.status(429).json({ message: "Thanks, we've got your feedback. Please try again later." }),
});

function checkFeedback(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ message: "Invalid request." });
  }
  // hidden "website" field, people never see it but bots fill it in. Pretend it worked.
  if (body.website) return res.status(201).json({ ok: true });

  const name = typeof body.name === "string" ? cleanText(body.name, 40) : "";
  const message = typeof body.message === "string" ? cleanText(body.message, 1000) : "";
  const fields = {};
  if (!name) fields.name = "required";
  if (message.length < 3) fields.message = "too short";
  if (Object.keys(fields).length) {
    return res.status(400).json({ message: "Please add your name and a few words of feedback.", fields });
  }

  req.feedback = { name, message };
  if (typeof body.planId === "string" && PLAN_ID.test(body.planId)) req.feedback.planId = body.planId;
  next();
}

router.post("/", checkFeedback, feedbackLimiter, async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Feedback can't be saved right now. Please try again in a bit." });
    }
    await Feedback.create(req.feedback);
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
