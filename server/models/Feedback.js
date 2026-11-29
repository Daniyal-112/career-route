import mongoose from "mongoose";

// what people think after seeing their plan, kept until I delete it myself (no TTL here)
const feedbackSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    message: { type: String, required: true, trim: true, maxlength: 1000 },
    // which plan they were looking at, handy when someone says "the roadmap was wrong"
    planId: { type: String, maxlength: 16 },
  },
  { timestamps: true },
);

export default mongoose.model("Feedback", feedbackSchema);
