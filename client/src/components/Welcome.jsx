import RouteArt from "./RouteArt";
import { ArrowRight, Clock, Download, Shield } from "./icons";
import { visibleSections } from "../data/questions";

const typicalCount = visibleSections({ stage: "University (3rd–4th year)" }).reduce((n, s) => n + s.questions.length, 0);

const IN_THE_PLAN = [
  ["Three careers", "that suit your answers, with the reasons spelled out."],
  ["The job market", "for each one in Pakistan and for remote work."],
  ["What to learn", "in order, skipping what you already know."],
  ["A roadmap", "sized to the time you can give each day."],
  ["Five project ideas", "per career, from easy to hard."],
  ["Free courses and channels", "to start with today."],
];

export default function Welcome({ onStart, hasDraft, lastPlan, onShowLast }) {
  return (
    <div className="welcome-wrap">
      <section className="welcome">
        <div className="welcome-copy">
          <p className="eyebrow">For CS students in Pakistan</p>
          <h1>
            Not sure which <span className="hl">CS career</span> to go for?
          </h1>
          <p className="lead">
            Answer {typicalCount} short questions about your studies, skills and what you like doing.
            You'll get three careers that fit you, what to learn for each, and a plan that matches
            the time you actually have.
          </p>
          <div className="welcome-actions">
            <button className="btn btn-primary btn-lg" onClick={onStart}>
              {hasDraft ? "Continue where you left off" : "Start the questions"} <ArrowRight />
            </button>
            {lastPlan?.result && (
              <button className="btn btn-ghost btn-lg" onClick={onShowLast}>
                View my last plan
              </button>
            )}
          </div>
          <ul className="trust">
            <li><Clock width={15} height={15} /> About 3 minutes</li>
            <li><Shield width={15} height={15} /> No sign-up</li>
            <li><Download width={15} height={15} /> Save it as a PDF</li>
          </ul>
        </div>
        <div className="welcome-art">
          <RouteArt />
        </div>
      </section>

      <section className="plan-contents" aria-labelledby="in-plan">
        <h2 id="in-plan">What you get at the end</h2>
        <ul>
          {IN_THE_PLAN.map(([title, text]) => (
            <li key={title}><strong>{title}</strong> {text}</li>
          ))}
        </ul>
        <p className="fine">
          Your answers aren't linked to you, and your name stays on your device.
        </p>
      </section>
    </div>
  );
}
