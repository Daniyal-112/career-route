// 0.5 -> "30 min", 1 -> "1 hour", 2 -> "2 hours"
export function formatDaily(h) {
  const n = Number(h) || 0;
  if (n > 0 && n < 1) return `${Math.round(n * 60)} min`;
  return `${n} ${n === 1 ? "hour" : "hours"}`;
}
