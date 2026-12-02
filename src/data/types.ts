export type LabStep = {
  title: string;
  detail: string;
};

export type Lab = {
  id: string;
  number: number;
  title: string;
  goal: string;
  time: string;
  need: string;
  steps: LabStep[];
  prompt: string;
  success: string[];
  stretch: string;
  tag?: "New" | "Updated";
  relatedToolIds?: string[];
};

export type Feature = {
  name: string;
  plain: string;
  useWhen: string;
};

export type Mistake = {
  wrong: string;
  better: string;
};

export type EcosystemCategory =
  | "chat"
  | "coding"
  | "create"
  | "research"
  | "desktop"
  | "api";

export type EcosystemTool = {
  id: string;
  name: string;
  category: EcosystemCategory;
  plain: string;
  useWhen: string;
  status: "ga" | "beta" | "preview";
  launchedAt: string;
  updatedAt?: string;
  startUrl?: string;
  beginnerTip: string;
};

export type ReleaseItem = {
  date: string;
  title: string;
  kind: "tool" | "model" | "feature";
  summary: string;
  beginnerImpact: "high" | "medium" | "low";
  relatedToolIds?: string[];
};

export type ToolPlaybook = {
  slug: "claude" | "gemini";
  name: string;
  vendor: string;
  tagline: string;
  updatedAt: string;
  whatItIs: string;
  whoFor: string;
  startUrl: string;
  features: Feature[];
  newlyUseful: string[];
  mistakes: Mistake[];
  ecosystem: EcosystemTool[];
  releases: ReleaseItem[];
  labs: Lab[];
};

export const categoryLabels: Record<EcosystemCategory, string> = {
  chat: "Chat & workspace",
  coding: "Coding agents",
  create: "Create & artifacts",
  research: "Research & knowledge",
  desktop: "Desktop & computer use",
  api: "API & builders",
};
