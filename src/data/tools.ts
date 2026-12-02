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
  labs: Lab[];
};

export const tools: ToolPlaybook[] = [
  {
    slug: "claude",
    name: "Claude",
    vendor: "Anthropic",
    tagline: "A careful thinking partner for writing, reasoning, and building with code.",
    updatedAt: "2026-11-30",
    whatItIs:
      "Claude is an AI assistant you chat with in a browser (or through Claude Code in a terminal). You give it a goal in plain language. It helps you draft, analyze, plan, and write or edit code. You stay in control — it suggests; you decide what to keep.",
    whoFor:
      "Tech-curious people who write docs, review code, plan work, or build small tools — but do not want to memorize jargon to get value.",
    startUrl: "https://claude.ai",
    features: [
      {
        name: "Chat",
        plain: "A conversation where Claude remembers the thread and helps step by step.",
        useWhen: "You have a messy problem and need clarity, drafts, or options.",
      },
      {
        name: "Projects",
        plain: "A saved workspace with your files and instructions Claude should always follow.",
        useWhen: "You work on the same topic often (a product, a course, a codebase).",
      },
      {
        name: "Artifacts / canvas-style output",
        plain: "Longer outputs (docs, code, plans) shown in a side panel you can revise.",
        useWhen: "You want something you can edit and reuse, not just a chat reply.",
      },
      {
        name: "File upload",
        plain: "Drop in PDFs, text, or code so Claude can work from your real material.",
        useWhen: "You already have notes, specs, or logs and need them processed.",
      },
      {
        name: "Claude Code (optional)",
        plain: "A coding helper that can work across files in your project from the terminal.",
        useWhen: "You are building or refactoring software and want hands-on help in the repo.",
      },
    ],
    newlyUseful: [
      "Treat Projects as your default for repeat work — paste standing instructions once.",
      "Ask Claude to show its plan before editing code so you can course-correct early.",
      "Use short feedback loops: “rewrite only section 2” beats “make it better.”",
    ],
    mistakes: [
      {
        wrong: "One giant vague ask: “Build me an app.”",
        better: "Give the outcome, constraints, and first tiny slice to ship.",
      },
      {
        wrong: "Accepting the first draft without checking facts or code.",
        better: "Ask Claude to list assumptions, then verify the risky ones yourself.",
      },
      {
        wrong: "Pasting secrets, passwords, or private customer data.",
        better: "Use sample data. Redact names, keys, and internal IDs.",
      },
    ],
    labs: [
      {
        id: "claude-lab-1",
        number: 1,
        title: "Messy notes → clear action list",
        goal: "Turn rough meeting notes into owners, deadlines, and next steps.",
        time: "10–15 min",
        need: "A free Claude account and a short block of messy notes (real or sample).",
        steps: [
          {
            title: "Open Claude",
            detail: "Go to claude.ai and start a new chat.",
          },
          {
            title: "Paste your notes",
            detail: "Drop in raw notes — typos and incomplete sentences are fine.",
          },
          {
            title: "Use the starter prompt",
            detail: "Paste the prompt below after your notes.",
          },
          {
            title: "Tighten the list",
            detail: "Reply with: “Mark anything that is unclear as a question, not an action.”",
          },
          {
            title: "Export your result",
            detail: "Copy the final list into your notes app or doc.",
          },
        ],
        prompt: `Here are my rough notes:

[PASTE NOTES]

Please turn them into:
1) Decisions made
2) Action items with owner + due date (use “TBD” if missing)
3) Open questions

Keep language simple. Do not invent facts.`,
        success: [
          "You have a list with clear actions, not paragraphs.",
          "Missing owners/dates are marked TBD instead of guessed.",
          "Open questions are separated from decisions.",
        ],
        stretch: "Save this as a Project instruction: “Always format my notes this way.”",
      },
      {
        id: "claude-lab-2",
        number: 2,
        title: "Code review for bugs and gaps",
        goal: "Get a beginner-friendly review of a small function or script.",
        time: "15–20 min",
        need: "A short code snippet you wrote or found (20–80 lines is ideal).",
        steps: [
          {
            title: "Pick a small piece of code",
            detail: "One function or file — not an entire app.",
          },
          {
            title: "Ask for a structured review",
            detail: "Use the starter prompt so the feedback stays usable.",
          },
          {
            title: "Sort the findings",
            detail: "Tell Claude: “Rank by severity. Only keep issues I should fix this week.”",
          },
          {
            title: "Apply one fix",
            detail: "Change the highest-severity item yourself (or ask Claude for a patch).",
          },
        ],
        prompt: `Review this code for a junior-friendly developer.

Code:
[PASTE CODE]

Return:
- Bugs or likely bugs
- Missing edge cases
- Clarity issues
- What is already fine

Explain each point in plain English. Suggest a fix only for the top 3 issues.`,
        success: [
          "You received a ranked list, not a wall of text.",
          "You understand at least one real risk in the code.",
          "You applied or scheduled one concrete fix.",
        ],
        stretch: "Ask Claude to write a 3-line test that would catch the top bug.",
        tag: "Updated",
      },
      {
        id: "claude-lab-3",
        number: 3,
        title: "Build a tiny useful script",
        goal: "Ship a small helper (rename files, clean CSV, summarize a folder list) with Claude as coach.",
        time: "25–40 min",
        need: "Claude plus a place to run code (local terminal, or an online notebook).",
        steps: [
          {
            title: "Define the win",
            detail: "One sentence: “When this works, I can ___ in under a minute.”",
          },
          {
            title: "Ask for a plan first",
            detail: "Do not ask for all the code yet — ask for steps and inputs/outputs.",
          },
          {
            title: "Build slice 1",
            detail: "Implement only the happy path with sample data.",
          },
          {
            title: "Add one guardrail",
            detail: "Handle empty input or a missing file without crashing.",
          },
          {
            title: "Write a usage note",
            detail: "Have Claude draft a 5-line README so future-you remembers how to run it.",
          },
        ],
        prompt: `I want a tiny script with this outcome:
[DESCRIBE THE WIN IN ONE SENTENCE]

Constraints:
- Language: [Python or JavaScript]
- Beginner-friendly
- Works on sample data first

First give me:
1) Plan in 5 steps
2) Exact inputs and outputs
3) The smallest version of the code

Do not add extra features.`,
        success: [
          "The script runs on sample input without errors.",
          "You can explain what each part does in plain words.",
          "You have a short usage note saved next to the script.",
        ],
        stretch: "Ask Claude to suggest one improvement that saves you time next week — then decide if you want it.",
        tag: "New",
      },
    ],
  },
  {
    slug: "gemini",
    name: "Gemini",
    vendor: "Google",
    tagline: "A flexible assistant that shines with documents, tables, images, and Google-connected work.",
    updatedAt: "2026-11-28",
    whatItIs:
      "Gemini is Google’s AI assistant. You can chat with it, give it files, and (depending on your setup) use it beside Docs, Gmail, or other Google tools. It is especially handy when your work already lives in documents, sheets, or screenshots.",
    whoFor:
      "People who live in docs and spreadsheets, need summaries from long material, or want help drafting work artifacts without becoming an AI specialist.",
    startUrl: "https://gemini.google.com",
    features: [
      {
        name: "Chat",
        plain: "Ask questions and iterate until the answer fits your task.",
        useWhen: "You need research help, drafting, or step-by-step guidance.",
      },
      {
        name: "File and doc understanding",
        plain: "Upload or point Gemini at long text so it can summarize and extract.",
        useWhen: "You have PDFs, notes, or reports that are too long to skim well.",
      },
      {
        name: "Tables and structured extraction",
        plain: "Pull clean lists and fields out of messy text.",
        useWhen: "You want rows you can paste into a sheet or tracker.",
      },
      {
        name: "Multimodal (images / screenshots)",
        plain: "Show Gemini a screenshot or photo and ask what matters in it.",
        useWhen: "The information is visual — a UI, whiteboard, or chart.",
      },
      {
        name: "Google ecosystem helpers",
        plain: "In some plans, Gemini assists inside Docs, Gmail, and related tools.",
        useWhen: "Your drafts and inbox already live in Google Workspace.",
      },
    ],
    newlyUseful: [
      "For long docs, ask for a summary plus “decisions” and “risks” sections.",
      "When extracting tables, specify the exact column names you want.",
      "For screenshots, say what decision you are trying to make from the image.",
    ],
    mistakes: [
      {
        wrong: "“Summarize this” with no audience or length.",
        better: "“Summarize for a busy teammate in 8 bullets, then list open risks.”",
      },
      {
        wrong: "Trusting extracted numbers without checking the source.",
        better: "Ask Gemini to quote the line each number came from.",
      },
      {
        wrong: "Uploading confidential files you should not share.",
        better: "Use public samples or redacted copies for practice and real work policies.",
      },
    ],
    labs: [
      {
        id: "gemini-lab-1",
        number: 1,
        title: "Long doc → usable brief",
        goal: "Compress a long PDF or doc into a brief your teammate can act on.",
        time: "10–15 min",
        need: "Gemini access and a long doc (or a public sample PDF).",
        steps: [
          {
            title: "Open Gemini",
            detail: "Go to gemini.google.com and start a new chat.",
          },
          {
            title: "Add the document",
            detail: "Upload the file or paste a long section.",
          },
          {
            title: "Run the brief prompt",
            detail: "Use the starter prompt so the output stays structured.",
          },
          {
            title: "Verify one claim",
            detail: "Pick one important bullet and confirm it in the source doc.",
          },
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
          "Actions are concrete, not vague advice.",
          "You verified at least one important claim in the source.",
        ],
        stretch: "Ask for a 100-word version you could paste into Slack.",
      },
      {
        id: "gemini-lab-2",
        number: 2,
        title: "Messy text → clean table",
        goal: "Extract a spreadsheet-ready table from messy notes or a report.",
        time: "15 min",
        need: "A block of text with repeated items (people, tasks, products, expenses).",
        steps: [
          {
            title: "Choose your columns first",
            detail: "Write 3–6 column names before prompting.",
          },
          {
            title: "Ask for table-only output",
            detail: "Use the starter prompt with your column list.",
          },
          {
            title: "Clean empties",
            detail: "Say: “Use N/A for missing fields. Do not guess.”",
          },
          {
            title: "Paste into a sheet",
            detail: "Copy the markdown/CSV-style table into Google Sheets or Excel.",
          },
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
          "You have rows you can paste into a sheet.",
          "Missing data is marked N/A, not invented.",
          "Column names match what you asked for.",
        ],
        stretch: "Ask Gemini to flag rows that look inconsistent or duplicated.",
        tag: "Updated",
      },
      {
        id: "gemini-lab-3",
        number: 3,
        title: "Draft a work artifact end-to-end",
        goal: "Produce a polished email, project brief, or one-pager from rough bullets.",
        time: "20–30 min",
        need: "A rough outline of something you actually need to send or share.",
        steps: [
          {
            title: "Dump the rough bullets",
            detail: "Audience, goal, constraints, tone — incomplete is fine.",
          },
          {
            title: "Generate draft v1",
            detail: "Use the starter prompt for structure first.",
          },
          {
            title: "Force a rewrite pass",
            detail: "Ask: “Cut 20% and replace vague phrases with concrete ones.”",
          },
          {
            title: "Add your voice",
            detail: "Edit 3–5 lines yourself so it sounds like you, not a template.",
          },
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
          "You have a draft you would actually send after light edits.",
          "The ask to the reader is obvious.",
          "You personally rewrote a few lines so it sounds like you.",
        ],
        stretch: "Ask Gemini for a shorter version and a more formal version — keep the one you need.",
        tag: "New",
      },
    ],
  },
];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
