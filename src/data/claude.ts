import type { ToolPlaybook } from "./types";

// Anthropic’s official Claude release notes: the first place to check a date.
const RELEASE_NOTES = "https://claude.com/changelog";

export const claudePlaybook: ToolPlaybook = {
  slug: "claude",
  name: "Claude",
  vendor: "Anthropic",
  tagline:
    "Not just a model — a full toolkit: chat, Projects, Artifacts, Claude Code, Cowork, Computer use, and more.",
  updatedAt: "2026-12-09",
  whatItIs:
    "Claude is Anthropic’s AI assistant family. The chat app is the front door, but the real strength is the toolkit around it: Projects for ongoing work, Artifacts/Design/Docs/Slides for things you can edit, Claude Code for building in a repo, Cowork for longer computer-side tasks, and Computer use when Claude needs to click through apps on your machine.",
  whoFor:
    "Anyone who writes, plans, studies, or builds — and wants to know which Claude tool to open for which job. No technical background needed for most of it.",
  startUrl: "https://claude.ai",
  features: [
    {
      name: "Pick the surface first",
      plain:
        "Chat for thinking. Projects for repeat work. Claude Code for repos. Artifacts for things you keep.",
      useWhen:
        "You feel lost between products — start by naming the outcome, then pick the tool.",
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
    "Treat Projects as the home base for ongoing work (a new Projects beta reached Team and Enterprise on Nov 30, 2026).",
    "An artifact can now be installed like an app on your computer (beta, Nov 24, 2026) — handy for a small helper you reuse.",
    "Claude Design moved inside the normal Claude app (Dec 1, 2026). The separate Design website closes on Dec 14, so move or download anything you made there.",
    "The newest top model is Claude Fable 5.2 (Nov 9, 2026). For beginners, which tool you open still matters more than which model you pick.",
  ],
  mistakes: [
    {
      wrong: "Using only Claude chat for everything.",
      better:
        "Match the job: Projects for context, Code for repos, Artifacts for deliverables.",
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
      analogy: "A knowledgeable colleague you can message at any time.",
      example: {
        youType:
          "Explain what an API is as if I’m new to tech. Five sentences.",
        youGet:
          "A short, plain explanation — and you can keep asking follow-up questions.",
      },
      notFor:
        "Work you repeat every week (use Projects) or changes inside a real code folder (use Claude Code).",
      name: "Claude Chat (claude.ai)",
      category: "chat",
      plain:
        "The main chat app. Ask questions, share files, and get drafts or explanations.",
      useWhen: "You need thinking help, writing, analysis, or a first draft.",
      status: "ga",
      launchedAt: "2023-03-14",
      startUrl: "https://claude.ai",
      beginnerTip: "State the outcome and constraints in the first message.",
    },
    {
      id: "claude-projects",
      analogy:
        "A labelled folder on your desk: your files and your house rules are already inside every time you open it.",
      example: {
        youType:
          "Using the files in this project, draft this week’s status update in our usual format.",
        youGet:
          "A draft that follows your saved rules and uses your uploaded files, with no re-explaining.",
      },
      notFor: "A quick one-off question.",
      name: "Projects",
      category: "chat",
      plain:
        "A saved workspace with files and standing instructions Claude should always follow.",
      useWhen: "You return to the same product, course, or codebase often.",
      status: "beta",
      launchedAt: "2024-06-25",
      updatedAt: "2026-11-30",
      startUrl: "https://claude.ai",
      beginnerTip:
        "Write 5–10 standing rules once (tone, format, what never to invent).",
    },
    {
      id: "claude-artifacts",
      analogy:
        "A whiteboard next to the chat, where the finished thing stays put instead of scrolling away.",
      example: {
        youType: "Make a tip calculator I can click on. Put it in an artifact.",
        youGet:
          "A working mini-app beside the chat that you can use, change, and share.",
      },
      notFor: "Short answers you only need to read once.",
      name: "Artifacts",
      category: "create",
      plain:
        "A space beside the chat where Claude builds things you can keep: documents, small apps, and tools.",
      useWhen: "You want something reusable — not only a chat reply.",
      status: "ga",
      launchedAt: "2024-06-20",
      updatedAt: "2026-11-24",
      startUrl: "https://claude.ai",
      beginnerTip:
        "Say “put the result in an artifact” when you want an editable deliverable.",
    },
    {
      id: "claude-design",
      analogy:
        "A designer sitting beside you, sketching while you describe what you want.",
      example: {
        youType:
          "Design a simple home page for a neighbourhood bakery, in warm colours.",
        youGet:
          "A visual layout on a canvas that you can point at and ask to change.",
      },
      notFor: "Plain writing with no visuals (use Claude Docs or chat).",
      name: "Claude Design",
      category: "create",
      plain:
        "Make visual things with Claude — page layouts, mock-ups, graphics — on a canvas you can edit directly.",
      useWhen: "You need a visual layout, mock, or design pass with Claude.",
      status: "ga",
      notice:
        "The separate Claude Design website closes on Dec 14, 2026. Design now lives inside the normal Claude app. Move or download anything you made on the old site before then.",
      launchedAt: "2026-04-17",
      updatedAt: "2026-12-01",
      startUrl:
        "https://support.claude.com/en/articles/14604416-get-started-with-claude-design",
      beginnerTip:
        "Bring a reference or design system early so outputs stay consistent.",
    },
    {
      id: "claude-docs",
      analogy:
        "A shared document where Claude is your co-writer, not a chat window.",
      example: {
        youType:
          "Start a one-page project plan with a goal, a timeline, and risks.",
        youGet:
          "A real document you can keep editing, share, and come back to later.",
      },
      notFor: "A quick answer you won’t keep.",
      name: "Claude Docs",
      category: "create",
      plain:
        "Living documents you write with Claude and can keep updating with your team.",
      useWhen:
        "The artifact is a real doc that should evolve, not a one-off paste.",
      status: "ga",
      launchedAt: "2026-09-16",
      startUrl:
        "https://support.claude.com/en/articles/16923645-get-started-with-claude-docs",
      beginnerTip:
        "Start with outline → draft → tighten. Don’t ask for perfection in one shot.",
    },
    {
      id: "claude-slides",
      analogy: "A helper who turns your talking points into a slide deck.",
      example: {
        youType:
          "Make a 6-slide deck asking my manager for a new laptop budget.",
        youGet: "A deck with one clear point per slide, ready for you to edit.",
      },
      notFor: "Long written reports (use Claude Docs).",
      name: "Claude Slides",
      category: "create",
      plain: "Make and edit slide decks just by chatting with Claude.",
      useWhen: "You need a deck structure and slides, not a prose memo.",
      status: "ga",
      launchedAt: "2026-09-16",
      beginnerTip:
        "Give audience + decision you want from them before generating slides.",
    },
    {
      id: "claude-code",
      analogy:
        "A programmer who sits inside your project folder, reads the files, and makes changes once you approve.",
      example: {
        youType:
          "Read this project and tell me what it does. Don’t change anything yet.",
        youGet:
          "A plain summary of the project and one suggested next step, waiting for your OK.",
      },
      notFor:
        "Questions that have nothing to do with a code project (use chat).",
      name: "Claude Code",
      category: "coding",
      plain:
        "A coding helper that works inside a project folder on your computer: it reads the files, suggests a plan, and makes the edits.",
      useWhen: "The work is software in a real project folder.",
      status: "ga",
      launchedAt: "2025-02-24",
      updatedAt: "2026-09-23",
      startUrl: "https://code.claude.com",
      beginnerTip:
        "Ask for a plan and the first small slice before letting it edit many files.",
    },
    {
      id: "claude-cowork",
      analogy:
        "Handing a task to an assistant and checking back later, instead of standing over their shoulder.",
      example: {
        youType:
          "Go through the files in this folder and write a one-paragraph summary of each.",
        youGet:
          "The finished summaries when the work is done, with a note on what it did.",
      },
      notFor: "Quick questions that have an instant answer (use chat).",
      name: "Claude Cowork",
      category: "desktop",
      plain:
        "Hand Claude a longer task and let it keep working while you do something else, on desktop, web, or phone.",
      useWhen:
        "The job takes longer than one chat burst and should keep going.",
      status: "ga",
      launchedAt: "2026-01-12",
      updatedAt: "2026-09-16",
      startUrl:
        "https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork",
      beginnerTip:
        "Define done criteria up front so Cowork knows when to stop.",
    },
    {
      id: "claude-computer-use",
      analogy:
        "Lending someone your mouse and keyboard for one job, while you watch.",
      example: {
        youType:
          "Open the Notes app and make a note called “Shopping” with these five items.",
        youGet:
          "Claude clicks and types through the app itself, step by step, where you can see it.",
      },
      notFor:
        "Anything involving passwords, payments, or actions you can’t undo.",
      name: "Computer use",
      category: "desktop",
      plain:
        "Lets Claude see allowed parts of your screen and operate desktop apps to finish a task.",
      useWhen:
        "The job can only be done by clicking through an app’s buttons and menus.",
      status: "beta",
      launchedAt: "2026-03-23",
      updatedAt: "2026-11-20",
      startUrl:
        "https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork",
      beginnerTip:
        "Practice on a throwaway folder and one app. Watch the first runs closely.",
    },
    {
      id: "claude-chrome",
      analogy:
        "A helper riding along in your browser who can read the page you’re on.",
      example: {
        youType: "Summarise this article and list its three main claims.",
        youGet: "A summary of the page that is open, with no copy-pasting.",
      },
      notFor: "Sensitive sites such as banking or health accounts.",
      name: "Claude in Chrome",
      category: "desktop",
      plain:
        "Browser helper so Claude can work with what’s on web pages while you browse.",
      useWhen:
        "The task is on the web and you want help reading, filling, or verifying in-page.",
      status: "beta",
      launchedAt: "2025-08-26",
      updatedAt: "2025-12-18",
      startUrl: "https://claude.com/claude-in-chrome",
      beginnerTip:
        "Pair with Claude Code when you build locally and test in the browser.",
    },
    {
      id: "claude-meetings",
      analogy: "A note-taker who sits in the call so you can pay attention.",
      example: {
        youType: "Take notes and list the action items with owners at the end.",
        youGet: "Meeting notes and a follow-up list, ready when the call ends.",
      },
      notFor:
        "Private conversations where not everyone has agreed to an AI note-taker.",
      name: "Claude Meetings",
      category: "chat",
      plain:
        "Adds Claude into Google Meet to take notes, answer questions, and build artifacts live.",
      useWhen:
        "You want live meeting notes and follow-up artifacts without manual cleanup later.",
      status: "beta",
      launchedAt: "2026-11-12",
      startUrl:
        "https://support.claude.com/en/articles/18325154-use-claude-meetings",
      beginnerTip:
        "Tell Claude the meeting goal and what artifact you want at the end.",
    },
    {
      id: "claude-api",
      analogy:
        "The engine without the car: developers put Claude inside their own apps.",
      example: {
        youType: "A developer’s app sends: “Summarise this customer review.”",
        youGet:
          "Claude’s answer comes back to the app, which shows it to its own users.",
      },
      notFor: "Learning how Claude works — start in the chat app first.",
      name: "Claude API + tools",
      category: "api",
      plain:
        "The way developers put Claude inside their own apps and products.",
      useWhen:
        "You’re shipping a product feature, not just using the Claude app.",
      status: "ga",
      launchedAt: "2023-03-14",
      updatedAt: "2025-05-22",
      startUrl: "https://docs.anthropic.com",
      beginnerTip:
        "Start in the Claude app to learn prompting, then move proven workflows into the API.",
    },
  ],
  releases: [
    {
      date: "2026-12-01",
      title: "Claude Design moves inside Claude (old site closes Dec 14)",
      forYou:
        "You no longer need a separate website to design with Claude; it is part of the normal Claude app on every plan. If you made designs on the old Claude Design site, open each one you want to keep before Dec 14, 2026 and choose “Move to Claude” or download it. Chats and comments are not carried over.",
      tryIt:
        "In a normal Claude chat, ask: “Design a simple home page for a neighbourhood bakery, in warm colours.”",
      sourceUrl:
        "https://claude.com/changelog/claude-design-has-moved-into-claude",
      kind: "tool",
      summary:
        "Claude Design is now built into Claude on every plan, and the separate Claude Design website closes on Dec 14, 2026.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-design", "claude-artifacts"],
    },
    {
      date: "2026-12-02",
      title: "Claude Science is moving inside Claude",
      forYou:
        "Only matters if you already use the separate Claude Science app: it is becoming an add-on inside the normal Claude app, starting with Pro, Max and Ultra plans. The separate app keeps working until Dec 16, 2026. Your earlier work stays on your computer, and you choose what to copy over.",
      sourceUrl:
        "https://claude.com/changelog/claude-science-moving-into-claude",
      kind: "tool",
      summary:
        "Claude Science (a test version) is moving from its own app into Claude on the web and the Claude desktop app.",
      beginnerImpact: "low",
    },
    {
      date: "2026-11-24",
      title: "Sonnet 4.6 has left the model list",
      forYou:
        "If you never chose a model yourself, ignore this. If you had picked “Sonnet 4.6” for some chats, nothing was deleted: since Dec 8, 2026 they move to the newer Sonnet 5.5 as you keep using them. A few chats and repeating tasks do not switch by themselves, so pick Sonnet 5.5 in those.",
      tryIt:
        "Open a chat or repeating task you still use and look at the model name. If it says Sonnet 4.6, choose Sonnet 5.5 instead.",
      sourceUrl:
        "https://claude.com/changelog/claude-sonnet-4-6-leaves-the-model-selector",
      kind: "model",
      summary:
        "An older model, Claude Sonnet 4.6, was removed from the list of models you can pick on Free, Pro, Max and Ultra plans on Dec 8, 2026.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat", "claude-cowork"],
    },
    {
      date: "2026-11-20",
      title: "One Plugins page for everything you add to Claude",
      forYou:
        "Everything you can add to Claude (saved instructions, links to your other apps, and other add-ons) now lives on one page called Plugins. In the side menu, “Customize” is now “Plugins”. Anything you had already added is still there.",
      tryIt:
        "In Claude, open the side menu and click Plugins (it used to say Customize) to see what you already have.",
      sourceUrl: "https://claude.com/changelog/plugins-page",
      kind: "feature",
      summary:
        "The separate Skills, Connectors and Plugins tabs were merged into one Plugins page on Free, Pro, Max and Ultra plans.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-11-24",
      title: "Quiz, translation and link cards on your phone",
      forYou:
        "In the Claude phone app, some answers now appear as neat cards instead of plain text: a quiz you can tap through, a translation, or a link. Tapping a link card asks you first before it leaves the app. Update the app to get it; it is arriving gradually.",
      sourceUrl:
        "https://claude.com/changelog/cards-come-to-iphone-and-android",
      kind: "feature",
      summary:
        "The Claude apps for iPhone and Android can now answer with quiz, translation and link cards, as the website already could.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-12-08",
      title: "Bookkeeping with QuickBooks inside Claude (US)",
      forYou:
        "If you run a small business in the US and keep your books in QuickBooks, you can ask Claude things like “Which customers owe me money?” and have it sort your transactions. Nothing changes in your books until you approve it.",
      sourceUrl:
        "https://claude.com/resources/articles/intuit-quickbooks-in-claude",
      kind: "feature",
      summary:
        "A QuickBooks add-on lets Claude tidy up your business books and answer money questions, with your approval before anything is saved.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-12-08",
      title: "Claude Tag in Slack is out of testing (Team and Enterprise)",
      forYou:
        "Only matters if your workplace uses Slack and has Claude on a Team or Enterprise plan. Once your company’s Claude owner sets it up, you can type @Claude in a channel and hand it a job; it posts a checklist and shares the result in the same thread.",
      sourceUrl:
        "https://claude.com/changelog/claude-tag-in-slack-is-generally-available",
      kind: "feature",
      summary:
        "Mentioning Claude in a workplace Slack channel to hand it work is now a regular feature on Team and Enterprise plans.",
      beginnerImpact: "low",
    },
    {
      date: "2026-11-24",
      title: "Monthly recap for everyone on personal plans",
      forYou:
        "Once a month, Claude can show you a look-back at what you used it for, and roughly how much time you spent. You can delete these summaries whenever you like.",
      tryIt: "Open Settings in Claude and look for the Reflect page.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "The monthly recap is no longer a test feature and is available on Free, Pro, Max and Ultra plans.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-11-20",
      title: "A new look for Claude on your phone",
      forYou:
        "If Claude on your iPhone looks different, nothing is wrong. Your chats, projects and plan are unchanged, and there is nothing to switch on.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "The Claude phone app is being redesigned, arriving gradually and starting on iPhone (needs iOS 26 or later).",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-11-24",
      title: "Install an artifact as an app (beta)",
      forYou:
        "A small tool Claude built for you, like a budget tracker, can now sit on your computer like any other app instead of living inside a chat.",
      tryIt:
        "In the Claude app for Mac or Windows, open an artifact’s Share menu and choose “Install as app”.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "An artifact you made can be installed and opened like a normal app on your computer.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-artifacts"],
    },
    {
      date: "2026-11-24",
      title: "Send files to connected apps (beta)",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary: "Claude can send and save files to the apps you have connected.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-11-09",
      title: "Claude Fable 5.2 and Mythos 5.2",
      forYou:
        "The “brain” behind Claude got an upgrade: better answers, faster. You don’t need to do anything — just keep using Claude.",
      sourceUrl: "https://www.anthropic.com/news/claude-fable-and-mythos-5-2",
      kind: "model",
      summary:
        "Faster, lower-cost top models. Fable is for everyone; Mythos is limited to approved organisations.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-11-05",
      title: "Personal Finance (beta, US)",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Link bank and card accounts so Claude can show balances and spending.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-10-21",
      title: "Claude Duet research preview",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "A new app where Claude works more proactively on your behalf, for Pro and Max plans.",
      beginnerImpact: "medium",
    },
    {
      date: "2026-10-07",
      title: "Claude Haiku 5.5",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "The small, fast, low-cost model in the 5.5 family.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-api"],
    },
    {
      date: "2026-09-28",
      title: "Claude Sonnet 5.5",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "A faster, cheaper companion to Opus 5.5.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-09-23",
      title: "Claude Code cloud sessions generally available",
      sourceUrl: "https://claude.com/blog/claude-code-on-the-web",
      kind: "tool",
      summary:
        "Coding tasks can run in the cloud from your browser, not only on your own computer.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-code"],
    },
    {
      date: "2026-09-22",
      title: "Claude Opus 5.5",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "The first model in the 5.5 family.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-09-01",
      title: "Claude Fable 5.1 and Mythos 5.1",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "Updated versions of the Fable 5 family.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-08-25",
      title: "Memory works in Cowork",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "What Claude remembers about you now carries across chat and Cowork, and you can edit it by topic.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-cowork", "claude-chat"],
    },
    {
      date: "2026-07-24",
      title: "Claude Opus 5",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "Close to Fable 5 in ability at about half the price.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-07-07",
      title: "Cowork on web and mobile",
      forYou:
        "You can hand Claude a long job and check on it from your phone or browser, not only from a desktop computer.",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "Cowork is no longer desktop-only: start a long task and check on it from your browser or phone.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-cowork"],
    },
    {
      date: "2026-06-30",
      title: "Claude Sonnet 5",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary:
        "A Sonnet model that is better at working through multi-step tasks by itself.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-06-23",
      title: "Claude Tag for Slack",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "Mention Claude in a Slack message to hand it a task (Team and Enterprise).",
      beginnerImpact: "medium",
    },
    {
      date: "2026-06-12",
      title: "Edit drafts in place",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Highlight part of an artifact and ask for a change to just that part.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-artifacts"],
    },
    {
      date: "2026-06-09",
      title: "Claude Fable 5 and Mythos 5",
      forYou:
        "A new, stronger “brain” for Claude became available to everyone. Harder questions get better answers.",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary:
        "A new, more capable class of model above Opus, made available for general use.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-chat", "claude-api"],
    },
    {
      date: "2026-05-28",
      title: "Claude Opus 4.8",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "Better coding and reasoning than Opus 4.7.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-api"],
    },
    {
      date: "2026-04-16",
      title: "Claude Opus 4.7",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary:
        "Improvements in software engineering and in understanding images.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-api"],
    },
    {
      date: "2026-03-12",
      title: "Charts and diagrams inside replies",
      forYou:
        "Ask a question about numbers and Claude can answer with a picture, like a chart or diagram, not just text.",
      tryIt:
        "Ask: Show me a chart of how saving $100 a month grows over 10 years.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Claude can draw charts, diagrams, and other visuals directly in its answers.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-03-02",
      title: "Memory for free users",
      forYou:
        "Claude can remember things you’ve told it, like your job or your preferences, so you don’t repeat yourself in every new chat. Now free for everyone.",
      tryIt:
        "Tell Claude one thing to remember about you, then ask about it in a new chat.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Claude can remember things about you across chats on every plan, including free.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-02-25",
      title: "Scheduled tasks in Cowork",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Ask Cowork to repeat a task on a schedule, or run it on demand.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-cowork"],
    },
    {
      date: "2026-02-17",
      title: "Claude Sonnet 4.6",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "A coding and computer-use upgrade.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-api"],
    },
    {
      date: "2026-02-05",
      title: "Claude Opus 4.6 and Claude for PowerPoint",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary:
        "An upgraded top model, plus an add-in that brings Claude into PowerPoint.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-api"],
    },
    {
      date: "2026-01-12",
      title: "Cowork research preview",
      forYou:
        "The first version of Cowork: instead of answering one message at a time, Claude could keep working on a longer task without you.",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "The first release of Cowork, for Max plans on macOS. It reached Pro on Jan 16.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-cowork"],
    },
    {
      date: "2025-11-24",
      title: "Claude Opus 4.5 and Claude for Excel (beta)",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary: "A new top model, plus an add-in that brings Claude into Excel.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-api"],
    },
    {
      date: "2025-10-23",
      title: "Memory for Pro and Max",
      forYou:
        "Paying users got memory first: Claude stopped forgetting who you are between chats.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Claude can remember your preferences and past work across chats on individual paid plans.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2025-10-20",
      title: "Claude Code on the web (research preview)",
      sourceUrl: "https://claude.com/blog/claude-code-on-the-web",
      kind: "tool",
      summary:
        "Hand Claude coding tasks from a browser, without setting anything up on your computer.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-code"],
    },
    {
      date: "2025-09-29",
      title: "Claude Sonnet 4.5",
      sourceUrl: RELEASE_NOTES,
      kind: "model",
      summary:
        "The strongest model for coding and multi-step tasks at the time.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-code", "claude-api"],
    },
    {
      date: "2025-09-09",
      title: "Create and edit files in chat",
      forYou:
        "Claude can hand you a real file — a spreadsheet, a slide deck, a PDF — that you download and open, not just text to copy.",
      tryIt: "Ask: Make me a spreadsheet to track my monthly bills.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Claude can make real spreadsheets, slide decks, documents, and PDFs in a conversation.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2025-08-26",
      title: "Claude in Chrome pilot",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "A browser extension that lets Claude read and act on web pages, first offered to a small test group.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chrome"],
    },
    {
      date: "2025-07-14",
      title: "Connectors directory",
      sourceUrl: "https://claude.com/blog/connectors-directory",
      kind: "feature",
      summary:
        "A one-click list of other apps and services you can connect to Claude.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-12-01",
      title: "Claude for Apple Watch",
      forYou:
        "If you have an Apple Watch, you can now talk to Claude from your wrist. It works on every plan, including the free one.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary: "Quick Claude access from Apple Watch for short asks on the go.",
      beginnerImpact: "low",
      relatedToolIds: ["claude-chat"],
    },
    {
      date: "2026-11-30",
      title: "Projects beta for Team and Enterprise",
      forYou:
        "If your workplace uses Claude, shared projects are getting an upgrade. If you use Claude on your own, nothing changes for you yet.",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary: "A new Projects experience for organisations, in beta.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-projects"],
    },
    {
      date: "2026-11-20",
      title: "Computer use beta for Team/Enterprise",
      forYou:
        "At work, Claude can now do the clicking and typing in the apps your company allows, while you watch.",
      tryIt: "Start with one small task you can undo, like renaming a file.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Computer use expands so Claude can work in allowed desktop apps for org plans.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-computer-use", "claude-cowork"],
    },
    {
      date: "2026-11-12",
      title: "Claude Meetings beta",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "Claude joins Google Meet to note-take and build docs/slides during the call.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-meetings"],
    },
    {
      date: "2026-09-16",
      title: "Design, Docs, Slides in any conversation + Cowork everywhere",
      forYou:
        "You no longer need to open a special place to make a document, a slide deck, or a design. Just ask in a normal chat.",
      tryIt: "In any chat, type: Make a 5-slide deck about my weekend plans.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Create designs/docs/decks inside normal chats; Cowork becomes part of everyday conversations.",
      beginnerImpact: "high",
      relatedToolIds: [
        "claude-design",
        "claude-docs",
        "claude-slides",
        "claude-cowork",
      ],
    },
    {
      date: "2026-04-17",
      title: "Claude Design launches",
      sourceUrl: "https://www.anthropic.com/news/claude-design-anthropic-labs",
      kind: "tool",
      summary:
        "Anthropic Labs launches Claude Design for collaborative visual work.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-design"],
    },
    {
      date: "2026-04-09",
      title: "Claude Cowork generally available",
      forYou:
        "Cowork, where you hand Claude a longer job and come back later, is out of testing and ready for everyday use on Mac and Windows.",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary: "Cowork GA on Claude Desktop for macOS and Windows.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-cowork"],
    },
    {
      date: "2026-03-23",
      title: "Computer use research preview",
      forYou:
        "For the first time, Claude could use a computer the way you do — clicking, typing, opening apps — instead of only chatting.",
      sourceUrl: RELEASE_NOTES,
      kind: "feature",
      summary:
        "Pro/Max users can let Claude click and navigate on-screen tasks in Cowork/Code.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-computer-use", "claude-code"],
    },
    {
      date: "2025-12-18",
      title: "Claude in Chrome beta for paid plans",
      sourceUrl: RELEASE_NOTES,
      kind: "tool",
      summary:
        "Browser extension workflow for paid subscribers, including Code + Chrome loops.",
      beginnerImpact: "medium",
      relatedToolIds: ["claude-chrome", "claude-code"],
    },
    {
      date: "2025-05-22",
      title: "Claude 4 + Claude Code GA",
      forYou:
        "A big “brain” upgrade, and Claude Code, the helper for people who write software, became ready for everyone.",
      sourceUrl: "https://www.anthropic.com/news/claude-4",
      kind: "model",
      summary:
        "Opus 4 / Sonnet 4 arrive; Claude Code becomes generally available with IDE and GitHub workflows.",
      beginnerImpact: "high",
      relatedToolIds: ["claude-code", "claude-api"],
    },
    {
      date: "2024-06-25",
      title: "Projects launch",
      forYou:
        "You can keep the files and instructions for one topic in one place, so Claude already knows the background every time.",
      tryIt:
        "Create a project for something you work on often and add two files.",
      sourceUrl: "https://www.anthropic.com/news/projects",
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
        {
          title: "Open Claude Chat",
          detail: "Go to claude.ai and start a new chat.",
        },
        {
          title: "Paste your notes",
          detail: "Typos and incomplete sentences are fine.",
        },
        {
          title: "Use the starter prompt",
          detail: "Paste the prompt below after your notes.",
        },
        {
          title: "Tighten the list",
          detail:
            "Reply: “Mark anything unclear as a question, not an action.”",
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
      stretch:
        "Move this into a Project with standing instructions for your meeting format.",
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
        {
          title: "Pick a small piece of code",
          detail: "One function or file — not an entire app.",
        },
        {
          title: "Ask for a structured review",
          detail: "Use the starter prompt.",
        },
        {
          title: "Sort the findings",
          detail:
            "“Rank by severity. Only keep issues I should fix this week.”",
        },
        {
          title: "Apply one fix",
          detail: "Change the top issue yourself or ask for a patch.",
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
        "You got a ranked list, not a wall of text.",
        "You understand at least one real risk.",
        "You applied or scheduled one concrete fix.",
      ],
      stretch:
        "Re-run the same review inside Claude Code against the real file in your repo.",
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
          detail:
            "One sentence: “When this works, I can ___ in under a minute.”",
        },
        {
          title: "Ask for a plan first",
          detail: "Steps and inputs/outputs before full code.",
        },
        { title: "Build slice 1", detail: "Happy path with sample data only." },
        {
          title: "Add one guardrail",
          detail: "Handle empty input or a missing file.",
        },
        {
          title: "Write a usage note",
          detail: "5-line README for future-you.",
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
        "The script runs on sample input.",
        "You can explain what each part does.",
        "You saved a short usage note.",
      ],
      stretch:
        "If you use Claude Code, have it open the folder and apply the script there.",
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
        {
          title: "Open the project folder in your terminal",
          detail: "cd into a repo you can afford to experiment on.",
        },
        { title: "Start Claude Code", detail: "Launch it in that folder." },
        {
          title: "Ask for a map first",
          detail:
            "Have it summarize the project structure and risky areas — no edits yet.",
        },
        {
          title: "Approve one tiny change",
          detail: "Example: improve an error message or add a README section.",
        },
        {
          title: "Review the diff yourself",
          detail: "Only keep what you understand.",
        },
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
