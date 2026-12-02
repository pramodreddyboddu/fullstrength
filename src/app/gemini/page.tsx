import type { Metadata } from "next";
import { PlaybookView } from "@/components/PlaybookView";
import { getTool } from "@/data/tools";

export const metadata: Metadata = {
  title: "Gemini playbook",
  description:
    "Learn Gemini in plain English with practical labs for briefs, tables, and work drafts.",
};

export default function GeminiPage() {
  const tool = getTool("gemini");
  if (!tool) return null;
  return <PlaybookView tool={tool} />;
}
