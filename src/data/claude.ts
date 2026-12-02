import type { ToolPlaybook } from "./types";

export const claudePlaybook: ToolPlaybook = {
  slug: "claude",
  name: "Claude",
  vendor: "Anthropic",
  tagline:
    "Not just a model — a full toolkit: chat, Projects, Artifacts, Claude Code, Cowork, Computer use, and more.",
  updatedAt: "2026-12-01",
  whatItIs:
    "Claude is Anthropic’s AI assistant family. The chat app is the front door, but the real strength is the toolkit around it: Projects for ongoing work, Artifacts/Design/Docs/Slides for things you can edit, Claude Code for building in a repo, Cowork for longer computer-side tasks, and Computer use when Claude needs to click through apps on your machine.",
  whoFor:
    "Tech-curious people who write, plan, review code, or build small tools — and want to know which Claude surface to open for which job.",
  startUrl: "https://claude.ai",
  features: [
    {
      name: "Pick the surface first",
      plain: "Chat for thinking. Projects for repeat work. Claude Code for repos. Artifacts for things you keep.",
      useWhen: "You feel lost between products — start by naming the outcome, then pick the tool.",
    },
    {
      name: "Standing instructions beat one-off prompts",
      plain: "Projects and Cowork remember how you like work done.",
      useWhen: "You do the same kind of task weekly.",
    },
    {
      name: "Make Claude show a plan before big edits",
      plain: "Especially in Claude Code and Computer use.",
      useWhen: "The task touches many files or real apps on your computer.",
    },
  ],
  newlyUseful: [
    "Treat Projects as the home base for ongoing workstreams (Team/Enterprise beta expanded Nov 30, 2026).",
    "Artifacts can become installable desktop apps in beta — useful for internal helpers you reuse.",
    "Computer use is expanding beyond research preview into Team/Enterprise beta — practice with low-risk tasks first.",
    "Claude Code is the default path when the work lives in a real codebase, not a chat paste.",
  ],
  mistakes: [
    {
      wrong: "Using only Claude chat for everything.",
      better: "Match the job: Projects for context, Code for repos, Artifacts for deliverables.",
    },
    {
      wrong: "Giving Computer use broad access on day one.",
      better: "Start with one allowed app and a tiny task you can undo.",
    },
    {
      wrong: "Pasting secrets into any Claude surface.",
      better: "Use sample data. Redact keys, customer names, and private IDs.",
    },
  ],
  ecosystem: [
    {
      id: "claude-chat",
      name: "Claude Chat (claude.ai)",
      category: "chat",
      plain: "The main conversation app. Ask, iterate, upload files, and get drafts or explanations.",
      useWhen: "You need thinking help, writing, analysis, or a first draft.",
      status: "ga",
      launchedAt: "2023-03-14",
      startUrl: "https://claude.ai",
      beginnerTip: "State the outcome and constraints in the first message.",
    },
    {
      id: "claude-projects",
      name: "Projects",
      category: "chat",
      plain: "A saved workspace with files and standing instructions Claude should always follow.",
      useWhen: "You return to the same product, course, or codebase often.",
      status: "beta",
      launchedAt: "2024-06-25",
      updatedAt: "2026-11-30",
      startUrl: "https://claude.ai",
      beginnerTip: "Write 5–10 standing rules once (tone, format, what never to invent).",
    },
    {
      id: "claude-artifacts",
      name: "Artifacts",
      category: "create",
      plain: "A side space for docs, apps, tools, and interactive pieces you can revise and share.",
      useWhen: "You want something reusable — not only a chat reply.",
      status: "ga",
      launchedAt: "2024-06-20",
      updatedAt: "2026-11-30",
      startUrl: "https://claude.ai",
      beginnerTip: "Say “put the result in an artifact” when you want an editable deliverable.",
    },
    {
      id: "claude-design",
      name: "Claude Design",
      category: "create",
      plain: "Design collaboration inside Claude — canvases, decks-adjacent visuals, and on-canvas edits.",
      useWhen: "You need a visual layout, mock, or design pass with Claude.",
      status: "ga",
      launchedAt: "2026-04-17",
      updatedAt: "2026-09-16",
      beginnerTip: "Bring a reference or design system early so outputs stay consistent.",
    },
    {
      id: "claude-docs",
      name: "Claude Docs",
      category: "create",
      plain: "Living documents you write with Claude and can keep updating with your team.",
      useWhen: "The artifact is a real doc that should evolve, not a one-off paste.",
      status: "ga",
      launchedAt: "2026-09-16",
      beginnerTip: "Start with outline → draft → tighten. Don’t ask for perfection in one shot.",
    },
    {
      id: "claude-slides",
      name: "Claude Slides",
      category: "create",
      plain: "Presentation-focused creation and editing inside Claude conversations.",
      useWhen: "You need a deck structure and slides, not a prose memo.",
      status: "ga",
      launchedAt: "2026-09-16",
      beginnerTip: "Give audience + decision you want from them before generating slides.",
    },
    {
      id: "claude-code",
      name: "Claude Code",
      category: "coding",
      plain: "A coding agent for your terminal and IDE that can plan, edit files, and help across a repo.",
      useWhen: "The work is software in a real project folder.",
      status: "ga",
      launchedAt: "2025-02-24",
      updatedAt: "2026-03-23",
      startUrl: "https://code.claude.com",
      beginnerTip: "Ask for a plan and the first small slice before letting it edit many files.",
    },
    {
      id: "claude-cowork",
      name: "Claude Cowork",
      category: "desktop",
      plain: "Longer-running work sessions (desktop/web/mobile) for tasks that continue across devices.",
      useWhen: "The job takes longer than one chat burst and should keep going.",
      status: "ga",
      launchedAt: "2026-04-09",
      updatedAt: "2026-09-16",
      beginnerTip: "Define done criteria up front so Cowork knows when to stop.",
    },
    {
      id: "claude-computer-use",
      name: "Computer use",
      category: "desktop",
      plain: "Lets Claude see allowed parts of your screen and operate desktop apps to finish a task.",
      useWhen: "The steps only exist in a GUI (clicks, menus, visual checks).",
      status: "beta",
      launchedAt: "2026-03-23",
      updatedAt: "2026-11-20",
      beginnerTip: "Practice on a throwaway folder and one app. Watch the first runs closely.",
    },
    {
      id: "claude-chrome",
      name: "Claude in Chrome",
      category: "desktop",
      plain: "Browser helper so Claude can work with what’s on web pages while you browse.",
      useWhen: "The task is on the web and you want help reading, filling, or verifying in-page.",
      status: "beta",
      launchedAt: "2025-12-01",
      beginnerTip: "Pair with Claude Code when you build locally and test in the browser.",
    },
    {
      id: "claude-meetings",
      name: "Claude Meetings",
      category: "chat",
      plain: "Adds Claude into Google Meet to take notes, answer questions, and build artifacts live.",
      useWhen: "You want live meeting notes and follow-up artifacts without manual cleanup later.",
      status: "beta",
      launchedAt: "2026-11-12",
      beginnerTip: "Tell Claude the meeting goal and what artifact you want at the end.",
    },
    {
      id: "claude-api",
      name: "Claude API + tools",
      category: "api",
      plain: "Build your own apps with Claude, including tools like code execution, Files API, and connectors.",
      useWhen: "You’re shipping a product feature, not just using the Claude app.",
      status: "ga",
      launchedAt: "2023-03-14",
      updatedAt: "2025-05-22",
      startUrl: "https://docs.anthropic.com",
      beginnerTip: "Start in the Claude app to learn prompting, then move proven workflows into the API.",
    },
  ],
  releases: [
    {
      date: "2026-12-01",
      title: "Claude for Apple Watch",
      kind: "feature",
      summary: "Quick Claude access from Apple Watch for short asks on the go.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-11-30",
      title: "Projects beta for Team/Enterprise + installable Artifacts apps",
      kind: "tool",
      summary:
        "New Projects workflow for orgs, and Artifacts can be installed like desktop apps in beta.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-projects", "claude-artifacts"],
    },
    {
      date: "2026-11-20",
      title: "Computer use beta for Team/Enterprise",
      kind: "feature",
      summary: "Computer use expands so Claude can work in allowed desktop apps for org plans.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-computer-use", "claude-cowork"],
    },
    {
      date: "2026-11-12",
      title: "Claude Meetings beta",
      kind: "tool",
      summary: "Claude joins Google Meet to note-take and build docs/slides during the call.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-meetings"],
    },
    {
      date: "2026-09-16",
      title: "Design, Docs, Slides in any conversation + Cowork everywhere",
      kind: "feature",
      summary:
        "Create designs/docs/decks inside normal chats; Cowork becomes part of everyday conversations.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-design", "claude-docs", "claude-slides", "claude-cowork"],
    },
    {
      date: "2026-04-17",
      title: "Claude Design launches",
      kind: "tool",
      summary: "Anthropic Labs launches Claude Design for collaborative visual work.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-design"],
    },
    {
      date: "2026-04-09",
      title: "Claude Cowork generally available",
      kind: "tool",
      summary: "Cowork GA on Claude Desktop for macOS and Windows.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-cowork"],
    },
    {
      date: "2026-03-23",
      title: "Computer use research preview",
      kind: "feature",
      summary: "Pro/Max users can let Claude click and navigate on-screen tasks in Cowork/Code.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-computer-use", "claude-code"],
    },
    {
      date: "2025-12-01",
      title: "Claude in Chrome beta for paid plans",
      kind: "tool",
      summary: "Browser extension workflow for paid subscribers, including Code + Chrome loops.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chrome", "claude-code"],
    },
    {
      date: "2025-05-22",
      title: "Claude 4 + Claude Code GA",
      kind: "model",
      summary:
        "Opus 4 / Sonnet 4 arrive; Claude Code becomes generally available with IDE and GitHub workflows.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-code", "claude-api"],
    },
    {
      date: "2024-06-25",
      title: "Projects launch",
      kind: "tool",
      summary: "Projects organize knowledge and chats for ongoing work.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-projects"],
    },
  ],
  labs: [
    {
      id: "claude-lab-1",
      number: 1,
      title: "Messy notes → clear action list",
      goal: "Turn rough meeting notes into owners, deadlines, and next steps.",
      time: "10–15 min",
      need: "Claude Chat and a short block of messy notes.",
      relatedToolIds: ["claude-chat"],
      steps: [
        { title: "Open Claude Chat", detail: "Go to claude.ai and start a new chat." },
        { title: "Paste your notes", detail: "Typos and incomplete sentences are fine." },
        { title: "Use the starter prompt", detail: "Paste the prompt below after your notes." },
        {
          title: "Tighten the list",
          detail: "Reply: “Mark anything unclear as a question, not an action.”",
        },
        { title: "Export", detail: "Copy the final list into your notes app." },
      ],
      prompt: `Here are my rough notes:

[PASTE NOTES]

Please turn them into:
1) Decisions made
2) Action items with owner + due date (use “TBD” if missing)
3) Open questions

Keep language simple. Do not invent facts.`,
      success: [
        "You have clear actions, not paragraphs.",
        "Missing owners/dates are TBD, not guessed.",
        "Open questions are separated from decisions.",
      ],
      stretch: "Move this into a Project with standing instructions for your meeting format.",
    },
    {
      id: "claude-lab-2",
      number: 2,
      title: "Code review for bugs and gaps",
      goal: "Get a beginner-friendly review of a small function or script.",
      time: "15–20 min",
      need: "Claude Chat or Claude Code plus 20–80 lines of code.",
      relatedToolIds: ["claude-chat", "claude-code"],
      tag: "Updated",
      steps: [
        { title: "Pick a small piece of code", detail: "One function or file — not an entire app." },
        { title: "Ask for a structured review", detail: "Use the starter prompt." },
        {
          title: "Sort the findings",
          detail: "“Rank by severity. Only keep issues I should fix this week.”",
        },
        { title: "Apply one fix", detail: "Change the top issue yourself or ask for a patch." },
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
        "You got a ranked list, not a wall of text.",
        "You understand at least one real risk.",
        "You applied or scheduled one concrete fix.",
      ],
      stretch: "Re-run the same review inside Claude Code against the real file in your repo.",
    },
    {
      id: "claude-lab-3",
      number: 3,
      title: "Build a tiny useful script",
      goal: "Ship a small helper with Claude as coach.",
      time: "25–40 min",
      need: "Claude Chat or Claude Code and a place to run code.",
      relatedToolIds: ["claude-code", "claude-chat"],
      tag: "New",
      steps: [
        {
          title: "Define the win",
          detail: "One sentence: “When this works, I can ___ in under a minute.”",
        },
        { title: "Ask for a plan first", detail: "Steps and inputs/outputs before full code." },
        { title: "Build slice 1", detail: "Happy path with sample data only." },
        { title: "Add one guardrail", detail: "Handle empty input or a missing file." },
        { title: "Write a usage note", detail: "5-line README for future-you." },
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
        "The script runs on sample input.",
        "You can explain what each part does.",
        "You saved a short usage note.",
      ],
      stretch: "If you use Claude Code, have it open the folder and apply the script there.",
    },
    {
      id: "claude-lab-4",
      number: 4,
      title: "First Claude Code loop in a real folder",
      goal: "Use Claude Code to inspect a project and make one safe improvement.",
      time: "20–30 min",
      need: "Claude Code installed and a small local project folder.",
      relatedToolIds: ["claude-code"],
      tag: "New",
      steps: [
        { title: "Open the project folder in your terminal", detail: "cd into a repo you can afford to experiment on." },
        { title: "Start Claude Code", detail: "Launch it in that folder." },
        {
          title: "Ask for a map first",
          detail: "Have it summarize the project structure and risky areas — no edits yet.",
        },
        {
          title: "Approve one tiny change",
          detail: "Example: improve an error message or add a README section.",
        },
        { title: "Review the diff yourself", detail: "Only keep what you understand." },
      ],
      prompt: `Before changing anything:
1) Summarize what this project appears to do
2) List the top 5 files that matter
3) Propose ONE tiny, safe improvement
Wait for my approval before editing files.`,
      success: [
        "You got a clear project map.",
        "Only one small change was made.",
        "You reviewed the diff before keeping it.",
      ],
      stretch: "Ask Claude Code to add a simple test for the change.",
    },
  ],
};
