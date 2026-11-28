import { useEffect, useState } from "react";
import RouteArt from "./RouteArt";
import { Check } from "./icons";

const STAGES = [
  "Reading your answers",
  "Finding your career persona",
  "Matching you with market data",
  "Building your week-by-week roadmap",
  "Polishing your plan",
];

const TIPS = [
  "Two finished projects on GitHub usually say more about you than ten tutorial certificates.",
  "An hour a day, six days a week, for six months is about 150 hours. That's a real foundation.",
  "Most good first jobs come through people: seniors, societies and hackathons.",
  "Picking a field your family chose is normal. What matters is what you choose next.",
  "You don't need to know everything. You need to know one thing well enough to build with it.",
];

export default function Loading({ name }) {
  const [stage, setStage] = useState(0);
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const s = setInterval(() => setStage((n) => Math.min(n + 1, STAGES.length - 1)), 4500);
    const t = setInterval(() => setTip((n) => (n + 1) % TIPS.length), 6000);
    return () => { clearInterval(s); clearInterval(t); };
  }, []);

  const first = (name || "").trim().split(" ")[0];

  return (
    <section className="loading" aria-live="polite" aria-busy="true">
      <RouteArt looping />
      <h2>{first ? `Drawing your route, ${first}…` : "Drawing your route…"}</h2>
      <ol className="stages">
        {STAGES.map((s, i) => (
          <li key={s} className={i < stage ? "done" : i === stage ? "now" : ""}>
            <span className="stage-dot">{i < stage ? <Check width={11} height={11} /> : null}</span>
            {s}
          </li>
        ))}
      </ol>
      <div className="tip" key={tip}>
        <span className="tip-label">Did you know?</span>
        <p>{TIPS[tip]}</p>
      </div>
      <p className="fine">Usually 15 to 40 seconds. Please keep this tab open.</p>
    </section>
  );
}
