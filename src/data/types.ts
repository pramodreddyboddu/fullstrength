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
  /** One plain sentence: what it is. No jargon. */
  plain: string;
  /** An everyday comparison: "Think of it as…" */
  analogy: string;
  /** A real example: what a person types, and what comes back. */
  example: {
    youType: string;
    youGet: string;
  };
  useWhen: string;
  /** When to reach for something else instead. */
  notFor: string;
  status: "ga" | "beta" | "preview" | "legacy";
  /** Shown as a warning, e.g. when a tool is being retired or replaced. */
  notice?: string;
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
  /** Plain words for a non-technical reader: "What this means for you". */
  forYou?: string;
  /** One small thing to try, when there is something a beginner can do. */
  tryIt?: string;
  /** Official announcement or release note this entry was checked against. */
  sourceUrl?: string;
};

/** One way to get a job done: a tool, and optionally a lab to practise it. */
export type JobOption = {
  slug: "claude" | "gemini";
  toolId: string;
  labId?: string;
};

/** An everyday goal a beginner arrives with, mapped to the tool that does it. */
export type Job = {
  id: string;
  emoji: string;
  want: string;
  how: string;
  options: JobOption[];
  /** Set false to keep a goal out of the quiz when more than one tool is a fair answer. */
  quiz?: false;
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

export const categoryEmoji: Record<EcosystemCategory, string> = {
  chat: "💬",
  coding: "💻",
  create: "🎨",
  research: "🔎",
  desktop: "🖱️",
  api: "🔌",
};

export const categoryLabels: Record<EcosystemCategory, string> = {
  chat: "Chat & workspace",
  coding: "Coding agents",
  create: "Create & artifacts",
  research: "Research & knowledge",
  desktop: "Desktop & computer use",
  api: "API & builders",
};
