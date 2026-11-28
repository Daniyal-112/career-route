// Quick check that the API keys work, no MongoDB needed.
// npm run test-ai          all providers
// npm run test-ai groq     one provider
import "dotenv/config";
import { gemini } from "../services/providers/gemini.js";
import { groq, groqLite } from "../services/providers/groq.js";
import { generateCareerAdvice } from "../services/careerAI.js";

const sample = {
  stage: 'University (3rd–4th year)',
  interField: 'Computer Science (ICS)',
  interReason: 'My family suggested it',
  degree: 'Computer Science',
  degreeReason: 'Scope and salary',
  likedCourses: ['Data Structures & Algorithms', 'AI / Machine Learning', 'Math & Statistics'],
  dislikedCourses: ['Computer Networks'],
  codingFeeling: 4,
  groupRole: 'Backend / logic coding',
  fypDomain: 'AI / ML',
  activities: ['Hackathons'],
  currentSkills: ['Python', 'JavaScript', 'Git'],
  projectsCount: '1–2',
  buildPreference: ['Teaching machines to predict'],
  mathComfort: 4,
  bugApproach: 'Keep going until I crack it',
  freeTime: ['Puzzles / chess', 'Gaming'],
  priorities: ['Going abroad', 'Good salary'],
  plan: 'MS / PhD',
  dailyLearningHours: '2 hours',
  dream: 'ML engineer at a remote startup',
};

const only = process.argv[2]?.toLowerCase();
const providers = [gemini, groq, groqLite].filter((p) => !only || p.name.toLowerCase() === only);
const timeoutSec = (Number(process.env.AI_TIMEOUT_MS) || 60_000) / 1000;

for (const provider of providers) {
  if (!provider.isConfigured()) {
    console.log(`- ${provider.name}: skipped (no API key in .env)`);
    continue;
  }

  const model = provider === gemini ? process.env.GEMINI_MODEL : provider === groqLite ? process.env.GROQ_LITE_MODEL || "openai/gpt-oss-20b" : process.env.GROQ_MODEL;
  console.log(`\nTesting ${provider.name} (${model || "default model"})... up to ${timeoutSec}s`);

  const ticker = setInterval(() => process.stdout.write("."), 5000);
  process.env.AI_PROVIDERS = provider === groqLite ? "groq-lite" : provider.name.toLowerCase();
  process.env.AI_LITE_FALLBACK = "off";
  const started = Date.now();

  try {
    const { result } = await generateCareerAdvice(sample);
    const titles = result.topCareers.map((c) => `${c.title} (${c.matchScore}%)`).join(", ");
    console.log(`\n✓ ${provider.name} works in ${((Date.now() - started) / 1000).toFixed(1)}s -> ${titles}`);
  } catch (err) {
    console.log(`\n✗ ${provider.name} failed after ${((Date.now() - started) / 1000).toFixed(1)}s: ${err.message}`);
  } finally {
    clearInterval(ticker);
  }
}