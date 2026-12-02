import { claudePlaybook } from "./claude";
import { geminiPlaybook } from "./gemini";
import type { ToolPlaybook } from "./types";

export type {
  EcosystemCategory,
  EcosystemTool,
  Feature,
  Lab,
  LabStep,
  Mistake,
  ReleaseItem,
  ToolPlaybook,
} from "./types";

export { categoryLabels } from "./types";

export const tools: ToolPlaybook[] = [claudePlaybook, geminiPlaybook];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
