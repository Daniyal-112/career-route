import { useEffect, useRef } from "react";
import { Check } from "./icons";
import { isExclusiveOption, toggleMultiValue } from "../data/questions";

export default function QuestionField({ question, value, onChange, onEnter, error }) {
  const { id, label, type, options = [], max, hint, required, minLabel, maxLabel, placeholder, maxLength, emoji } = question;
  const selected = Array.isArray(value) ? value : [];
  // 3 cols only for long lists with short labels, otherwise text wraps too much
  const avgLen = options.reduce((n, o) => n + o.length, 0) / Math.max(1, options.length);
  const cols3 = options.length > 10 && avgLen < 24;
  const inputRef = useRef(null);

  useEffect(() => {
    if (type === "text") inputRef.current?.focus({ preventScroll: true });
  }, [id, type]);

  const toggleMulti = (opt) => {
    const next = toggleMultiValue(question, selected, opt);
    if (next !== selected) onChange(next);
  };

  return (
    <fieldset className={`question ${error ? "has-error" : ""}`} id={`q-${id}`} aria-describedby={error ? `err-${id}` : undefined}>
      <legend className="q-legend">
        {emoji && <span className="q-emoji" aria-hidden="true">{emoji}</span>}
        <span className="q-label">{label}</span>
      </legend>

      <p className="hint">
        {hint || (required ? "" : "Optional")}
        {type === "multi" && max && (
          <span className="counter" aria-live="polite">{selected.length} / {max}</span>
        )}
      </p>

      {type === "single" && (
        <div className={`options ${cols3 ? "options-3" : ""}`} role="radiogroup" aria-label={label}>
          {options.map((opt, i) => (
            <label key={opt} className={`option ${value === opt ? "is-selected" : ""}`}>
              <input type="radio" name={id} checked={value === opt} onChange={() => onChange(opt)} onClick={() => value === opt && onChange(opt)} />
              <span className="key" aria-hidden="true">{i + 1}</span>
              <span className="option-text">{opt}</span>
              <span className="mark mark-radio" aria-hidden="true"><Check width={12} height={12} /></span>
            </label>
          ))}
        </div>
      )}

      {type === "multi" && (
        <div className={`options ${cols3 ? "options-3" : ""}`}>
          {options.map((opt, i) => {
            const checked = selected.includes(opt);
            const disabled = !checked && !isExclusiveOption(opt) && max && max > 1 && selected.length >= max;
            return (
              <label key={opt} className={`option ${checked ? "is-selected" : ""} ${disabled ? "is-disabled" : ""}`}>
                <input type="checkbox" checked={checked} disabled={disabled} onChange={() => toggleMulti(opt)} />
                <span className="key" aria-hidden="true">{i + 1}</span>
                <span className="option-text">{opt}</span>
                <span className="mark mark-check" aria-hidden="true">{checked && <Check width={12} height={12} />}</span>
              </label>
            );
          })}
        </div>
      )}

      {type === "scale" && (
        <div className="scale">
          <div className="scale-row" role="radiogroup" aria-label={label}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                role="radio"
                aria-checked={value === n}
                className={`scale-step ${value === n ? "is-selected" : ""} ${value >= n ? "is-filled" : ""}`}
                onClick={() => onChange(n)}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="scale-ends">
            <span>{minLabel}</span>
            <span>{maxLabel}</span>
          </div>
        </div>
      )}

      {type === "text" && (
        <div className="text-field">
          <input
            ref={inputRef}
            type="text"
            id={`input-${id}`}
            aria-label={label}
            value={value || ""}
            maxLength={maxLength}
            placeholder={placeholder}
            autoComplete={id === "name" ? "given-name" : "off"}
            spellCheck={id !== "name"}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onEnter();
              }
            }}
          />
          {maxLength && <span className="char-count">{(value || "").length}/{maxLength}</span>}
        </div>
      )}

      {error && <p className="error-text" id={`err-${id}`} role="alert">{error}</p>}
    </fieldset>
  );
}
