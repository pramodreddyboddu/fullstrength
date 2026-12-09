import type { Metadata } from "next";
import { ReleaseTimeline } from "@/components/ReleaseTimeline";
import { tools } from "@/data/tools";
import { formatPlaybookDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "What’s new",
  description:
    "The latest Claude and Gemini releases in one list, in plain words, each linked to the official announcement.",
};

export default function WhatsNewPage() {
  const releases = tools.flatMap((tool) =>
    tool.releases.map((item) => ({ ...item, vendor: tool.name })),
  );
  const toolNames = Object.fromEntries(
    tools.flatMap((tool) => tool.ecosystem.map((item) => [item.id, item.name])),
  );
  const toolHrefs = Object.fromEntries(
    tools.flatMap((tool) =>
      tool.ecosystem.map((item) => [item.id, `/${tool.slug}#${item.id}`]),
    ),
  );
  const lastChecked = tools
    .map((tool) => tool.updatedAt)
    .sort()
    .at(-1);

  return (
    <main className="shell whats-new-page">
      <h1>What’s new</h1>
      <p className="lede">
        What changed in Claude and Gemini, newest first, explained in plain
        words. Each one tells you what it means for you.
      </p>
      <p className="explain-note">
        <strong>New here?</strong> “Smarter AI” means the brain behind the
        assistant was upgraded — you get better answers without doing anything.
        “Tool” and “New ability” mean there is something new you can use.
      </p>
      {lastChecked ? (
        <p className="timestamp">Last checked {formatPlaybookDate(lastChecked)}</p>
      ) : null}
      <ReleaseTimeline
        releases={releases}
        toolNames={toolNames}
        toolHrefs={toolHrefs}
        previewCount={8}
      />
    </main>
  );
}
