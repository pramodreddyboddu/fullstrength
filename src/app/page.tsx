import Image from "next/image";
import Link from "next/link";
import { tools } from "@/data/tools";
import { freshnessLabel } from "@/lib/dates";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero__media" aria-hidden>
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="hero__veil" />
        </div>
        <div className="shell hero__content">
          <p className="brand-lockup">Fullstrength</p>
          <h1>Learn the tool. Use its full strength.</h1>
          <p className="support">
            Practical Claude and Gemini playbooks with short labs — so you know
            what to build, not just what shipped.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/claude">
              Start with Claude
            </Link>
            <Link className="btn btn-ghost" href="/gemini">
              Start with Gemini
            </Link>
          </div>
        </div>
      </section>

      <section className="shell section-block">
        <div className="section-heading">
          <h2>Pick a playbook</h2>
          <p>Two tools. Clear explanations. Labs you can finish today.</p>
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

      <section className="shell section-block">
        <div className="section-heading">
          <h2>How it works</h2>
          <p>One loop. No newsfeed.</p>
        </div>
        <div className="how-it-works">
          <div className="how-step">
            <span className="how-step__index">01</span>
            <div>
              <h3>Read the playbook</h3>
              <p>What the tool is, which features matter, and what to avoid.</p>
            </div>
          </div>
          <div className="how-step">
            <span className="how-step__index">02</span>
            <div>
              <h3>Do one lab</h3>
              <p>Copy a starter prompt, practice in the real tool, check the success list.</p>
            </div>
          </div>
          <div className="how-step">
            <span className="how-step__index">03</span>
            <div>
              <h3>Build with confidence</h3>
              <p>When a useful update lands, we add or fix a lab — not a headline.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell promise-band">
        <div className="section-heading">
          <h2>Not AI news</h2>
          <p>
            Fullstrength stays current by watching Claude and Gemini, then
            updating the playbooks only when a change affects how you should
            use the tool.{" "}
            <Link href="/how-we-update" style={{ color: "var(--teal-deep)", fontWeight: 600 }}>
              See how we update
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
