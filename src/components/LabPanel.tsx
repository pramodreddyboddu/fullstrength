"use client";

import { useState } from "react";
import type { Lab } from "@/data/tools";

export function LabPanel({ lab }: { lab: Lab }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(lab.number === 1);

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
    <article className={`lab-panel ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="lab-panel__toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <div className="lab-panel__heading">
          <span className="lab-panel__number">Lab {lab.number}</span>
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

          <ol className="lab-steps">
            {lab.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.detail}</span>
              </li>
            ))}
          </ol>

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
          </div>
        </div>
      ) : null}
    </article>
  );
}
