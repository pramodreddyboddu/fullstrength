import Link from "next/link";
import type { ToolPlaybook } from "@/data/tools";
import { freshnessLabel, formatPlaybookDate } from "@/lib/dates";
import { LabPanel } from "./LabPanel";

export function PlaybookView({ tool }: { tool: ToolPlaybook }) {
  return (
    <main className="playbook-page">
      <section className="playbook-hero">
        <div className="shell playbook-hero__inner">
          <p className="eyebrow">
            {tool.vendor} · {freshnessLabel(tool.updatedAt)}
          </p>
          <h1>{tool.name} playbook</h1>
          <p className="lede">{tool.tagline}</p>
          <div className="playbook-hero__actions">
            <a
              className="btn btn-primary"
              href={tool.startUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open {tool.name}
            </a>
            <a className="btn btn-ghost" href="#labs">
              Jump to labs
            </a>
          </div>
          <p className="timestamp">
            Playbook last reviewed {formatPlaybookDate(tool.updatedAt)}
          </p>
        </div>
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>What it is</h2>
          <p>Plain English, no hype.</p>
        </div>
        <p className="body-copy">{tool.whatItIs}</p>
        <p className="body-copy body-copy--muted">
          <strong>Best for:</strong> {tool.whoFor}
        </p>
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>Features that matter</h2>
          <p>What you will actually use while building.</p>
        </div>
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
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>What’s newly useful</h2>
          <p>Not every release — only changes that affect how you work.</p>
        </div>
        <ul className="bullet-list">
          {tool.newlyUseful.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>Common mistakes</h2>
          <p>Swap these habits early.</p>
        </div>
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
      </section>

      <section id="labs" className="shell section-block section-block--labs">
        <div className="section-heading">
          <h2>Labs</h2>
          <p>Practice one skill. Leave with something you built.</p>
        </div>
        <div className="lab-stack">
          {tool.labs.map((lab) => (
            <LabPanel key={lab.id} lab={lab} />
          ))}
        </div>
      </section>

      <section className="shell section-block section-block--next">
        <div className="next-panel">
          <h2>Next</h2>
          <p>
            Finish one lab, then open the other playbook. Depth beats coverage.
          </p>
          <div className="playbook-hero__actions">
            <Link
              className="btn btn-primary"
              href={tool.slug === "claude" ? "/gemini" : "/claude"}
            >
              Open {tool.slug === "claude" ? "Gemini" : "Claude"} playbook
            </Link>
            <Link className="btn btn-ghost" href="/how-we-update">
              How we stay current
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
