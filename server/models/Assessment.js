import crypto from "node:crypto";
import mongoose from "mongoose";

const TTL_DAYS = Math.max(1, Number(process.env.RESULT_TTL_DAYS) || 180);

// share links use this instead of _id, ObjectIds are easy to guess
export const newPublicId = () => crypto.randomBytes(12).toString("base64url");

const assessmentSchema = new mongoose.Schema(
  {
    publicId: { type: String, required: true, unique: true, default: newPublicId },
    answers: { type: Object, required: true },
    result: { type: Object },
    provider: String,
    status: { type: String, enum: ["pending", "done", "failed"], default: "pending" },
    error: { type: String, maxlength: 500 },
    // TTL index, mongo removes old plans by itself
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + TTL_DAYS * 24 * 60 * 60 * 1000),
      index: { expires: 0 },
    },
  },
  { timestamps: true, minimize: false },
);

export default mongoose.model("Assessment", assessmentSchema);
