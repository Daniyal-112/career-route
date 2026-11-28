async function request(url, options) {
  let res;
  try {
    res = await fetch(url, { ...options, credentials: "same-origin" });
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
