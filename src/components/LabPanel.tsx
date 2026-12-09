"use client";

import { useEffect, useState } from "react";
import type { Lab } from "@/data/tools";
import { setLabDone, useDoneLabs } from "@/lib/progress";

const CONFETTI = ["🎉", "✨", "🎊", "⭐", "🙌", "💪", "🎈", "✨", "🎉", "⭐"];

export function LabPanel({ lab, startOpen }: { lab: Lab; startOpen?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(startOpen ?? lab.number === 1);
  const [celebrating, setCelebrating] = useState(false);
  const [step, setStep] = useState(0);
  const lastStep = lab.steps.length - 1;
  const done = useDoneLabs().has(lab.id);

  function toggleDone() {
    setLabDone(lab.id, !done);
    if (!done) {
      setCelebrating(true);
      window.setTimeout(() => setCelebrating(false), 1400);
    }
  }

  // Arriving from a "Practise" link (…#lab-id) should open that lab.
  useEffect(() => {
    function openIfTargeted() {
      if (window.location.hash === `#${lab.id}`) setOpen(true);
    }
    const frame = window.setTimeout(openIfTargeted, 0);
    window.addEventListener("hashchange", openIfTargeted);
    return () => {
      window.clearTimeout(frame);
      window.removeEventListener("hashchange", openIfTargeted);
    };
  }, [lab.id]);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(lab.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article
      id={lab.id}
      className={`lab-panel ${open ? "is-open" : ""} ${done ? "is-done" : ""}`}
    >
      <button
        type="button"
        className="lab-panel__toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <div className="lab-panel__heading">
          <span className="lab-panel__number">
            {done ? "✓ " : ""}Exercise {lab.number}
          </span>
          {lab.tag ? <span className="lab-tag">{lab.tag}</span> : null}
          <h3>{lab.title}</h3>
          <p>{lab.goal}</p>
        </div>
        <span className="lab-panel__meta">
          {lab.time}
          <span className="lab-panel__chevron" aria-hidden>
            {open ? "–" : "+"}
          </span>
        </span>
      </button>

      {open ? (
        <div className="lab-panel__body">
          <p className="lab-need">
            <strong>You need:</strong> {lab.need}
          </p>

          <div className="lab-stepper">
            <p className="lab-stepper__count">
              Step {step + 1} of {lab.steps.length}
              <span className="quiz__dots" aria-hidden>
                {lab.steps.map((item, dot) => (
                  <span
                    key={item.title}
                    className={dot < step ? "is-past" : dot === step ? "is-now" : ""}
                  />
                ))}
              </span>
            </p>
            <div aria-live="polite">
              <p className="lab-stepper__title">{lab.steps[step].title}</p>
              <p className="lab-stepper__detail">{lab.steps[step].detail}</p>
            </div>
            <div className="lab-stepper__nav">
              <button
                type="button"
                className="job-pill"
                onClick={() => setStep((value) => Math.max(0, value - 1))}
                disabled={step === 0}
              >
                ← Back
              </button>
              <button
                type="button"
                className="job-pill job-pill--go"
                onClick={() => setStep((value) => Math.min(lastStep, value + 1))}
                disabled={step === lastStep}
              >
                {step === lastStep ? "Last step" : "Next step →"}
              </button>
            </div>
          </div>

          <div className="prompt-block">
            <div className="prompt-block__top">
              <span>Starter prompt</span>
              <button type="button" onClick={copyPrompt} className="copy-btn">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre>{lab.prompt}</pre>
          </div>

          <div className="success-block">
            <h4>You succeeded if…</h4>
            <ul>
              {lab.success.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="stretch">
              <strong>Stretch:</strong> {lab.stretch}
            </p>
            <div className="lab-done">
              <button
                type="button"
                className={`btn lab-done__btn ${done ? "is-done" : ""}`}
                aria-pressed={done}
                onClick={toggleDone}
              >
                {done ? "Done ✓ (tap to undo)" : "I did it! 🎉"}
              </button>
              {celebrating ? (
                <span className="confetti" aria-hidden>
                  {CONFETTI.map((piece, index) => (
                    <span
                      key={index}
                      style={{ "--i": index } as React.CSSProperties}
                    >
                      {piece}
                    </span>
                  ))}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
