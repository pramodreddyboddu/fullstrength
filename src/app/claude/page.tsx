import type { Metadata } from "next";
import { PlaybookView } from "@/components/PlaybookView";
import { getTool } from "@/data/tools";

export const metadata: Metadata = {
  title: "Claude playbook",
  description:
    "Claude toolkit map: Chat, Projects, Artifacts, Claude Code, Cowork, Computer use, release timeline, and labs.",
};

export default function ClaudePage() {
  const tool = getTool("claude");
  if (!tool) return null;
  return <PlaybookView tool={tool} />;
}
