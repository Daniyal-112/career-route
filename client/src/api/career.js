// empty in dev (vite proxy), set VITE_API_URL when the backend is on another domain
const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

async function request(path, options) {
  let res;
  try {
    res = await fetch(API_BASE + path, options);
  } catch {
    throw new Error("Can't reach the server. Check your internet connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
  return data;
}

export const analyzeCareer = (answers) =>
  request("/api/career/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(answers),
  });

export const getResult = (id) => request(`/api/career/r/${encodeURIComponent(id)}`);

export const sendFeedback = (feedback) =>
  request("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedback),
  });

// Render's free plan sleeps the backend after ~15 min idle and takes ~30-50s to wake up.
// Pinging health while someone is answering gives it that time, and once they stop the server can sleep again.
const WAKE_EVERY_MS = 5 * 60 * 1000;
let lastWake = 0;

export function wakeServer() {
  if (Date.now() - lastWake < WAKE_EVERY_MS) return;
  lastWake = Date.now();
  fetch(API_BASE + "/api/health", { cache: "no-store" }).catch(() => {});
}
