import type { Job } from "./types";

// Everyday goals, in the words a beginner would use, each mapped to the tool
// that does it (and a lab to practise, when one exists). Tool and lab ids must
// match entries in claude.ts / gemini.ts.
export const jobs: Job[] = [
  {
    id: "notes-to-actions",
    emoji: "📝",
    want: "Turn messy notes into a clear to-do list",
    how: "Paste the notes into a chat and ask for decisions, actions, and open questions.",
    options: [
      { slug: "claude", toolId: "claude-chat", labId: "claude-lab-1" },
      { slug: "gemini", toolId: "gemini-app", labId: "gemini-lab-2" },
    ],
  },
  {
    id: "understand-long-doc",
    quiz: false,
    emoji: "📚",
    want: "Understand a long document quickly",
    how: "Upload the file and ask for a short brief, then check one claim against the original.",
    options: [
      { slug: "gemini", toolId: "gemini-app", labId: "gemini-lab-1" },
      { slug: "claude", toolId: "claude-chat" },
    ],
  },
  {
    id: "research-topic",
    emoji: "🔎",
    want: "Research a topic and get sources",
    how: "Let a research tool read many websites for a few minutes and hand back a report with links.",
    options: [{ slug: "gemini", toolId: "gemini-deep-research" }],
  },
  {
    id: "write-document",
    emoji: "✍️",
    want: "Write a document I’ll keep editing",
    how: "Work in a document that sits beside the chat, so the draft stays in one place.",
    options: [
      { slug: "claude", toolId: "claude-docs" },
      { slug: "gemini", toolId: "gemini-canvas", labId: "gemini-lab-3" },
    ],
  },
  {
    id: "make-slides",
    emoji: "📊",
    want: "Make a slide deck",
    how: "Say who the audience is and what you want them to decide, then ask for the deck.",
    options: [{ slug: "claude", toolId: "claude-slides" }],
  },
  {
    id: "build-small-app",
    emoji: "🧩",
    want: "Build a small app without knowing how to code",
    how: "Describe the tool you want and ask for a working version you can click on.",
    options: [
      { slug: "claude", toolId: "claude-artifacts" },
      { slug: "gemini", toolId: "gemini-canvas" },
    ],
  },
  {
    id: "repeat-work",
    emoji: "🔁",
    want: "Stop re-explaining myself every time",
    how: "Save your instructions and files once, so every new chat starts with them.",
    options: [
      { slug: "claude", toolId: "claude-projects" },
      { slug: "gemini", toolId: "gemini-skills" },
    ],
  },
  {
    id: "email-and-docs",
    emoji: "📬",
    want: "Get help inside Gmail and Google Docs",
    how: "Use the assistant built into the apps you already have open.",
    options: [{ slug: "gemini", toolId: "gemini-workspace" }],
  },
  {
    id: "code-project",
    emoji: "💻",
    want: "Get help with code in a real project",
    how: "Open a coding helper in the project folder and ask for a plan before any changes.",
    options: [
      { slug: "claude", toolId: "claude-code", labId: "claude-lab-4" },
      { slug: "gemini", toolId: "antigravity", labId: "gemini-lab-4" },
    ],
  },
  {
    id: "do-it-for-me",
    emoji: "🖱️",
    want: "Have AI click through an app or website for me",
    how: "Give it one small, undoable task and watch the first few runs.",
    options: [
      { slug: "claude", toolId: "claude-computer-use" },
      { slug: "claude", toolId: "claude-chrome" },
    ],
  },
];
