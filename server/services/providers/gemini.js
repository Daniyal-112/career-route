import { GoogleGenAI } from "@google/genai";

let client;

// gemini wants upper-case types (STRING, OBJECT...) in responseSchema
function toGeminiSchema(node) {
  if (Array.isArray(node)) return node.map(toGeminiSchema);
  if (node && typeof node === "object") {
    const out = {};
    for (const [key, value] of Object.entries(node)) {
      out[key] = key === "type" && typeof value === "string" ? value.toUpperCase() : toGeminiSchema(value);
    }
    return out;
  }
  return node;
}

export const gemini = {
  name: "Gemini",
  isConfigured: () => Boolean(process.env.GEMINI_API_KEY),

  async generate({ system, prompt, schema, signal: outer, timeoutMs }) {
    const limit = Math.min(Number(process.env.AI_TIMEOUT_MS) || 30_000, timeoutMs || Infinity);
    const signal = outer ? AbortSignal.any([outer, AbortSignal.timeout(limit)]) : AbortSignal.timeout(limit);
    client ??= new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { timeout: Number(process.env.AI_TIMEOUT_MS) || 60_000 },
    });
    const res = await client.models.generateContent({
      // model names change a lot, check README if this starts failing
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: system,
        responseMimeType: "application/json",
        responseSchema: toGeminiSchema(schema),
        temperature: 0.4,
        abortSignal: signal,
        httpOptions: { timeout: limit },
      },
    });
    return res.text;
  },
};