import type { Metadata } from "next";
import { PlaybookView } from "@/components/PlaybookView";
import { getTool } from "@/data/tools";

export const metadata: Metadata = {
  title: "Claude playbook",
  description:
    "Learn Claude in plain English with practical labs for notes, code review, and tiny builds.",
};

export default function ClaudePage() {
  const tool = getTool("claude");
  if (!tool) return null;
  return <PlaybookView tool={tool} />;
}
