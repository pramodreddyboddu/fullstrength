import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/data/tools";
import { freshnessLabel } from "@/lib/dates";

export const metadata: Metadata = {
  title: "How we update",
  description:
    "How Fullstrength stays current on Claude and Gemini without becoming a news site.",
};

export default function HowWeUpdatePage() {
  return (
    <main className="shell update-page">
      <p className="eyebrow">Ops</p>
      <h1>How Fullstrength stays live</h1>
      <p className="lede" style={{ maxWidth: "40rem" }}>
        We watch the full Claude and Gemini ecosystems — chat apps, coding
        agents like Claude Code and Antigravity, Canvas, Deep Research, and more.
        We publish when a change affects how beginners should use a tool —
        usually as a catalog/timeline edit plus a lab, not a news post.
      </p>

      <div className="update-grid">
        <div className="update-step">
          <h2>1. Always-on intake</h2>
          <p>
            Official Anthropic and Google Gemini sources feed one inbox via
            alerts and changelogs. This runs every day without us refreshing the
            internet by hand.
          </p>
        </div>
        <div className="update-step">
          <h2>2. Same-day triage</h2>
          <p>
            Filter: Does this change a beginner skill, break a lab, or unlock a
            new build? If no, we archive it. If yes, we schedule a playbook edit.
          </p>
        </div>
        <div className="update-step">
          <h2>3. Ship a lab, not a headline</h2>
          <p>
            Useful changes become a short “newly useful” note plus a new or
            fixed lab with a starter prompt and success checklist.
          </p>
        </div>
        <div className="update-step">
          <h2>4. Show freshness on the playbook</h2>
          <p>
            Each playbook carries an updated stamp so you can trust it is
            current — without a daily feed.
          </p>
        </div>
      </div>

      <section className="section-block" style={{ paddingTop: "2.5rem" }}>
        <div className="section-heading">
          <h2>Current playbooks</h2>
          <p>Open either path and practice one lab.</p>
        </div>
        <div className="tool-strip">
          {tools.map((tool) => (
            <Link key={tool.slug} href={`/${tool.slug}`} className="tool-link">
              <h3>{tool.name}</h3>
              <p>{tool.tagline}</p>
              <span className="tool-link__meta">{freshnessLabel(tool.updatedAt)}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
