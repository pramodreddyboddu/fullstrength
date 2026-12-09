import Link from "next/link";
import { JobFinder } from "@/components/JobFinder";
import { ToolQuiz } from "@/components/ToolQuiz";
import { tools } from "@/data/tools";
import { formatPlaybookDate } from "@/lib/dates";
import { buildQuiz } from "@/lib/quiz";

export default function HomePage() {
  // The three newest changes worth knowing about, across both assistants.
  const latest = tools
    .flatMap((tool) =>
      tool.releases
        .filter((item) => item.beginnerImpact !== "low")
        .map((item) => ({ ...item, vendor: tool.name })),
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <main>
      <section className="intro">
        <div className="shell intro__inner">
          <h1>Learn AI tools the easy way.</h1>
          <p className="intro__lede">
            Tell us what you want to do. We’ll show you which tool to use and
            walk you through it. No tech skills needed.
          </p>
          <ol className="steps-strip">
            <li>
              <span>1</span> Pick a goal
            </li>
            <li>
              <span>2</span> Meet the tool
            </li>
            <li>
              <span>3</span> Try it in 10 minutes
            </li>
          </ol>
          <a className="btn btn-primary" href="#start">
            Start here ↓
          </a>
        </div>
      </section>

      <section id="start" className="shell section-block">
        <div className="section-heading">
          <h2>What do you want to do?</h2>
          <p>Tap one. That’s step 1.</p>
        </div>
        <JobFinder />
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>Not sure? Play a quick game</h2>
          <p>Guess the right tool. Five questions, one minute.</p>
        </div>
        <ToolQuiz questions={buildQuiz()} />
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>What’s new</h2>
          <p>The latest changes to Claude and Gemini, in plain words.</p>
        </div>
        <ul className="news-list">
          {latest.map((item) => (
            <li key={`${item.vendor}-${item.date}-${item.title}`}>
              <span className="news-list__meta">
                {formatPlaybookDate(item.date).replace(" CT", "")} · {item.vendor}
              </span>
              <strong>{item.title}</strong>
              <span>{item.forYou ?? item.summary}</span>
            </li>
          ))}
        </ul>
        <Link className="btn btn-ghost dark" href="/whats-new">
          See all updates →
        </Link>
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>Or just look around</h2>
          <p>Claude and Gemini are two popular AI assistants. See everything each one can do.</p>
        </div>
        <div className="tool-strip">
          {tools.map((tool) => (
            <Link key={tool.slug} href={`/${tool.slug}`} className="tool-link">
              <h3>{tool.name}</h3>
              <p>
                Made by {tool.vendor}. {tool.ecosystem.length} tools explained,{" "}
                {tool.labs.length} exercises to try.
              </p>
              <span className="tool-link__meta">See {tool.name} tools →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
