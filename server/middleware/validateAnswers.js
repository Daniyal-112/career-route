// Every answer is checked against shared/questions.js before it reaches the DB or the AI prompt.
// Unknown fields, the client-only name and answers to hidden questions are dropped.
import { sections, isVisible } from "../../shared/questions.js";

const isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isEmpty = (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);

// control chars, zero-width and bidi characters (used to hide text / mess with prompts)
const INVISIBLE = [[0x00, 0x1f], [0x7f, 0x9f], [0x200b, 0x200f], [0x2028, 0x202e], [0x2060, 0x206f], [0xfeff, 0xfeff]];
const isInvisible = (cp) => INVISIBLE.some(([lo, hi]) => cp >= lo && cp <= hi);

export function cleanText(value, maxLength) {
  const chars = Array.from(String(value).normalize("NFKC"), (ch) => (isInvisible(ch.codePointAt(0)) ? " " : ch));
  return chars
    .join("")
    .replace(/[<>{}`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function checkValue(q, value) {
  switch (q.type) {
    case "single":
      return typeof value === "string" && q.options.includes(value) ? { value } : { error: "invalid option" };

    case "multi": {
      if (!Array.isArray(value) || value.some((v) => typeof v !== "string" || !q.options.includes(v))) {
        return { error: "invalid option" };
      }
      const unique = [...new Set(value)];
      if (q.max && unique.length > q.max) return { error: `pick at most ${q.max}` };
      if (q.min && unique.length < q.min) return { error: `pick at least ${q.min}` };
      return { value: unique };
    }

    case "scale":
      return Number.isInteger(value) && value >= 1 && value <= 5 ? { value } : { error: "must be 1-5" };

    case "text": {
      if (typeof value !== "string") return { error: "must be text" };
      const text = cleanText(value, q.maxLength || 120);
      return text ? { value: text } : { skip: true };
    }

    default:
      return { error: "unknown question type" };
  }
}

export function validateAnswers(body) {
  if (!isPlainObject(body)) return { errors: { _: "Answers must be an object" } };

  const answers = {};
  const errors = {};

  for (const section of sections) {
    for (const q of section.questions) {
      if (q.clientOnly || isEmpty(body[q.id])) continue;
      const res = checkValue(q, body[q.id]);
      if (res.error) errors[q.id] = res.error;
      else if (!res.skip) answers[q.id] = res.value;
    }
  }

  // second pass because visibility depends on other answers (e.g. stage)
  for (const section of sections) {
    const sectionVisible = isVisible(section, answers);
    for (const q of section.questions) {
      const visible = sectionVisible && isVisible(q, answers);
      if (!visible) {
        delete answers[q.id];
        delete errors[q.id];
      } else if (q.required && answers[q.id] === undefined && !errors[q.id]) {
        errors[q.id] = "required";
      }
    }
  }

  return Object.keys(errors).length ? { errors } : { answers };
}

export function requireValidAnswers(req, res, next) {
  const { answers, errors } = validateAnswers(req.body);
  if (errors) {
    return res.status(400).json({ message: "Some answers are missing or invalid.", fields: errors });
  }
  req.answers = answers;
  next();
}
