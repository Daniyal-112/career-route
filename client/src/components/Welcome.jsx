import RouteArt from "./RouteArt";
import { ArrowRight, Briefcase, Clock, Compass, Download, Shield, Sparkle, Target } from "./icons";
import { visibleSections } from "../data/questions";

const typicalCount = visibleSections({ stage: "University (3rd–4th year)" }).reduce((n, s) => n + s.questions.length, 0);

const PERKS = [
  { icon: Sparkle, title: "Your career persona", text: "A profile of how you think, based on your own answers." },
  { icon: Target, title: "3 careers ranked for you", text: "Each with a match score and the reasons from your answers." },
  { icon: Briefcase, title: "Real market picture", text: "Demand in Pakistan, remote and abroad, plus job titles to search." },
  { icon: Compass, title: "Week-by-week roadmap", text: "Sized to the time you can give each day. Tick off phases as you go." },
];

const STEPS = [
  ["Answer", `${typicalCount} quick taps, about 3 minutes`],
  ["Watch", "Your career compass updates live"],
  ["Get", "A full plan you can download as a PDF"],
];

export default function Welcome({ onStart, hasDraft, lastPlan, onShowLast }) {
  return (
    <div className="welcome-wrap">
      <section className="welcome">
        <div className="welcome-copy">
          <p className="eyebrow"><Sparkle width={14} height={14} /> Free AI career guide for CS students</p>
          <h1>
            Stop guessing. <span className="hl">Find the CS career</span> that fits you.
          </h1>
          <p className="lead">
            Tell us how you got here and what you actually enjoy. Get three careers matched to you,
            what the market looks like, exactly what to learn, and a roadmap built around your daily time.
          </p>
          <div className="welcome-actions">
            <button className="btn btn-primary btn-lg" onClick={onStart}>
              {hasDraft ? "Continue where you left off" : "Find my career"} <ArrowRight />
            </button>
            {lastPlan?.result && (
              <button className="btn btn-ghost btn-lg" onClick={onShowLast}>
                View my last plan
              </button>
            )}
          </div>
          <ul className="trust">
            <li><Clock width={15} height={15} /> About 3 minutes</li>
            <li><Shield width={15} height={15} /> No sign-up, no email</li>
            <li><Download width={15} height={15} /> PDF download</li>
          </ul>
        </div>
        <div className="welcome-art">
          <RouteArt />
        </div>
      </section>

      <section className="how" aria-label="How it works">
        {STEPS.map(([title, text], i) => (
          <div key={title} className="how-step">
            <span className="how-num">{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="perks" aria-label="What you get">
        <h2>What's in your plan</h2>
        <div className="perk-grid">
          {PERKS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="perk">
              <span className="perk-icon"><Icon width={20} height={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <h2>Your route starts with one question.</h2>
          <p>Your answers stay anonymous. Your name never leaves your device.</p>
        </div>
        <button className="btn btn-signal btn-lg" onClick={onStart}>
          Start now <ArrowRight />
        </button>
      </section>
    </div>
  );
}
