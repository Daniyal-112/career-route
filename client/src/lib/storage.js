// localStorage throws in private mode / blocked storage, so wrap everything

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    if (value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export const KEYS = {
  draft: "cr-draft",
  step: "cr-step",
  name: "cr-name",
  lastPlan: "cr-last-plan",
  theme: "cr-theme",
  progress: (id) => `cr-progress:${id}`,
  feedback: (id) => `cr-feedback:${id}`,
};
