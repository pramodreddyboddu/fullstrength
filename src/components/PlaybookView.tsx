import Link from "next/link";
import type { ToolPlaybook } from "@/data/tools";
import { freshnessLabel } from "@/lib/dates";
import { buildQuiz } from "@/lib/quiz";
import { EcosystemCatalog } from "./EcosystemCatalog";
import { LabPanel } from "./LabPanel";
import { LabProgress } from "./LabProgress";
import { ReleaseTimeline } from "./ReleaseTimeline";
import { ToolQuiz } from "./ToolQuiz";

// Order matters: things to DO come first (game, labs), things to READ later.
export function PlaybookView({ tool }: { tool: ToolPlaybook }) {
  const toolNames = Object.fromEntries(
    tool.ecosystem.map((item) => [item.id, item.name]),
  );

  return (
    <main className="playbook-page">
      <section className="playbook-hero">
        <div className="shell playbook-hero__inner">
          <p className="eyebrow">Made by {tool.vendor}</p>
          <h1>{tool.name} tools</h1>
          <p className="lede">
            {tool.name} is an AI assistant. Here is everything it can do,
            explained simply, with exercises to try.
          </p>
          <div className="playbook-hero__actions">
            <a className="btn btn-primary" href="#tools">
              See the tools
            </a>
            <a className="btn btn-ghost dark" href="#labs">
              Try an exercise
            </a>
          </div>
          <p className="timestamp">
            {freshnessLabel(tool.updatedAt)} ·{" "}
            <a href={tool.startUrl} target="_blank" rel="noreferrer">
              Open {tool.name} ↗
            </a>
          </p>
        </div>
      </section>

      <section id="tools" className="shell section-block">
        <div className="section-heading">
          <h2>1. Meet the tools</h2>
          <p>One line each. Tap “Show an example” to see it in action.</p>
        </div>
        <EcosystemCatalog tools={tool.ecosystem} />
      </section>

      <section id="labs" className="shell section-block section-block--labs">
        <div className="section-heading">
          <h2>2. Try it yourself</h2>
          <p>Short guided exercises. One step at a time.</p>
        </div>
        <LabProgress labIds={tool.labs.map((lab) => lab.id)} />
        <div className="lab-stack">
          {tool.labs.map((lab) => (
            <LabPanel key={lab.id} lab={lab} />
          ))}
        </div>
      </section>

      <section id="play" className="shell section-block">
        <div className="section-heading">
          <h2>3. Test yourself</h2>
          <p>Which {tool.name} tool would you open? Tap to guess.</p>
        </div>
        <ToolQuiz questions={buildQuiz(tool.slug)} />
      </section>

      <section id="timeline" className="shell section-block">
        <div className="section-heading">
          <h2>What’s new</h2>
          <p>Only the changes worth knowing about.</p>
        </div>
        <ReleaseTimeline releases={tool.releases} toolNames={toolNames} />
      </section>

      <section className="shell section-block">
        <details className="more-block">
          <summary>Tips and common mistakes</summary>
          <ul className="bullet-list">
            {tool.newlyUseful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mistake-list">
            {tool.mistakes.map((mistake) => (
              <div key={mistake.wrong} className="mistake-row">
                <p>
                  <span className="label-bad">Skip</span> {mistake.wrong}
                </p>
                <p>
                  <span className="label-good">Do</span> {mistake.better}
                </p>
              </div>
            ))}
          </div>
        </details>
        <details className="more-block">
          <summary>The longer explanation</summary>
          <p className="body-copy">{tool.whatItIs}</p>
          <p className="body-copy body-copy--muted">
            <strong>Best for:</strong> {tool.whoFor}
          </p>
          <div className="feature-list">
            {tool.features.map((feature) => (
              <div key={feature.name} className="feature-row">
                <h3>{feature.name}</h3>
                <p>{feature.plain}</p>
                <p className="feature-row__when">
                  <span>Use when</span> {feature.useWhen}
                </p>
              </div>
            ))}
          </div>
        </details>
      </section>

      <section className="shell section-block section-block--next">
        <div className="next-panel">
          <h2>Next</h2>
          <p>Done here? Pick a goal, or see the other AI assistant.</p>
          <div className="playbook-hero__actions">
            <Link
              className="btn btn-primary"
              href={tool.slug === "claude" ? "/gemini" : "/claude"}
            >
              See {tool.slug === "claude" ? "Gemini" : "Claude"} tools
            </Link>
            <Link className="btn btn-ghost" href="/#start">
              Pick a goal
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
