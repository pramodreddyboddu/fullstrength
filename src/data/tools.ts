import { claudePlaybook } from "./claude";
import { geminiPlaybook } from "./gemini";
import type { ToolPlaybook } from "./types";

export type {
  EcosystemCategory,
  EcosystemTool,
  Feature,
  Job,
  JobOption,
  Lab,
  LabStep,
  Mistake,
  ReleaseItem,
  ToolPlaybook,
} from "./types";

export { categoryEmoji, categoryLabels } from "./types";
export { jobs } from "./jobs";

export const tools: ToolPlaybook[] = [claudePlaybook, geminiPlaybook];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
