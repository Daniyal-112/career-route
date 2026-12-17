import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { visibleSections, toggleMultiValue } from "../data/questions";
import { computeCompass } from "../data/compass";
import { load, save, KEYS } from "../lib/storage";
import { wakeServer } from "../api/career";
import QuestionField from "./QuestionField";
import JourneyRail from "./JourneyRail";
import { ArrowLeft, ArrowRight, Check, Edit } from "./icons";

const isEmpty = (v) => v === undefined || v === "" || (Array.isArray(v) && v.length === 0);
const AUTO_ADVANCE_MS = 340;

function validate(q, value) {
  if (q.required && isEmpty(value)) return "Pick an answer to continue.";
  if (q.type === "multi" && q.min && !isEmpty(value) && value.length < q.min) return `Pick at least ${q.min}.`;
  return null;
}

function formatAnswer(q, v) {
  if (isEmpty(v)) return "Skipped";
  if (Array.isArray(v)) return v.join(", ");
  if (q.type === "scale") return `${v} / 5`;
  return String(v);
}

function cheer(idx, total) {
  if (idx === 0) return null;
  if (idx === total - 1) return "Last question";
  if (idx === Math.floor(total / 2)) return "Halfway through";
  if (idx === Math.floor(total * 0.8)) return "Nearly done";
  return null;
}

