import { useCallback, useEffect, useState } from "react";
import Welcome from "./components/Welcome";
import QuestionFlow from "./components/QuestionFlow";
import Loading from "./components/Loading";
import CareerResult from "./components/CareerResult";
import { analyzeCareer, getResult } from "./api/career";
import { sanitizeAnswers } from "./data/questions";
import { load, save, KEYS } from "./lib/storage";
import { Moon, Sun } from "./components/icons";

const SHARE_PATH = /^\/r\/([A-Za-z0-9_-]{16})\/?$/;

function initialTheme() {
  const saved = load(KEYS.theme, null);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [answers, setAnswers] = useState(() => sanitizeAnswers(load(KEYS.draft, {})));
  const [error, setError] = useState("");
  const [plan, setPlan] = useState(null);
  const [theme, setTheme] = useState(initialTheme);
  const lastPlan = load(KEYS.lastPlan, null);

  useEffect(() => { save(KEYS.draft, answers); }, [answers]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save(KEYS.theme, theme);
  }, [theme]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [screen]);

  const openFromUrl = useCallback(async () => {
    const match = window.location.pathname.match(SHARE_PATH);
    if (!match) return;
    const id = match[1];
    const own = load(KEYS.lastPlan, null);
    if (own?.id === id) {
      setPlan({ ...own, shared: false });
      setScreen("result");
      return;
    }
    setScreen("loading");
    try {
      const data = await getResult(id);
      setPlan({ ...data, shared: true });
      setScreen("result");
    } catch {
      setScreen("missing");
    }
  }, []);

  useEffect(() => {
    openFromUrl();
    const onPop = () => {
      if (SHARE_PATH.test(window.location.pathname)) openFromUrl();
      else setScreen("welcome");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [openFromUrl]);

  const goHome = () => {
    if (window.location.pathname !== "/") window.history.pushState(null, "", "/");
    setScreen("welcome");
  };

  const handleSubmit = async (payload) => {
    setError("");
    setScreen("loading");
    try {
      const data = await analyzeCareer(payload);
      const next = { ...data, name: answers.name || "", savedAt: Date.now() };
      save(KEYS.lastPlan, next);
      setPlan({ ...next, shared: false });
      if (data.id) window.history.pushState(null, "", `/r/${data.id}`);
      setScreen("result");
    } catch (err) {
      setError(err.message);
      setScreen("form");
    }
  };

  const showLastPlan = () => {
    setPlan({ ...lastPlan, shared: false });
    if (lastPlan.id) window.history.pushState(null, "", `/r/${lastPlan.id}`);
    setScreen("result");
  };

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={goHome} aria-label="Career Route home">
          <span className="brand-mark" aria-hidden="true" />
          Career Route
        </button>
        <div className="topbar-right">
          <span className="topbar-note">No sign-up · Free · Private</span>
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun width={18} height={18} /> : <Moon width={18} height={18} />}
          </button>
        </div>
      </header>

      <main className="main">
        {screen === "welcome" && (
          <Welcome
            onStart={() => setScreen("form")}
            hasDraft={Object.keys(answers).some((k) => k !== "name")}
            lastPlan={lastPlan}
            onShowLast={showLastPlan}
          />
        )}
        {screen === "form" && (
          <QuestionFlow
            answers={answers}
            setAnswers={setAnswers}
            onSubmit={handleSubmit}
            onReset={() => { setAnswers({}); save(KEYS.step, 0); }}
            error={error}
          />
        )}
        {screen === "loading" && <Loading name={answers.name} />}
        {screen === "result" && plan && (
          <CareerResult
            plan={plan}
            onRestart={() => {
              goHome();
              setScreen("form");
              save(KEYS.step, 0);
            }}
          />
        )}
        {screen === "missing" && (
          <section className="missing">
            <h1>This plan isn't available</h1>
            <p className="lead">The link may be wrong, or the plan has expired. Making a new one takes about 3 minutes.</p>
            <button className="btn btn-primary btn-lg" onClick={() => { goHome(); setScreen("form"); }}>
              Make my own plan
            </button>
          </section>
        )}
      </main>

      <footer className="site-foot">
        <p>Made for CS students in Pakistan. AI advice is a starting point; talk to seniors and mentors too.</p>
        <p className="credit">
          Developed by{" "}
          <a
            className="dev-link"
            href="https://daniyalrehman-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Daniyal
          </a>
        </p>
      </footer>
    </div>
  );
}
