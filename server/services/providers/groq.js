const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// strict json_schema mode needs additionalProperties:false on every object
function toStrict(node) {
  if (Array.isArray(node)) return node.map(toStrict);
  if (node && typeof node === "object") {
    const out = {};
    for (const [k, v] of Object.entries(node)) out[k] = toStrict(v);
    if (out.type === "object") out.additionalProperties = false;
    return out;
  }
  return node;
}

async function call(body, signal) {
  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    const text = (await res.text()).slice(0, 500);
    const err = new Error(`Groq error ${res.status}: ${text}`);
    err.status = res.status;
    err.code = text.includes("json_validate_failed") ? "json_validate_failed" : res.status;
    throw err;
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content;
}

const makeGroq = (name, getModel) => ({
  name,
  isConfigured: () => Boolean(process.env.GROQ_API_KEY),
  generate: (payload) => generate({ ...payload, model: getModel() }),
});

export const groq = makeGroq("Groq", () => process.env.GROQ_MODEL || "openai/gpt-oss-120b");
export const groqLite = makeGroq("Groq (lite)", () => process.env.GROQ_LITE_MODEL || "openai/gpt-oss-20b");

async function generate({ system, prompt, schema, model, signal: outer, timeoutMs }) {
  // stop if another provider already answered, or if this one is too slow
  const limit = Math.min(Number(process.env.AI_TIMEOUT_MS) || 30_000, timeoutMs || Infinity);
  const signal = outer ? AbortSignal.any([outer, AbortSignal.timeout(limit)]) : AbortSignal.timeout(limit);
  {
    const isGptOss = model.includes("gpt-oss");
    const base = {
      model,
      temperature: 0.5,
      max_completion_tokens: 8192,
      // reasoning model, low effort keeps it fast
      ...(isGptOss && { reasoning_effort: "low" }),
    };

    if (isGptOss) {
      try {
        return await call({
          ...base,
          response_format: {
            type: "json_schema",
            json_schema: { name: "career_plan", strict: true, schema: toStrict(schema) },
          },
          messages: [
            { role: "system", content: system },
            { role: "user", content: prompt },
          ],
        }, signal);
      } catch (err) {
        // model doesn't support json_schema, use plain JSON mode
        if (err.status !== 400 || err.code === "json_validate_failed") throw err;
      }
    }

    return call({
      ...base,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `${system}\n\nRespond ONLY with a JSON object that follows this JSON schema exactly:\n${JSON.stringify(schema)}`,
        },
        { role: "user", content: prompt },
      ],
    }, signal);
  }
}