export default function QuestionFlow({ answers, setAnswers, onSubmit, onReset, error }) {
  const steps = useMemo(() => visibleSections(answers), [answers]);
  const flow = useMemo(
    () => steps.flatMap((s, si) => s.questions.map((q, qi) => ({ q, section: s, si, qi }))),
    [steps],
  );

  const [idx, setIdx] = useState(() => Math.max(0, Number(load(KEYS.step, 0)) || 0));
  const [dir, setDir] = useState("fwd");
  const [fieldError, setFieldError] = useState(null);
  // true when the user tapped an answer on the review screen, so we send them straight back after the change
  const [editing, setEditing] = useState(false);
  const editingRef = useRef(false);
  const savedEdit = useRef(false);
  const timer = useRef(null);
  const digitBuf = useRef("");
  const digitTimer = useRef(null);
  const topRef = useRef(null);

  const total = flow.length;
  const safeIdx = Math.min(idx, total);
  const onReview = safeIdx === total;
  const item = flow[safeIdx];
  const currentId = item?.q.id;
  useEffect(() => {
    digitBuf.current = "";
    clearTimeout(digitTimer.current);
  }, [currentId]);
  const compass = useMemo(() => computeCompass(answers), [answers]);
  const name = (answers.name || "").trim().split(" ")[0];

  // wake the backend now so it is ready by the time they submit (pings again only while they keep answering)
  useEffect(() => { wakeServer(); }, []);
  useEffect(() => { save(KEYS.step, safeIdx); }, [safeIdx]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (error) setIdx(Number.MAX_SAFE_INTEGER); // submit failed, jump back to review
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = useCallback((next, edit = false) => {
    clearTimeout(timer.current);
    const to = Math.max(0, Math.min(next, total));
    setDir(to > safeIdx ? "fwd" : "back");
    setFieldError(null);
    editingRef.current = edit && to < total;
    setEditing(editingRef.current);
    setIdx(to);
    if (window.innerWidth < 960) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [safeIdx, total]);

  const next = useCallback(() => {
    if (!item) return;
    const msg = validate(item.q, answers[item.q.id]);
    if (msg) return setFieldError(msg);
    if (editing) savedEdit.current = true;
    go(editing ? total : safeIdx + 1);
  }, [item, answers, go, safeIdx, editing, total]);

  const setAnswer = useCallback((q, value) => {
    wakeServer();
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
    setFieldError(null);
    clearTimeout(timer.current);
    if (q.type === "single" || q.type === "scale") {
      timer.current = setTimeout(() => {
        setDir("fwd");
        if (editingRef.current) {
          editingRef.current = false;
          savedEdit.current = true;
          setEditing(false);
          setIdx(Number.MAX_SAFE_INTEGER); // clamped to the review screen
        } else {
          setIdx((i) => i + 1);
        }
      }, AUTO_ADVANCE_MS);
    }
  }, [setAnswers]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target.tagName;
      if (tag === "INPUT" && e.target.type === "text") return;
      if (tag === "TEXTAREA") return;

      if (onReview) return;
      const { q } = item;
      if (/^[0-9]$/.test(e.key)) {
        const pick = (n) => {
          if (q.type === "scale" && n >= 1 && n <= 5) setAnswer(q, n);
          else if (q.type === "single" && q.options[n - 1]) setAnswer(q, q.options[n - 1]);
          else if (q.type === "multi" && q.options[n - 1]) {
            const cur = answers[q.id];
            const nextVal = toggleMultiValue(q, cur, q.options[n - 1]);
            if (nextVal !== cur) setAnswer(q, nextVal);
          }
        };
        const count = q.type === "scale" ? 5 : q.options?.length || 0;
        // more than 9 options: wait a moment so 1 then 4 picks option 14
        clearTimeout(digitTimer.current);
        const typed = digitBuf.current + e.key;
        const n = Number(typed);
        if (count <= 9 || n * 10 > count) {
          digitBuf.current = "";
          pick(n);
        } else {
          digitBuf.current = typed;
          digitTimer.current = setTimeout(() => {
            digitBuf.current = "";
            pick(n);
          }, 600);
        }
      } else if (e.key === "Enter" && tag !== "BUTTON") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" && safeIdx > 0 && tag !== "BUTTON") {
        go(safeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onReview, answers, setAnswer, next, go, safeIdx]);

  // a changed answer can unlock new required questions (e.g. switching stage), ask those before the review
  useEffect(() => {
    if (!onReview || !savedEdit.current) return;
    savedEdit.current = false;
    const missing = flow.findIndex(({ q }) => validate(q, answers[q.id]));
    if (missing !== -1) go(missing, true);
  }, [onReview, flow, answers, go]);

  const submit = () => {
    const bad = flow.findIndex(({ q }) => validate(q, answers[q.id]));
    if (bad !== -1) {
      go(bad, true);
      setFieldError(validate(flow[bad].q, answers[flow[bad].q.id]));
      return;
    }
    const payload = {};
    flow.forEach(({ q }) => {
      if (!q.clientOnly && !isEmpty(answers[q.id])) {
        payload[q.id] = typeof answers[q.id] === "string" ? answers[q.id].trim() : answers[q.id];
      }
    });
    onSubmit(payload);
  };

  const pct = Math.round((safeIdx / Math.max(1, total)) * 100);
  const minutesLeft = Math.max(1, Math.ceil(((total - safeIdx) * 7) / 60));
  const currentSection = onReview ? steps.length : item.si;
  const cheerText = onReview || editing ? null : cheer(safeIdx, total);

  return (
    <div className="form-layout" ref={topRef}>
      <JourneyRail
        steps={steps}
        current={currentSection}
        flow={flow}
        idx={safeIdx}
        onJump={(si) => go(flow.findIndex((f) => f.si === si))}
        compass={compass}
      />

      <section className="panel" aria-live="polite">
        <div className="progress" aria-label={`${pct}% complete`}>
          <div className="progress-track"><span style={{ width: `${onReview ? 100 : pct}%` }} /></div>
          <div className="progress-meta">
            <span>{onReview ? "All done" : editing ? "Changing one answer" : `Question ${safeIdx + 1} of ${total}`}</span>
            <span>{onReview ? "Review" : editing ? "Back to review after this" : `~${minutesLeft} min left`}</span>
          </div>
        </div>

        {compass.ready && !onReview && (
          <p className="compass-chip">Leaning towards <strong>{compass.items[0].label}</strong></p>
        )}

        {!onReview && (
          <div key={item.q.id} className={`q-card slide-${dir}`}>
            <p className="q-kicker">
              <span>{item.section.title}</span>
              {cheerText && <span className="cheer">{cheerText}</span>}
            </p>
            <QuestionField
              question={item.q}
              value={answers[item.q.id]}
              onChange={(v) => setAnswer(item.q, v)}
              onEnter={next}
              error={fieldError}
            />
          </div>
        )}

        {onReview && (
          <div className={`q-card review slide-${dir}`}>
            <p className="q-kicker"><span>Review</span></p>
            <h2 className="review-title">{name ? `That's all, ${name}.` : "That's all the questions."}</h2>
            <p className="review-sub">Have a quick look. Tap any answer to change it.</p>
            {error && <div className="alert" role="alert">{error}</div>}

            <div className="review-list">
              {steps.map((s, si) => (
                <div key={s.id} className="review-group">
                  <h3>{s.short}</h3>
                  <ul>
                    {s.questions.map((q) => {
                      const i = flow.findIndex((f) => f.q.id === q.id);
                      return (
                        <li key={q.id}>
                          <button type="button" onClick={() => go(i, true)}>
                            <span className="r-q">{q.label}</span>
                            <span className={`r-a ${isEmpty(answers[q.id]) ? "skipped" : ""}`}>{formatAnswer(q, answers[q.id])}</span>
                            <Edit width={14} height={14} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        <footer className="panel-foot">
          <div className="foot-left">
            {editing ? (
              <button type="button" className="btn btn-ghost" onClick={() => go(total)}>
                <ArrowLeft /> Back to review
              </button>
            ) : safeIdx > 0 && (
              <button type="button" className="btn btn-ghost" onClick={() => go(safeIdx - 1)}>
                <ArrowLeft /> Back
              </button>
            )}
            <button
              type="button"
              className="btn btn-text"
              onClick={() => {
                if (window.confirm("Clear all answers and start over?")) { onReset(); go(0); }
              }}
            >
              Start over
            </button>
          </div>

          {onReview ? (
            <button type="button" className="btn btn-primary btn-lg" onClick={submit}>
              Make my plan <ArrowRight />
            </button>
          ) : (
            <div className="foot-right">
              <span className="kbd-hint" aria-hidden="true">
                {item.q.type === "text" ? "press Enter ↵" : "type a number to pick · Enter ↵"}
              </span>
              {editing ? (
                <button type="button" className="btn btn-primary" onClick={next}>
                  <Check /> Save and review
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={next}>
                  {!item.q.required && isEmpty(answers[item.q.id]) ? "Skip" : "Next"} <ArrowRight />
                </button>
              )}
            </div>
          )}
        </footer>
      </section>
    </div>
  );
}
