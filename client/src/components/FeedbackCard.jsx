import { useState } from "react";
import { sendFeedback } from "../api/career";
import { load, save, KEYS } from "../lib/storage";
import { Check, Sparkle } from "./icons";

const MAX = 1000;

export default function FeedbackCard({ defaultName, planId, planKey }) {
  const sentKey = KEYS.feedback(planKey);
  const [sent, setSent] = useState(() => load(sentKey, false));
  const [name, setName] = useState(defaultName || "");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, stays empty for humans
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  if (sent) {
    return (
      <section className="feedback card is-sent" aria-live="polite">
        <span className="feedback-done"><Check width={16} height={16} /></span>
        <div>
          <h2>Thanks for the feedback!</h2>
          <p className="fine">I read every message. It really helps make Career Route better.</p>
        </div>
      </section>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please add your name.");
    if (message.trim().length < 3) return setError("Write a few words so I know what to improve.");
    setState("sending");
    setError("");
    try {
      await sendFeedback({ name: name.trim(), message: message.trim(), planId: planId || undefined, website });
      save(sentKey, true);
      setSent(true);
    } catch (err) {
      setError(err.message);
      setState("idle");
    }
  };

  return (
    <section className="feedback card">
      <h2><Sparkle width={15} height={15} /> How was your plan?</h2>
      <p className="fine">Something off, missing or confusing? Tell me. Only your name and message are saved.</p>

      <form className="feedback-form" onSubmit={submit} noValidate>
        <label className="feedback-label" htmlFor="fb-name">Your name</label>
        <input
          id="fb-name"
          type="text"
          value={name}
          maxLength={40}
          autoComplete="given-name"
          placeholder="Your name"
          onChange={(e) => setName(e.target.value)}
        />

        <label className="feedback-label" htmlFor="fb-message">Your feedback</label>
        <textarea
          id="fb-message"
          rows={4}
          value={message}
          maxLength={MAX}
          placeholder="e.g. The roadmap felt too long, or I wish it covered…"
          onChange={(e) => setMessage(e.target.value)}
        />

        {/* bots fill every field, people never see this one */}
        <input
          className="hp-field"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        <div className="feedback-foot">
          <span className="fine">{message.length}/{MAX}</span>
          <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send feedback"}
          </button>
        </div>
        {error && <p className="alert" role="alert">{error}</p>}
      </form>
    </section>
  );
}
