import type { ToolPlaybook } from "./types";

export const geminiPlaybook: ToolPlaybook = {
  slug: "gemini",
  name: "Gemini",
  vendor: "Google",
  tagline:
    "Not just a model — Gemini app, Canvas, Deep Research, Code Assist, Gems, and Google Antigravity for agentic building.",
  updatedAt: "2026-12-01",
  whatItIs:
    "Gemini is Google’s AI family. Most people meet it as the Gemini app (chat + files). Around that sits a toolkit: Canvas for drafting and prototypes, Deep Research for long investigations, Code Assist in editors/GitHub, Gems for custom assistants, Workspace helpers in Docs/Gmail, and Google Antigravity — an agent-first coding platform (IDE, then Antigravity 2.0 desktop, CLI, and SDK).",
  whoFor:
    "People who live in docs/sheets, research messy topics, or want to build software with Google’s agent tools — without needing to memorize every product name.",
  startUrl: "https://gemini.google.com",
  features: [
    {
      name: "Chat vs Canvas vs Research",
      plain: "Chat answers. Canvas builds drafts/prototypes. Deep Research investigates at length.",
      useWhen: "You keep using chat for jobs that need a workspace or a report.",
    },
    {
      name: "Coding has multiple doors",
      plain: "Code Assist helps inside editors. Antigravity is for agent-led end-to-end building.",
      useWhen: "You’re unsure whether to “ask Gemini” or open a coding agent.",
    },
    {
      name: "Bring your own files",
      plain: "Uploads and Drive/Gmail-connected workflows beat vague prompts.",
      useWhen: "The answer depends on your notes, PDFs, or screenshots.",
    },
  ],
  newlyUseful: [
    "Google Antigravity is the big coding-agent surface — Editor + Manager first, then Antigravity 2.0 / CLI / SDK.",
    "Use Canvas when you want an editable draft or working prototype, not a chat paragraph.",
    "Deep Research is for multi-source investigations; ask it to separate facts from unknowns.",
    "Code Assist is the lighter daily coding helper inside your editor/GitHub.",
  ],
  mistakes: [
    {
      wrong: "Treating Gemini app chat as the only Google AI tool.",
      better: "Match the job: Canvas, Deep Research, Code Assist, or Antigravity.",
    },
    {
      wrong: "Starting Antigravity with a huge vague “build my startup.”",
      better: "Give one vertical slice, success checks, and a folder you’re okay changing.",
    },
    {
      wrong: "Trusting research numbers without source quotes.",
      better: "Ask for cited lines and verify the important ones yourself.",
    },
  ],
  ecosystem: [
    {
      id: "gemini-app",
      name: "Gemini app",
      category: "chat",
      plain: "Google’s main AI chat app for questions, drafts, uploads, and multimodal asks.",
      useWhen: "You need a fast thinking partner in the browser or mobile app.",
      status: "ga",
      launchedAt: "2024-02-08",
      startUrl: "https://gemini.google.com",
      beginnerTip: "Say who the answer is for and what “done” looks like.",
    },
    {
      id: "gemini-canvas",
      name: "Canvas",
      category: "create",
      plain: "An interactive space inside Gemini to create and refine docs, code, quizzes, and prototypes.",
      useWhen: "You want a living draft or preview, not only chat text.",
      status: "ga",
      launchedAt: "2025-03-18",
      updatedAt: "2025-05-20",
      startUrl: "https://gemini.google.com",
      beginnerTip: "Select Canvas in the prompt bar, then iterate section by section.",
    },
    {
      id: "gemini-deep-research",
      name: "Deep Research",
      category: "research",
      plain: "Long-form research that gathers sources and returns a structured report you can refine.",
      useWhen: "The question needs many sources and a brief you can trust enough to verify.",
      status: "ga",
      launchedAt: "2024-12-11",
      updatedAt: "2025-05-20",
      beginnerTip: "Ask for decisions, risks, and unknowns as separate sections.",
    },
    {
      id: "gemini-gems",
      name: "Gems",
      category: "chat",
      plain: "Custom Gemini assistants with saved instructions for repeat jobs.",
      useWhen: "You do the same workflow often (support tone, lesson planner, code reviewer).",
      status: "ga",
      launchedAt: "2024-08-01",
      beginnerTip: "Write the Gem instructions like a job description with examples.",
    },
    {
      id: "gemini-code-assist",
      name: "Gemini Code Assist",
      category: "coding",
      plain: "Coding help in your editor and GitHub — completions, edits, and review-style assistance.",
      useWhen: "You’re coding day-to-day and want inline help without a full agent platform.",
      status: "ga",
      launchedAt: "2024-05-14",
      updatedAt: "2025-05-20",
      beginnerTip: "Start with explain + suggest patch on one file before broad refactors.",
    },
    {
      id: "gemini-cli",
      name: "Gemini CLI",
      category: "coding",
      plain: "Terminal-centered Gemini coding assistant workflows (skills/MCP-style customization).",
      useWhen: "You prefer CLI workflows and lightweight agent loops in the terminal.",
      status: "ga",
      launchedAt: "2025-06-01",
      updatedAt: "2026-05-19",
      beginnerTip: "If you outgrow it, Antigravity CLI is the newer shared-harness path.",
    },
    {
      id: "antigravity",
      name: "Google Antigravity",
      category: "coding",
      plain:
        "Google’s agent-first coding platform: AI IDE + Agent Manager, browser control, and task artifacts for end-to-end builds.",
      useWhen: "You want an agent to plan, code, run, and verify across editor/terminal/browser.",
      status: "preview",
      launchedAt: "2025-11-18",
      updatedAt: "2026-05-19",
      startUrl: "https://antigravity.google",
      beginnerTip: "Give one concrete feature slice and review Artifacts (plan/walkthrough) before trusting big changes.",
    },
    {
      id: "antigravity-2",
      name: "Antigravity 2.0",
      category: "coding",
      plain: "Standalone desktop agent app (no IDE required) for sync/async agents, projects, and scheduled tasks.",
      useWhen: "You want mission-control style agents without living inside a classic IDE window.",
      status: "preview",
      launchedAt: "2026-05-19",
      startUrl: "https://antigravity.google",
      beginnerTip: "Start with one scheduled or async task you can inspect afterward.",
    },
    {
      id: "antigravity-cli",
      name: "Antigravity CLI",
      category: "coding",
      plain: "Terminal UI for the same Antigravity agent harness — invoke, monitor, and steer agents.",
      useWhen: "You want Antigravity power from the terminal with a fast loop.",
      status: "preview",
      launchedAt: "2026-05-19",
      beginnerTip: "Reuse settings across CLI and Antigravity 2.0 so permissions stay consistent.",
    },
    {
      id: "antigravity-sdk",
      name: "Antigravity SDK",
      category: "api",
      plain: "Python SDK to build on the Antigravity agent runtime with tools, policies, hooks, and skills.",
      useWhen: "You’re building your own agentic app on Google’s harness.",
      status: "preview",
      launchedAt: "2026-05-19",
      startUrl: "https://antigravity.google/docs",
      beginnerTip: "Keep shell/run permissions tight until you trust the workflow.",
    },
    {
      id: "gemini-workspace",
      name: "Gemini in Google Workspace",
      category: "chat",
      plain: "Gemini helpers inside Docs, Gmail, and related Workspace surfaces (plan-dependent).",
      useWhen: "Your drafts and inbox already live in Google Workspace.",
      status: "ga",
      launchedAt: "2023-07-01",
      beginnerTip: "Use it to rewrite and structure — then personally edit the ask/CTA.",
    },
    {
      id: "gemini-api",
      name: "Gemini API / AI Studio",
      category: "api",
      plain: "Build products with Gemini models, multimodal inputs, and developer tooling.",
      useWhen: "You’re shipping an app feature, not only using consumer Gemini tools.",
      status: "ga",
      launchedAt: "2023-12-13",
      startUrl: "https://aistudio.google.com",
      beginnerTip: "Prototype prompts in the Gemini app/AI Studio before wiring production calls.",
    },
  ],
  releases: [
    {
      date: "2026-05-19",
      title: "Antigravity 2.0 + CLI + SDK",
      kind: "tool",
      summary:
        "Standalone Antigravity 2.0 desktop agents, Antigravity CLI, and Python SDK on a shared agent harness.",
      beginnerImpact: "high",
      relatedToolIds: ["antigravity", "antigravity-2", "antigravity-cli", "antigravity-sdk"],
    },
    {
      date: "2025-11-18",
      title: "Google Antigravity public preview",
      kind: "tool",
      summary:
        "Agent-first coding platform with Editor + Manager surfaces, browser control, and verification artifacts.",
      beginnerImpact: "high",
      relatedToolIds: ["antigravity"],
    },
    {
      date: "2025-05-20",
      title: "Google I/O: Canvas, Deep Research, Code Assist upgrades",
      kind: "feature",
      summary:
        "Canvas creation menu expands; Deep Research accepts your PDFs/images; Code Assist GA paths broaden.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-canvas", "gemini-deep-research", "gemini-code-assist"],
    },
    {
      date: "2025-03-18",
      title: "Gemini Canvas launches",
      kind: "tool",
      summary: "Interactive space for writing, editing, and previewing docs/code with Gemini.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-canvas"],
    },
    {
      date: "2024-12-11",
      title: "Deep Research expands",
      kind: "tool",
      summary: "Long-form research reports become a first-class Gemini workflow.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-deep-research"],
    },
    {
      date: "2024-08-01",
      title: "Gems",
      kind: "tool",
      summary: "Custom Gemini assistants with saved instructions for repeat tasks.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-gems"],
    },
    {
      date: "2024-02-08",
      title: "Gemini app era",
      kind: "tool",
      summary: "Gemini becomes the main consumer chat surface for Google’s assistant experience.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app"],
    },
  ],
  labs: [
    {
      id: "gemini-lab-1",
      number: 1,
      title: "Long doc → usable brief",
      goal: "Compress a long PDF or doc into a brief a teammate can act on.",
      time: "10–15 min",
      need: "Gemini app and a long doc (or public sample PDF).",
      relatedToolIds: ["gemini-app", "gemini-deep-research"],
      steps: [
        { title: "Open Gemini", detail: "Go to gemini.google.com." },
        { title: "Add the document", detail: "Upload the file or paste a long section." },
        { title: "Run the brief prompt", detail: "Use the starter prompt below." },
        { title: "Verify one claim", detail: "Confirm one important bullet in the source." },
      ],
      prompt: `Create a brief from this document for a busy teammate.

Return:
1) 6–8 bullet summary
2) Decisions implied or stated
3) Risks / unknowns
4) Suggested next 3 actions

Do not invent facts. If something is unclear, put it under unknowns.`,
      success: [
        "The brief fits on one screen.",
        "Actions are concrete.",
        "You verified at least one claim.",
      ],
      stretch: "Re-run the same topic in Deep Research and compare what changed.",
    },
    {
      id: "gemini-lab-2",
      number: 2,
      title: "Messy text → clean table",
      goal: "Extract a spreadsheet-ready table from messy notes.",
      time: "15 min",
      need: "Gemini app and messy text with repeated items.",
      relatedToolIds: ["gemini-app", "gemini-canvas"],
      tag: "Updated",
      steps: [
        { title: "Choose columns first", detail: "Write 3–6 column names before prompting." },
        { title: "Ask for table-only output", detail: "Use the starter prompt." },
        { title: "Clean empties", detail: "“Use N/A for missing fields. Do not guess.”" },
        { title: "Paste into a sheet", detail: "Copy into Google Sheets or Excel." },
      ],
      prompt: `Extract a table from the text below.

Columns:
- Item
- Owner
- Status
- Due date
- Notes

Rules:
- One row per item
- Use N/A if missing
- Do not invent values

Text:
[PASTE TEXT]`,
      success: [
        "Rows paste cleanly into a sheet.",
        "Missing data is N/A, not invented.",
        "Columns match what you asked for.",
      ],
      stretch: "Move the cleaned table into Canvas and draft a one-page update from it.",
    },
    {
      id: "gemini-lab-3",
      number: 3,
      title: "Draft a work artifact end-to-end",
      goal: "Produce a polished email, brief, or one-pager from rough bullets.",
      time: "20–30 min",
      need: "Gemini app (Canvas optional) and a rough outline.",
      relatedToolIds: ["gemini-app", "gemini-canvas", "gemini-workspace"],
      tag: "New",
      steps: [
        { title: "Dump rough bullets", detail: "Audience, goal, constraints, tone." },
        { title: "Generate draft v1", detail: "Use the starter prompt." },
        { title: "Force a rewrite pass", detail: "“Cut 20% and replace vague phrases.”" },
        { title: "Add your voice", detail: "Edit 3–5 lines yourself." },
      ],
      prompt: `Help me draft this work artifact.

Type: [email / project brief / one-pager]
Audience: [who]
Goal: [what should happen after they read it]
Tone: clear, direct, no hype
Rough points:
[PASTE BULLETS]

Give me:
1) A tight outline
2) Full draft
3) Subject line or title options (3)`,
      success: [
        "You have a draft you’d send after light edits.",
        "The ask is obvious.",
        "You rewrote a few lines in your voice.",
      ],
      stretch: "Create a Gem that always drafts in your team’s format.",
    },
    {
      id: "gemini-lab-4",
      number: 4,
      title: "First Antigravity slice",
      goal: "Use Antigravity to ship one tiny verified feature slice — not a whole app.",
      time: "30–45 min",
      need: "Google Antigravity installed and a sample project folder.",
      relatedToolIds: ["antigravity", "antigravity-2", "antigravity-cli"],
      tag: "New",
      steps: [
        { title: "Open Antigravity", detail: "Start the app or CLI with your sample folder." },
        {
          title: "Define one slice",
          detail: "Example: “Add a /health route that returns ok” or “Add a README run section.”",
        },
        {
          title: "Ask for plan artifacts first",
          detail: "Review the task list / implementation plan before coding.",
        },
        {
          title: "Let it implement + verify",
          detail: "Watch browser/terminal verification if it offers recordings or walkthroughs.",
        },
        {
          title: "Leave feedback on one artifact",
          detail: "Comment on the plan or screenshot so the agent steers without a full restart.",
        },
      ],
      prompt: `Project goal for this session:
[ONE TINY FEATURE SLICE]

Constraints:
- Touch as few files as possible
- Show a plan before editing
- Verify with a simple run or screenshot
- Stop and ask if anything is destructive

Return artifacts I can review: task list, plan, and walkthrough.`,
      success: [
        "You reviewed a plan before major edits.",
        "One small slice landed and was verified.",
        "You gave feedback on an artifact at least once.",
      ],
      stretch: "Retry the same slice in Antigravity CLI and compare the feel.",
    },
  ],
};
