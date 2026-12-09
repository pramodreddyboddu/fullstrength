"use client";

import Link from "next/link";
import { useState } from "react";
import type { Lab } from "@/data/tools";
import { LabPanel } from "./LabPanel";

export type GoalAnswer = {
  vendor: string;
  toolName: string;
  plain: string;
  analogy: string;
  example: { youType: string; youGet: string };
  notice?: string;
  openUrl: string;
  moreHref: string;
  lab?: Lab;
};

// One goal, three numbered steps: the tool, what it looks like, try it.
export function GoalGuide({ answers }: { answers: GoalAnswer[] }) {
  const [choice, setChoice] = useState(0);
  const [copied, setCopied] = useState(false);
  const answer = answers[choice];
  if (!answer) return null;

  const sameVendor = new Set(answers.map((item) => item.vendor)).size === 1;

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(answer.example.youType);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="guide">
      {answers.length > 1 ? (
        <div className="guide__switch" role="group" aria-label="Choose your AI">
          <span>{sameVendor ? "Two ways to do it:" : "Which AI do you use?"}</span>
          {answers.map((item, index) => (
            <button
              key={item.moreHref}
              type="button"
              className={`job-pill ${index === choice ? "job-pill--go" : ""}`}
              aria-pressed={index === choice}
              onClick={() => {
                setChoice(index);
                setCopied(false);
              }}
            >
              {sameVendor ? item.toolName : item.vendor}
            </button>
          ))}
        </div>
      ) : null}

      <section className="guide-step">
        <p className="guide-step__label">
          <span>1</span> The tool to use
        </p>
        <h2>{answer.toolName}</h2>
        <p className="guide-step__vendor">Part of {answer.vendor}</p>
        {answer.notice ? (
          <p className="eco-item__notice">
            <strong>Heads up:</strong> {answer.notice}
          </p>
        ) : null}
        <p>{answer.plain}</p>
        <p className="guide-step__analogy">
          <strong>Think of it as:</strong> {answer.analogy}
        </p>
      </section>

      <section className="guide-step">
        <p className="guide-step__label">
          <span>2</span> What it looks like
        </p>
        <div className="chat-example">
          <div className="chat-bubble chat-bubble--you">
            <span className="chat-bubble__who">You type</span>
            {answer.example.youType}
          </div>
          <div className="chat-bubble chat-bubble--reply">
            <span className="chat-bubble__who">You get</span>
            {answer.example.youGet}
          </div>
        </div>
      </section>

      <section className="guide-step">
        <p className="guide-step__label">
          <span>3</span> Try it yourself
        </p>
        {answer.lab ? (
          <>
            <p>
              A guided exercise, about {answer.lab.time}. Follow one step at a
              time.
            </p>
            <LabPanel key={answer.lab.id} lab={answer.lab} startOpen />
          </>
        ) : (
          <>
            <ol className="mini-steps">
              <li>
                Open {answer.toolName}.{" "}
                <a href={answer.openUrl} target="_blank" rel="noreferrer">
                  Open it ↗
                </a>
              </li>
              <li>
                Type this (or tap copy):
                <span className="mini-steps__prompt">
                  {answer.example.youType}
                  <button type="button" className="copy-btn" onClick={copyExample}>
                    {copied ? "Copied" : "Copy"}
                  </button>
                </span>
              </li>
              <li>See what comes back, then change one word and try again.</li>
            </ol>
          </>
        )}
        <p className="guide-step__more">
          <Link href={answer.moreHref}>More about {answer.toolName}</Link>
        </p>
      </section>
    </div>
  );
}
