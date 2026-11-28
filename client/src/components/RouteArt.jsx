
const STOPS = [
  { x: 40, y: 300, label: "Intermediate" },
  { x: 140, y: 230, label: "University" },
  { x: 240, y: 230, label: "Skills" },
  { x: 320, y: 160, label: "You are here", current: true },
];

const BRANCHES = [
  { d: "M320 160 C 360 160, 370 60, 420 60", end: [420, 60], label: "AI / ML" },
  { d: "M320 160 L 420 160", end: [420, 160], label: "Web dev" },
  { d: "M320 160 C 360 160, 370 260, 420 260", end: [420, 260], label: "Security" },
];

export default function RouteArt({ looping = false }) {
  return (
    <svg
      className={`route-art ${looping ? "looping" : ""}`}
      viewBox="-20 0 540 340"
      role="img"
      aria-label="A route from intermediate to university to skills, splitting into three possible careers"
    >
      <path className="route-travelled" d="M40 300 L 100 230 L 240 230 L 300 160 L 320 160" pathLength="1" />

      {BRANCHES.map((b) => (
        <g key={b.label} className="route-branch">
          <path d={b.d} pathLength="1" />
          <circle cx={b.end[0]} cy={b.end[1]} r="7" />
          <text x={b.end[0] + 16} y={b.end[1] + 5}>{b.label}</text>
        </g>
      ))}

      {STOPS.map((s) => (
        <g key={s.label} className={`route-stop ${s.current ? "current" : ""}`}>
          {s.current && <circle className="pulse" cx={s.x} cy={s.y} r="16" />}
          <circle cx={s.x} cy={s.y} r={s.current ? 10 : 8} />
          <text x={s.x} y={s.current ? s.y - 24 : s.y + 30} textAnchor="middle">{s.label}</text>
        </g>
      ))}
    </svg>
  );
}
