import type { Metadata } from "next";
import { PlaybookView } from "@/components/PlaybookView";
import { getTool } from "@/data/tools";

export const metadata: Metadata = {
  title: "Gemini playbook",
  description:
    "Gemini toolkit map: App, Canvas, Deep Research, Code Assist, Antigravity, release timeline, and labs.",
};

export default function GeminiPage() {
  const tool = getTool("gemini");
  if (!tool) return null;
  return <PlaybookView tool={tool} />;
}
