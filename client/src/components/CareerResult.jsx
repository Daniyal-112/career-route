import { useEffect, useState } from "react";
import { ArrowRight, Book, Check, Download, Link, Printer, Restart, Share, Sparkle } from "./icons";
import { load, save, KEYS } from "../lib/storage";
import { formatDaily } from "../lib/format";
import FeedbackCard from "./FeedbackCard";

// links come from our server, but only https is allowed so a tampered response can't inject javascript: urls
function safeUrl(u) {
  try {
    const url = new URL(u);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

const DEMAND_TEXT = { High: "High demand", Medium: "Steady demand", Low: "Limited demand", Unknown: "No data yet" };
const PRIORITY_TEXT = { Must: "Must learn", Should: "Should learn", Nice: "Nice to have" };

function Ring({ value, size = 64, stroke = 7 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-track" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} className="ring-fill" strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle">{pct}%</text>
    </svg>
  );
}

function useProgress(planKey) {
  const key = KEYS.progress(planKey);
  const [done, setDone] = useState(() => new Set(load(key, [])));
  useEffect(() => { setDone(new Set(load(key, []))); }, [key]);
  const toggle = (id) =>
    setDone((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      save(key, [...next]);
      return next;
    });
  return [done, toggle];
}

export default function CareerResult({ plan, onRestart }) {
  const { result, provider, id, name, shared } = plan;
  const [active, setActive] = useState(0);
  const [pdfState, setPdfState] = useState("idle");
  const [copied, setCopied] = useState(false);
  const planKey = id || result?.generatedAt || "local";
  const [done, toggle] = useProgress(planKey);

  if (!result?.topCareers?.length) return null;
  const careers = result.topCareers;
  const c = careers[active];
  const first = (name || "").trim().split(" ")[0];
  const shareUrl = id ? `${window.location.origin}/r/${id}` : "";

  const phaseIds = c.roadmap.map((_, i) => `c${active}-p${i}`);
  const phasesDone = phaseIds.filter((p) => done.has(p)).length;
  const totalWeeks = c.roadmap.reduce((n, p) => n + p.durationWeeks, 0);

  const downloadPdf = async () => {
    setPdfState("working");
    try {
      const { downloadPlanPdf } = await import("../lib/pdf");
      await downloadPlanPdf({ result, name: shared ? "" : name, provider });
      setPdfState("idle");
    } catch (e) {
      console.error(e);
      setPdfState("error");
    }
  };

  const share = async () => {
    if (!shareUrl) return;
    const data = { title: "My career plan", text: `My career persona: ${result.persona?.title || "see my plan"}`, url: shareUrl };
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) return await navigator.share(data);
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // share sheet closed
    }
  };

  const actions = (
    <div className="action-row">
      <button className="btn btn-primary" onClick={downloadPdf} disabled={pdfState === "working"}>
        <Download /> {pdfState === "working" ? "Preparing PDF…" : "Download PDF"}
      </button>
      {shareUrl && (
        <button className="btn btn-ghost" onClick={share}>
          {copied ? <><Check /> Link copied</> : <><Share /> Share</>}
        </button>
      )}
      <button className="btn btn-ghost" onClick={() => window.print()}>
        <Printer /> Print
      </button>
    </div>
  );

  return (
    <article className="result">
      <header className="result-hero">
        <div className="hero-copy">
          <p className="result-kicker">
            {shared ? "A shared career plan" : first ? `${first}'s career plan` : "Your career plan"}
          </p>
          {result.persona?.title ? (
            <>
              <h1>{result.persona.title}</h1>
              <p className="persona-tagline">{result.persona.tagline}</p>
            </>
          ) : (
            <h1>Your best match is {careers[0].title}</h1>
          )}
          {result.strengths?.length > 0 && (
            <ul className="strengths" aria-label="Your strengths">
              {result.strengths.map((s) => <li key={s}><Sparkle width={13} height={13} /> {s}</li>)}
            </ul>
          )}
          <p className="lead">{result.summary}</p>
          {pdfState === "error" && <p className="alert" role="alert">PDF couldn't be created. Try Print instead and choose "Save as PDF".</p>}
          {actions}
        </div>

        <div className="hero-match">
          <p className="hero-match-label">Best match</p>
          <Ring value={careers[0].matchScore} size={128} stroke={11} />
          <h2>{careers[0].title}</h2>
          <p className={`demand-pill demand-${careers[0].marketDemand.level.toLowerCase()}`}>
            {DEMAND_TEXT[careers[0].marketDemand.level]}
          </p>
        </div>
      </header>

      {result.influenceNote && (
        <p className="influence"><strong>A gentle note: </strong>{result.influenceNote}</p>
      )}

      <h2 className="section-title">Your top 3 matches</h2>
      <div className="career-switch" role="tablist" aria-label="Recommended careers">
        {careers.map((t, i) => (
          <button
            key={t.title + i}
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === active}
            aria-controls="career-panel"
            className={`career-tab ${i === active ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <Ring value={t.matchScore} size={52} stroke={6} />
            <span className="career-tab-text">
              <span className="career-tab-rank">#{i + 1}</span>
              <span className="career-tab-title">{t.title}</span>
              <span className="career-tab-meta">{DEMAND_TEXT[t.marketDemand.level]}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="result-grid" role="tabpanel" id="career-panel" aria-labelledby={`tab-${active}`} key={active}>
        <div className="result-main">
          <section className="block">
            <h2>Why it fits you</h2>
            <ul className="reasons">{c.whyYou.map((w) => <li key={w}><Check width={15} height={15} /> <span>{w}</span></li>)}</ul>
          </section>

          {c.dayInLife && (
            <section className="block day">
              <h2>A day in this job</h2>
              <p>{c.dayInLife}</p>
            </section>
          )}

          <section className="block">
            <h2>What to learn</h2>
            {c.alreadyHave?.length > 0 && (
              <div className="have">
                <span>Already in your toolkit:</span>
                {c.alreadyHave.map((s) => <span key={s} className="have-chip"><Check width={11} height={11} /> {s}</span>)}
              </div>
            )}
            <ul className="skills">
              {c.skillsToLearn.map((s) => (
                <li key={s.skill} className={`skill skill-${s.priority.toLowerCase()}`}>
                  <span className="skill-tag">{PRIORITY_TEXT[s.priority] || s.priority}</span>
                  <span className="skill-name">{s.skill}</span>
                  <span className="skill-why">{s.why}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="block">
            <div className="block-head">
              <h2>Your roadmap</h2>
              <span className="roadmap-progress">
                {phasesDone}/{c.roadmap.length} phases done · {totalWeeks} weeks
              </span>
            </div>
            <div className="roadmap-bar" aria-hidden="true">
              <span style={{ width: `${(phasesDone / Math.max(1, c.roadmap.length)) * 100}%` }} />
            </div>
            <ol className="roadmap">
              {c.roadmap.map((p, i) => {
                const pid = phaseIds[i];
                const isDone = done.has(pid);
                return (
                  <li key={pid} className={isDone ? "is-done" : ""}>
                    <button
                      type="button"
                      className="roadmap-dot"
                      onClick={() => toggle(pid)}
                      aria-pressed={isDone}
                      aria-label={isDone ? `Mark "${p.phase}" as not done` : `Mark "${p.phase}" as done`}
                      title={isDone ? "Done! Click to undo" : "Mark as done"}
                    >
                      {isDone && <Check width={12} height={12} />}
                    </button>
                    <div className="roadmap-head">
                      <h3>{p.phase}</h3>
                      <span className="roadmap-weeks">{p.durationWeeks} weeks</span>
                    </div>
                    <ul className="topics">{p.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                    <p className="roadmap-project"><strong>Build:</strong> {p.milestoneProject}</p>
                  </li>
                );
              })}
              <li className="roadmap-end">
                <span className="roadmap-dot end" aria-hidden="true"><ArrowRight width={12} height={12} /></span>
                <h3>Ready to apply as {c.marketDemand.commonRoles[0] || c.title}</h3>
              </li>
            </ol>
            <p className="fine tick-hint">Tip: tap a circle to mark a phase done. Progress is saved on this device.</p>
          </section>

          {c.projects?.length > 0 && (
            <section className="block">
              <div className="block-head">
                <h2>Projects to build</h2>
                <span className="roadmap-progress">{c.projects.length} ideas · easy to hard</span>
              </div>
              <ol className="projects">
                {c.projects.map((p, i) => (
                  <li key={p.title} className={`project project-${p.level.toLowerCase()}`}>
                    <div className="project-top">
                      <span className="project-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="project-level">{p.level}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    {p.skills?.length > 0 && (
                      <ul className="project-skills">{p.skills.map((s) => <li key={s}>{s}</li>)}</ul>
                    )}
                  </li>
                ))}
              </ol>
              <p className="fine">Put each one on GitHub with a short README and screenshots. That's your portfolio.</p>
            </section>
          )}
        </div>

        <aside className="result-side">
          <section className="time-card">
            <h2>Time it takes</h2>
            <p className="time-figure">{formatDaily(c.timeCommitment.dailyHours)}<span> a day</span></p>
            <p className="time-months">
              {c.timeCommitment.studyDays} days a week, for about {c.timeCommitment.totalMonths} months
            </p>
            {c.timeCommitment.estimatedHours > 0 && (
              <p className="time-hours">≈ {c.timeCommitment.estimatedHours} focused hours to become job-ready</p>
            )}
            <p className="time-note">{c.timeCommitment.note}</p>
          </section>

          <section className="side-card">
            <h2>Market</h2>
            <p className={`demand demand-${c.marketDemand.level.toLowerCase()}`}>{DEMAND_TEXT[c.marketDemand.level]}</p>
            <dl>
              <dt>In Pakistan</dt>
              <dd>{c.marketDemand.pakistan}</dd>
              <dt>Remote and abroad</dt>
              <dd>{c.marketDemand.remoteAbroad}</dd>
              <dt>Job titles to search</dt>
              <dd className="roles">{c.marketDemand.commonRoles.map((r) => <span key={r}>{r}</span>)}</dd>
            </dl>
          </section>

          {c.resources?.length > 0 && (
            <section className="side-card">
              <h2><Book width={15} height={15} /> Learn from</h2>
              <ul className="resources">
                {c.resources.map((r) => {
                  const url = safeUrl(r.url);
                  return (
                    <li key={r.name}>
                      <span className="res-type">{r.type}</span>
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          {r.name} <ArrowRight width={13} height={13} />
                        </a>
                      ) : (
                        r.name
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="fine">Free to start, hand-picked links only. Opens in a new tab.</p>
            </section>
          )}
        </aside>
      </div>

      <div className="result-bottom">
        {result.nextSteps?.length > 0 && (
          <section className="block card">
            <h2>Start this week</h2>
            <ul className="next-steps">
              {result.nextSteps.map((s, i) => {
                const sid = `step-${i}`;
                return (
                  <li key={sid}>
                    <label className={done.has(sid) ? "is-done" : ""}>
                      <input type="checkbox" checked={done.has(sid)} onChange={() => toggle(sid)} />
                      <span className="tick" aria-hidden="true">{done.has(sid) && <Check width={12} height={12} />}</span>
                      <span>{s}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {result.avoid?.length > 0 && (
          <section className="block card">
            <h2>Probably not your path</h2>
            <ul className="avoid">
              {result.avoid.map((a) => <li key={a.field}><strong>{a.field}.</strong> {a.reason}</li>)}
            </ul>
          </section>
        )}
      </div>

      {!shared && <FeedbackCard defaultName={first} planId={id} planKey={planKey} />}

      <footer className="result-foot">
        {actions}
        <button className="btn btn-text" onClick={onRestart}>
          <Restart /> {shared ? "Make my own plan" : "Retake the questions"}
        </button>
        {shareUrl && !shared && (
          <p className="fine share-note"><Link width={13} height={13} /> Your plan link works for 6 months. Anyone with it can view the plan (not your answers or name).</p>
        )}
        <p className="fine">
          Generated by AI{provider ? ` (${provider})` : ""}. Market notes use data from {result.marketDataUpdated || "our latest update"}. Double-check before big decisions.
        </p>
      </footer>
    </article>
  );
}
