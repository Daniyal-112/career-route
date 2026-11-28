import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { load, KEYS } from "./lib/storage";
import "./styles.css";

// set theme before first render so dark mode doesn't flash
const saved = load(KEYS.theme, null);
document.documentElement.dataset.theme =
  saved === "light" || saved === "dark"
    ? saved
    : window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
