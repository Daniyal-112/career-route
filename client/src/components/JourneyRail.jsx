import { Check, Compass } from "./icons";

export default function JourneyRail({ steps, current, flow, idx, onJump, compass }) {
  return (
    <aside className="rail" aria-label="Questionnaire progress">
      <ol className="rail-stations">
        {steps.map((s, i) => {
          const state = i < current ? "done" : i === current ? "now" : "next";
          const inSection = flow.filter((f) => f.si === i);
          const doneInSection = inSection.filter((f) => flow.indexOf(f) < idx).length;
          return (
            <li key={s.id} className={`station ${state}`}>
              <button
                type="button"
                onClick={() => onJump(i)}
                disabled={state === "next"}
                aria-current={state === "now" ? "step" : undefined}
              >
                <span className="dot">{state === "done" ? <Check width={12} height={12} /> : i + 1}</span>
                <span className="station-text">
                  <span className="station-name">{s.short}</span>
                  <span className="station-meta">
                    {state === "now" ? `${doneInSection} of ${inSection.length}` : `${inSection.length} ${inSection.length === 1 ? "question" : "questions"}`}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="compass-card">
        <p className="compass-title"><Compass width={16} height={16} /> Live career compass</p>
        {compass.ready ? (
          <ul className="compass-list">
            {compass.items.map((c, i) => (
              <li key={c.key}>
                <span className="compass-label">{c.label}</span>
                <span className="compass-bar"><span style={{ width: `${c.pct}%`, opacity: 1 - i * 0.22 }} /></span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="compass-empty">Answer a few questions and watch your direction appear here.</p>
        )}
        <p className="compass-note">An early signal. Your full AI plan goes much deeper.</p>
      </div>
    </aside>
  );
}
