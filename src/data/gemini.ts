import type { ToolPlaybook } from "./types";

// Google’s official Gemini app release notes: the first place to check a date.
const APP_NOTES = "https://gemini.google/release-notes/";
const API_NOTES = "https://aistudio.google.com/docs/changelog";

export const geminiPlaybook: ToolPlaybook = {
  slug: "gemini",
  name: "Gemini",
  vendor: "Google",
  tagline:
    "Not just a model — the Gemini app, Canvas, Deep Research, Skills, Gemini inside Google’s apps, and Google Antigravity for building software.",
  updatedAt: "2026-12-09",
  whatItIs:
    "Gemini is Google’s AI family. Most people meet it as the Gemini app (chat + files). Around that sits a toolkit: Canvas for drafts and small apps, Deep Research for long investigations, Skills for instructions you reuse, Gemini built into Gmail and Docs, and Google Antigravity for building software with AI workers. Some older tools (Gems, Gemini CLI, Gemini Code Assist) are being retired — they are marked below.",
  whoFor:
    "Anyone who lives in Gmail, Docs, and Sheets, researches messy topics, or wants to build software with Google’s tools — without memorising every product name.",
  startUrl: "https://gemini.google.com",
  features: [
    {
      name: "Chat vs Canvas vs Research",
      plain:
        "Chat answers. Canvas builds drafts/prototypes. Deep Research investigates at length.",
      useWhen:
        "You keep using chat for jobs that need a workspace or a report.",
    },
    {
      name: "For coding, start with Antigravity",
      plain:
        "Google is moving its coding tools into Antigravity. Gemini CLI and Code Assist are being retired.",
      useWhen: "You’re unsure which Google coding tool to learn first.",
    },
    {
      name: "Bring your own files",
      plain: "Uploads and Drive/Gmail-connected workflows beat vague prompts.",
      useWhen: "The answer depends on your notes, PDFs, or screenshots.",
    },
  ],
  newlyUseful: [
    "Skills (Sep 30, 2026) are replacing Gems: save instructions once and reuse them. Existing Gems move over automatically.",
    "Learn Antigravity, not Gemini CLI or Code Assist — Google began retiring both for personal plans on Jun 18, 2026.",
    "Gemini’s picture tools were rebuilt on Dec 8, 2026 (Nano Banana 3): start from a template and change one thing in a picture at a time.",
    "Gemini 4 is the current generation of Google’s AI (it began with Argon on Oct 13, 2026, and more versions have followed). The tool you open still matters more than the model.",
  ],
  mistakes: [
    {
      wrong: "Treating Gemini app chat as the only Google AI tool.",
      better: "Match the job: Canvas, Deep Research, Skills, or Antigravity.",
    },
    {
      wrong: "Starting Antigravity with a huge vague “build my startup.”",
      better:
        "Give one vertical slice, success checks, and a folder you’re okay changing.",
    },
    {
      wrong: "Trusting research numbers without source quotes.",
      better: "Ask for cited lines and verify the important ones yourself.",
    },
  ],
  ecosystem: [
    {
      id: "gemini-app",
      analogy:
        "Google’s all-purpose assistant: you can message it, talk to it, or show it a photo.",
      example: {
        youType: "Here’s a photo of my fridge. What can I cook in 20 minutes?",
        youGet: "A few meal ideas based on what’s in the picture.",
      },
      notFor: "Long reports that need many sources (use Deep Research).",
      name: "Gemini app",
      category: "chat",
      plain:
        "Google’s main AI chat app: ask questions, get drafts, and share files, photos, or your voice.",
      useWhen: "You need a fast thinking partner in the browser or mobile app.",
      status: "ga",
      launchedAt: "2024-02-08",
      updatedAt: "2026-12-08",
      startUrl: "https://gemini.google.com",
      beginnerTip: "Say who the answer is for and what “done” looks like.",
    },
    {
      id: "gemini-canvas",
      analogy:
        "A document or mini-app open beside the chat that you and Gemini both edit.",
      example: {
        youType:
          "Write a one-page welcome guide for new team members. Use Canvas.",
        youGet:
          "An editable draft next to the chat; highlight any part and ask for a change.",
      },
      notFor: "Short questions you only need answered once.",
      name: "Canvas",
      category: "create",
      plain:
        "An interactive space inside Gemini to create and refine docs, code, quizzes, and prototypes.",
      useWhen: "You want a living draft or preview, not only chat text.",
      status: "ga",
      launchedAt: "2025-03-18",
      updatedAt: "2025-05-20",
      startUrl: "https://gemini.google.com",
      beginnerTip:
        "Select Canvas in the prompt bar, then iterate section by section.",
    },
    {
      id: "gemini-deep-research",
      analogy:
        "A research assistant who spends several minutes reading many websites, then hands you a report.",
      example: {
        youType:
          "Compare the three most popular budgeting apps for a beginner. Cite your sources.",
        youGet: "A structured report with links, after a few minutes of work.",
      },
      notFor: "Simple facts you could find with one search.",
      name: "Deep Research",
      category: "research",
      plain:
        "Long-form research that gathers sources and returns a structured report you can refine.",
      useWhen:
        "The question needs many sources and a brief you can trust enough to verify.",
      status: "ga",
      launchedAt: "2024-12-11",
      updatedAt: "2025-05-20",
      startUrl: "https://gemini.google/overview/deep-research/",
      beginnerTip:
        "Ask for decisions, risks, and unknowns as separate sections.",
    },
    {
      id: "gemini-skills",
      analogy:
        "A saved recipe: write the steps once, then call it up by name whenever you need it.",
      example: {
        youType: "/weekly-update (a skill you saved for writing status emails)",
        youGet:
          "The status email in your usual format, without retyping the instructions.",
      },
      notFor: "One-off tasks you won’t repeat.",
      name: "Skills",
      category: "chat",
      plain:
        "Saved instructions you can reuse in Gemini by typing “/” and the skill’s name. They are replacing Gems.",
      useWhen: "You give Gemini the same instructions again and again.",
      status: "ga",
      launchedAt: "2026-09-30",
      updatedAt: "2026-11-09",
      startUrl:
        "https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/",
      beginnerTip:
        "Turn the prompt you retype most often into your first skill.",
    },
    {
      id: "gemini-gems",
      analogy:
        "A saved version of Gemini with a job description, so you never re-explain yourself.",
      example: {
        youType: "(To a Gem you set up as an email editor) Tidy this up.",
        youGet: "An edit in the style you defined once, every time you use it.",
      },
      notFor: "One-off tasks.",
      name: "Gems",
      category: "chat",
      plain:
        "Custom Gemini assistants with saved instructions for repeat jobs.",
      useWhen:
        "You do the same workflow often (support tone, lesson planner, code reviewer).",
      status: "legacy",
      notice:
        "Skills (launched Sep 30, 2026) are replacing Gems. Personal Gems are being removed from November 2026 and work-account Gems in 2027; they move to Skills automatically. Learn Skills instead.",
      launchedAt: "2024-08-28",
      updatedAt: "2026-11-17",
      startUrl: "https://gemini.google/overview/gems/",
      beginnerTip:
        "Write the instructions like a job description with examples — the same habit works for Skills.",
    },
    {
      id: "gemini-code-assist",
      analogy:
        "Spell-check and autocomplete, but for code, inside the program where developers write it.",
      example: {
        youType: "Explain what this function does.",
        youGet: "An explanation and suggested edits, right next to the code.",
      },
      notFor:
        "People who don’t write code, or building a whole app in one go (use Antigravity).",
      name: "Gemini Code Assist",
      category: "coding",
      plain:
        "Coding help in your editor and GitHub — completions, edits, and review-style assistance.",
      useWhen:
        "You’re coding day-to-day and want inline help without a full agent platform.",
      status: "legacy",
      notice:
        "It stopped working for personal plans on Jun 18, 2026, and new business subscriptions stopped being sold on Oct 9, 2026. Google points people to Antigravity instead.",
      launchedAt: "2024-04-09",
      updatedAt: "2026-10-09",
      startUrl:
        "https://developers.google.com/gemini-code-assist/docs/overview",
      beginnerTip:
        "Start with explain + suggest patch on one file before broad refactors.",
    },
    {
      id: "gemini-cli",
      analogy:
        "Gemini inside the terminal — the text-only window where developers type commands.",
      example: {
        youType: "Look at this folder and explain what the project does.",
        youGet:
          "A summary typed back in the terminal; it can also edit files when you allow it.",
      },
      notFor: "Anyone who doesn’t already use a terminal.",
      name: "Gemini CLI",
      category: "coding",
      plain:
        "Gemini as a coding helper inside the terminal, the text window where developers type commands.",
      useWhen:
        "You already work in a terminal and want quick coding help there.",
      status: "legacy",
      notice:
        "Since Jun 18, 2026 it no longer works on Free, Pro, and Ultra plans. Google moved those users to Antigravity CLI, so start there instead.",
      launchedAt: "2025-06-25",
      updatedAt: "2026-06-18",
      startUrl: "https://github.com/google-gemini/gemini-cli",
      beginnerTip: "New to this? Skip it and start with Antigravity CLI.",
    },
    {
      id: "antigravity",
      analogy:
        "A code editor that comes with AI workers you manage: you describe the feature, they plan it, build it, and test it.",
      example: {
        youType: "Add a dark-mode switch to this page and show me it working.",
        youGet:
          "A plan, the code changes, and a walkthrough of the result for you to review.",
      },
      notFor:
        "Your first day of learning to code, or a vague goal like “build my startup”.",
      name: "Google Antigravity",
      category: "coding",
      plain:
        "Google’s app for building software with AI workers: a code editor plus a manager view where agents plan, build, and check the work.",
      useWhen:
        "You want AI to plan a feature, write the code, run it, and show you it works.",
      status: "preview",
      launchedAt: "2025-11-18",
      updatedAt: "2026-05-19",
      startUrl: "https://antigravity.google",
      beginnerTip:
        "Ask for one small feature and read its plan and walkthrough before trusting bigger changes.",
    },
    {
      id: "antigravity-2",
      analogy:
        "A control room for AI workers: start several jobs, walk away, and check the results later.",
      example: {
        youType:
          "Every morning, check this project for failing tests and write me a summary.",
        youGet:
          "A scheduled job that runs without you watching and leaves a report.",
      },
      notFor: "A single quick edit (the editor or the CLI is faster).",
      name: "Antigravity 2.0",
      category: "coding",
      plain:
        "A desktop app for running AI workers without a code editor: start tasks, schedule them, and review results later.",
      useWhen:
        "You want to manage several AI tasks at once without sitting in a code editor.",
      status: "preview",
      launchedAt: "2026-05-19",
      startUrl: "https://antigravity.google",
      beginnerTip:
        "Start with one scheduled or async task you can inspect afterward.",
    },
    {
      id: "antigravity-cli",
      analogy: "The same Antigravity workers, driven from the terminal.",
      example: {
        youType: "Fix the failing test in this folder and explain the fix.",
        youGet: "The agent works in the terminal and reports what it changed.",
      },
      notFor:
        "People who prefer buttons and windows (use the Antigravity app).",
      name: "Antigravity CLI",
      category: "coding",
      plain:
        "The same Antigravity AI workers, started and steered from the terminal.",
      useWhen:
        "You like working in the terminal and want Antigravity’s AI workers there.",
      status: "preview",
      launchedAt: "2026-05-19",
      startUrl: "https://antigravity.google/docs/cli/overview",
      beginnerTip:
        "Use the same settings as the Antigravity app so what the AI is allowed to do stays consistent.",
    },
    {
      id: "antigravity-sdk",
      analogy: "A box of parts developers use to build their own AI worker.",
      example: {
        youType:
          "A developer writes a few lines of Python describing what their agent is allowed to do.",
        youGet: "A custom agent running inside the developer’s own product.",
      },
      notFor: "Using AI day to day — this is for building products.",
      name: "Antigravity SDK",
      category: "api",
      plain:
        "A toolkit developers use, in the Python language, to build their own AI workers on Google’s system.",
      useWhen: "You’re a developer building your own AI-powered product.",
      status: "preview",
      launchedAt: "2026-05-19",
      startUrl: "https://antigravity.google/docs",
      beginnerTip:
        "Limit what the AI is allowed to run until you trust the result.",
    },
    {
      id: "gemini-workspace",
      analogy:
        "Gemini as a button inside the Gmail, Docs, and Sheets you already use.",
      example: {
        youType:
          "(In Gmail) Draft a polite reply saying I can meet on Thursday afternoon.",
        youGet: "A draft reply inside the email, ready to edit and send.",
      },
      notFor: "Work that lives outside Google’s apps.",
      name: "Gemini in Google Workspace",
      category: "chat",
      plain:
        "Gemini built into Gmail, Docs, Sheets, and other Google apps. What you get depends on your plan.",
      useWhen: "Your drafts and inbox already live in Google Workspace.",
      status: "ga",
      launchedAt: "2024-02-21",
      updatedAt: "2026-11-09",
      startUrl: "https://workspace.google.com/solutions/ai/",
      beginnerTip:
        "Let it rewrite and organise, then edit the key request yourself.",
    },
    {
      id: "gemini-api",
      analogy:
        "The engine without the car: developers put Gemini inside their own apps. AI Studio is the test bench.",
      example: {
        youType: "(In AI Studio) Describe this image in one sentence.",
        youGet: "The answer, plus the code to do the same thing from an app.",
      },
      notFor: "Everyday use — the Gemini app is easier.",
      name: "Gemini API / AI Studio",
      category: "api",
      plain:
        "The way developers put Gemini inside their own apps. AI Studio is where they try ideas first.",
      useWhen:
        "You’re shipping an app feature, not only using consumer Gemini tools.",
      status: "ga",
      launchedAt: "2023-12-13",
      startUrl: "https://aistudio.google.com",
      beginnerTip:
        "Prototype prompts in the Gemini app/AI Studio before wiring production calls.",
    },
  ],
  releases: [
    {
      date: "2026-12-01",
      title: "Ask Family Link: set your child’s phone rules by asking (US)",
      forYou:
        "If you are a parent in the US and use Google’s Family Link app, you can now just ask it things in plain words, like locking your child’s phone for dinner or giving 30 extra minutes of screen time. It lives in the Family Link app, not the Gemini app.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/technology/families/ask-family-link-parental-controls/",
      kind: "feature",
      summary:
        "Google’s parental controls app, Family Link, has a new built-in helper run by Gemini, starting in the US in English.",
      beginnerImpact: "low",
    },
    {
      date: "2026-12-03",
      title: "Pillowfort: make a small game by describing it",
      forYou:
        "You can make a simple game by describing your idea or uploading a sketch, then play it in your web browser and share it. It is open to adults in the US, India, Japan, Mexico, Nigeria, Pakistan and the Philippines, with a waiting list everywhere else. It is a separate Google website, not part of the Gemini app.",
      tryIt:
        "Go to labs.google/pillowfort, play one of the example games, then press remix to get your own copy you can change.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/",
      kind: "tool",
      summary:
        "Google released Pillowfort, an experimental website for making, changing and sharing simple 2D and 3D games without writing code.",
      beginnerImpact: "medium",
    },
    {
      date: "2026-12-03",
      title: "Antigravity now works inside Eclipse",
      forYou:
        "Only matters if you write code, and only if you use the Eclipse editor: you can now add Antigravity to it.",
      sourceUrl:
        "https://developers.googleblog.com/bringing-google-antigravity-to-your-eclipse-ide/",
      kind: "feature",
      summary:
        "Google’s coding helper, Antigravity, can now be added to the Eclipse code editor.",
      beginnerImpact: "low",
      relatedToolIds: ["antigravity"],
    },
    {
      date: "2026-12-07",
      title: "Pomelli makes short promo videos from your photos",
      forYou:
        "If you have a shop or a side business, you can hand Pomelli a few photos or phone clips and get back a short video with music and text, ready to post. It is a free Google experiment, so results will vary.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli-features-update/",
      kind: "feature",
      summary:
        "Google’s free experimental marketing tool, Pomelli, can now turn photos and clips into short videos for social media.",
      beginnerImpact: "low",
    },
    {
      date: "2026-12-08",
      title: "Nano Banana 3: easier picture making and editing",
      forYou:
        "Making an invite, a flyer or a sticker in Gemini got easier: start from a template, get several versions to compare, and change one thing in a picture without the rest changing. It is for everyone 18 and over, and may take a little while to appear for you.",
      tryIt:
        "Ask Gemini: “Make a sticker of a smiling cactus with a transparent background.” Then ask it to change just the colour of the pot.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/",
      kind: "feature",
      summary:
        "A new picture-maker in Gemini, with templates, your own saved styles, see-through backgrounds and an editor that changes one object at a time.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-12-02",
      title: "Faster voice conversations and new voices",
      forYou:
        "When you talk to Gemini out loud, it now answers with much less of a pause. There are also new voices with local accents to choose from.",
      tryIt:
        "Start a voice conversation in the Gemini app and notice how quickly it answers.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
      kind: "feature",
      summary:
        "Voice conversations in the Gemini app run on a newer, quicker system, with new voices in accents from the US, UK, India, Indonesia, South Korea and Brazil.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-12-01",
      title: "Gemini 4 Argon is being retired for developers",
      forYou:
        "Only matters if you write code: from Dec 15, 2026 you can no longer pick Gemini 4 Argon in AI Studio. Anything still asking for it gets Gemini 4 Carbon instead.",
      sourceUrl: API_NOTES,
      kind: "model",
      summary:
        "Google is switching off Gemini 4 Argon for developers on Dec 15, 2026 and replacing it with Gemini 4 Carbon.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-api"],
    },
    {
      date: "2026-11-20",
      title: "Grocery shopping through Gemini (US)",
      forYou:
        "If you live in the US, Gemini can help you put together a grocery order and pay for it at Albertsons, Safeway, Shaw’s or Target. It is arriving gradually, so you may not see it yet.",
      sourceUrl:
        "https://blog.google/products-and-platforms/products/search/connected-apps-holiday-errands/",
      kind: "feature",
      summary:
        "In the US, Gemini can connect to grocery stores to build an order and check out.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-11-18",
      title: "Gemini app on basic Android phones",
      forYou:
        "If you have a lower-cost Android phone that could not run Gemini before, you may now be able to install the full app, including talking to it out loud.",
      tryIt:
        "Search for “Gemini” in the Google Play store on your phone and see if you can install it.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/products/gemini-app/gemini-lower-memory-devices/",
      kind: "feature",
      summary:
        "The Gemini app now runs on eligible lower-memory Android (Go edition) phones.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-11-18",
      title: "Project Genie: describe a world and step inside it",
      forYou:
        "You describe a place and Google builds a small world you can move around in, now with sound. For now it is only for the Google AI Ultra plan; Pro members can join a waiting list.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/",
      kind: "tool",
      summary:
        "A new version of Google’s experiment for creating explorable worlds from a description, for Ultra subscribers.",
      beginnerImpact: "low",
    },
    {
      date: "2026-11-23",
      title: "More add-ons for Antigravity",
      forYou:
        "Only matters if you write code: Antigravity’s add-on shop has many more add-ons, including one for Gmail, and add-ons can now show their own buttons and screens.",
      sourceUrl: "https://antigravity.google/blog/plugin-ecosystem-momentum",
      kind: "feature",
      summary:
        "Antigravity’s add-on marketplace gained many new add-ons from Google and other companies.",
      beginnerImpact: "low",
      relatedToolIds: ["antigravity", "antigravity-cli"],
    },
    {
      date: "2026-11-19",
      title: "Computer use in Gemini for Mac",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "Gemini can click, type, and fill in forms across apps on your Mac.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-11-18",
      title: "Gemini 4 Neon",
      sourceUrl: API_NOTES,
      kind: "model",
      summary: "A mid-range Gemini 4 model for developers and Antigravity.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-api"],
    },
    {
      date: "2026-11-17",
      title: "Tasks in Gemini is free",
      forYou:
        "Gemini can do small errands for you, not just answer questions — and you no longer need a paid plan for it.",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "Gemini can run errands for you, such as making calls and forwarding email, now without a paid plan.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-11-17",
      title: "Gems move into Settings",
      forYou:
        "If you made Gems (saved custom assistants), they are being replaced by Skills. Yours move over automatically, so you don’t lose them.",
      sourceUrl:
        "https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills",
      kind: "feature",
      summary:
        "Gems step back as Skills take over; personal Gems are being phased out.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-gems", "gemini-skills"],
    },
    {
      date: "2026-11-12",
      title: "Gemini 4 Hydrogen",
      sourceUrl: API_NOTES,
      kind: "model",
      summary: "A fast Gemini 4 model, now the default in Antigravity.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-api", "antigravity"],
    },
    {
      date: "2026-11-10",
      title: "Gemini 4 Carbon",
      sourceUrl: API_NOTES,
      kind: "model",
      summary: "Another Gemini 4 model, generally available to developers.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-api"],
    },
    {
      date: "2026-11-09",
      title: "Skills in Gmail, Docs, Slides, Drive, and Chat",
      sourceUrl:
        "https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills",
      kind: "feature",
      summary: "Your saved Skills now work inside Google’s everyday apps.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-skills", "gemini-workspace"],
    },
    {
      date: "2026-10-13",
      title: "Gemini 4 Argon",
      forYou:
        "Google’s smartest “brain” so far. If you pay for Gemini Pro or Ultra you get it; free users keep the everyday model.",
      sourceUrl:
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
      kind: "model",
      summary:
        "Google’s newest top model, for Pro and Ultra plans, developers, and Antigravity.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app", "gemini-api"],
    },
    {
      date: "2026-10-13",
      title: "Antigravity inside the Gemini Mac app",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "Hand a coding task to an Antigravity agent straight from a Gemini chat.",
      beginnerImpact: "medium",
      relatedToolIds: ["antigravity", "gemini-app"],
    },
    {
      date: "2026-10-09",
      title: "Gemini Code Assist stops selling new subscriptions",
      forYou:
        "Only matters if you write code: Google is winding this tool down. Learn Antigravity instead.",
      sourceUrl:
        "https://docs.cloud.google.com/gemini/docs/codeassist/release-notes",
      kind: "tool",
      summary:
        "No new Standard or Enterprise subscriptions; Google points to Antigravity instead.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-code-assist", "antigravity"],
    },
    {
      date: "2026-09-30",
      title: "Skills arrive in Gemini",
      forYou:
        "Write your instructions once, save them as a skill, and reuse them by typing a slash. No more retyping the same long request.",
      tryIt: "Save the request you type most often as a skill.",
      sourceUrl:
        "https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/",
      kind: "feature",
      summary:
        "Save instructions once and reuse them by typing “/” and the skill’s name. Skills will replace Gems, which move over automatically.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-skills", "gemini-gems"],
    },
    {
      date: "2026-09-10",
      title: "Gemini app for Windows",
      forYou:
        "Gemini is now a normal app on Windows PCs. You don’t need to open a web browser first.",
      sourceUrl: APP_NOTES,
      kind: "tool",
      summary:
        "A proper Gemini app for Windows PCs, opened with a keyboard shortcut.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-09-02",
      title: "Gemini 3.8 Flash",
      sourceUrl: API_NOTES,
      kind: "model",
      summary: "An updated fast model for developers.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-api"],
    },
    {
      date: "2026-08-19",
      title: "Student hub and study notebooks",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary: "Study tools in the Gemini app, with a free plan for students.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-07-21",
      title: "Gemini 3.6 Flash",
      sourceUrl: APP_NOTES,
      kind: "model",
      summary: "An upgraded everyday model for all Gemini app users.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-06-30",
      title: "Gemini Spark in the Mac app",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "A personal agent that can work with files on your computer (Ultra plan).",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-06-18",
      title: "Gemini CLI and Code Assist retired for personal plans",
      forYou:
        "Only matters if you write code: two older Google coding tools stop working on personal plans. Antigravity CLI replaces them.",
      sourceUrl:
        "https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/",
      kind: "tool",
      summary:
        "Both stop working for Free, Pro, and Ultra plans; Google moves those users to Antigravity CLI. Business licences are unchanged.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-cli", "gemini-code-assist", "antigravity-cli"],
    },
    {
      date: "2026-06-08",
      title: "NotebookLM gets more capable",
      sourceUrl:
        "https://blog.google/innovation-and-ai/products/notebooklm/better-research-notebooklm/",
      kind: "feature",
      summary:
        "Google’s notebook tool can now find sources, run code, and export files (Ultra plan first).",
      beginnerImpact: "medium",
    },
    {
      date: "2026-05-19",
      title: "Google I/O 2026: Spark, Omni, and Daily Brief",
      forYou:
        "Gemini can now do more for you: an assistant that works in the background, video making, and a daily summary of what matters to you.",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "A personal agent, video creation, a daily digest, and a new default model arrive in the Gemini app.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-04-15",
      title: "Gemini for Mac",
      forYou:
        "Gemini is now a normal app on Mac computers. You don’t need to open a web browser first.",
      sourceUrl: APP_NOTES,
      kind: "tool",
      summary: "A proper Gemini app for Mac computers.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-02-19",
      title: "Gemini 3.1 Pro",
      sourceUrl: APP_NOTES,
      kind: "model",
      summary: "A stronger reasoning model.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-01-28",
      title: "Gemini in Chrome",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "Gemini in a side panel of the Chrome browser, able to browse for you (US first).",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2026-01-20",
      title: "Personal Intelligence",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "Connect Gmail and Photos so Gemini’s answers are tailored to you.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2025-12-17",
      title: "Gemini 3 Flash",
      sourceUrl: APP_NOTES,
      kind: "model",
      summary: "The new default model in the Gemini app.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2025-11-18",
      title: "Gemini 3 Pro and Gemini Agent",
      forYou:
        "A big “brain” upgrade for everyone using Gemini, plus the first steps toward Gemini doing tasks, not just answering.",
      sourceUrl: APP_NOTES,
      kind: "model",
      summary: "The Gemini 3 generation arrives for everyone.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-app", "gemini-api"],
    },
    {
      date: "2025-08-26",
      title: "Image editing (“Nano Banana”)",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary: "Edit photos by describing the change you want.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2025-08-06",
      title: "Guided Learning",
      sourceUrl: APP_NOTES,
      kind: "feature",
      summary:
        "A study mode that teaches step by step instead of just giving the answer.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-app"],
    },
    {
      date: "2025-07-31",
      title: "Code Assist agent mode (preview)",
      sourceUrl:
        "https://docs.cloud.google.com/gemini/docs/codeassist/release-notes",
      kind: "feature",
      summary:
        "A coding helper in the editor that can carry out multi-step changes.",
      beginnerImpact: "low",
      relatedToolIds: ["gemini-code-assist"],
    },
    {
      date: "2025-06-25",
      title: "Gemini CLI launches",
      sourceUrl:
        "https://blog.google/technology/developers/introducing-gemini-cli-open-source-ai-agent/",
      kind: "tool",
      summary: "A free, open-source Gemini helper for the terminal.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-cli"],
    },
    {
      date: "2026-05-19",
      title: "Antigravity 2.0 + CLI + SDK",
      forYou:
        "Only matters if you build software: Google’s AI coding tool now works as its own app, where AI workers can run jobs while you’re away.",
      sourceUrl:
        "https://antigravity.google/blog/introducing-google-antigravity-2",
      kind: "tool",
      summary:
        "Standalone Antigravity 2.0 desktop agents, Antigravity CLI, and Python SDK on a shared agent harness.",
      beginnerImpact: "high",
      relatedToolIds: [
        "antigravity",
        "antigravity-2",
        "antigravity-cli",
        "antigravity-sdk",
      ],
    },
    {
      date: "2025-11-18",
      title: "Google Antigravity public preview",
      forYou:
        "Only matters if you build software: a new Google app where AI plans, writes, and tests code for you.",
      sourceUrl:
        "https://antigravity.google/blog/introducing-google-antigravity",
      kind: "tool",
      summary:
        "Agent-first coding platform with Editor + Manager surfaces, browser control, and verification artifacts.",
      beginnerImpact: "high",
      relatedToolIds: ["antigravity"],
    },
    {
      date: "2025-05-20",
      title: "Google I/O: Canvas, Deep Research, Code Assist upgrades",
      forYou:
        "Canvas can make more kinds of things, and Deep Research can read your own files, not just websites.",
      sourceUrl:
        "https://blog.google/products/gemini/gemini-app-updates-io-2025/",
      kind: "feature",
      summary:
        "Canvas creation menu expands; Deep Research accepts your PDFs/images; Code Assist GA paths broaden.",
      beginnerImpact: "high",
      relatedToolIds: [
        "gemini-canvas",
        "gemini-deep-research",
        "gemini-code-assist",
      ],
    },
    {
      date: "2025-03-18",
      title: "Gemini Canvas launches",
      forYou:
        "Instead of a long chat reply, Gemini can open a document beside the chat that you both edit.",
      tryIt: "Ask Gemini to write something and choose Canvas.",
      sourceUrl:
        "https://blog.google/products/gemini/gemini-collaboration-features/",
      kind: "tool",
      summary:
        "Interactive space for writing, editing, and previewing docs/code with Gemini.",
      beginnerImpact: "high",
      relatedToolIds: ["gemini-canvas"],
    },
    {
      date: "2024-12-11",
      title: "Deep Research launches",
      sourceUrl:
        "https://blog.google/products/gemini/google-gemini-deep-research/",
      kind: "tool",
      summary:
        "Long-form research reports become a first-class Gemini workflow.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-deep-research"],
    },
    {
      date: "2024-08-28",
      title: "Gems",
      sourceUrl:
        "https://blog.google/products/gemini/google-gemini-update-august-2024/",
      kind: "tool",
      summary:
        "Custom Gemini assistants with saved instructions for repeat tasks.",
      beginnerImpact: "medium",
      relatedToolIds: ["gemini-gems"],
    },
    {
      date: "2024-02-08",
      title: "Gemini app era",
      forYou:
        "Google’s assistant, formerly called Bard, was renamed Gemini. This is where the Gemini app begins.",
      sourceUrl:
        "https://blog.google/products/gemini/bard-gemini-advanced-app/",
      kind: "tool",
      summary:
        "Gemini becomes the main consumer chat surface for Google’s assistant experience.",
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
        {
          title: "Add the document",
          detail: "Upload the file or paste a long section.",
        },
        {
          title: "Run the brief prompt",
          detail: "Use the starter prompt below.",
        },
        {
          title: "Verify one claim",
          detail: "Confirm one important bullet in the source.",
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
        "Actions are concrete.",
        "You verified at least one claim.",
      ],
      stretch:
        "Re-run the same topic in Deep Research and compare what changed.",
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
        {
          title: "Choose columns first",
          detail: "Write 3–6 column names before prompting.",
        },
        {
          title: "Ask for table-only output",
          detail: "Use the starter prompt.",
        },
        {
          title: "Clean empties",
          detail: "“Use N/A for missing fields. Do not guess.”",
        },
        {
          title: "Paste into a sheet",
          detail: "Copy into Google Sheets or Excel.",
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
        "Rows paste cleanly into a sheet.",
        "Missing data is N/A, not invented.",
        "Columns match what you asked for.",
      ],
      stretch:
        "Move the cleaned table into Canvas and draft a one-page update from it.",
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
        {
          title: "Dump rough bullets",
          detail: "Audience, goal, constraints, tone.",
        },
        { title: "Generate draft v1", detail: "Use the starter prompt." },
        {
          title: "Force a rewrite pass",
          detail: "“Cut 20% and replace vague phrases.”",
        },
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
        {
          title: "Open Antigravity",
          detail: "Start the app or CLI with your sample folder.",
        },
        {
          title: "Define one slice",
          detail:
            "Example: “Add a /health route that returns ok” or “Add a README run section.”",
        },
        {
          title: "Ask for plan artifacts first",
          detail: "Review the task list / implementation plan before coding.",
        },
        {
          title: "Let it implement + verify",
          detail:
            "Watch browser/terminal verification if it offers recordings or walkthroughs.",
        },
        {
          title: "Leave feedback on one artifact",
          detail:
            "Comment on the plan or screenshot so the agent steers without a full restart.",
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
