# Live update checklist

## The daily check

A scheduled task ("Fullstrength: daily Claude + Gemini release check") runs each
morning in the Claude desktop app. It reads the official release notes, compares
them with `src/data/claude.ts` and `src/data/gemini.ts`, and writes any new
releases to `release-drafts/YYYY-MM-DD.md` as ready-to-paste entries.

It never edits `src/`, commits, or deploys. To publish: read the draft, then
either paste the entries in by hand or ask Claude Code to "apply the release
drafts", run `npm run build`, and deploy.

Use this when Claude or Gemini ships something.

## Same-day triage (5 minutes)

1. What shipped?
2. Does a beginner need a new skill because of it?
3. Does an existing lab break?
4. Can someone build something new now?

If all answers are no → archive and stop.  
If any answer is yes → continue.

## Ship path (30–60 minutes)

1. Open `src/data/claude.ts` or `src/data/gemini.ts`
2. Update playbook `updatedAt` to today (`YYYY-MM-DD`)
3. If a new product/surface shipped, add it to `ecosystem`
4. Add a `releases` row with plain-English summary, beginnerImpact, and a `sourceUrl` to the official announcement
   - For anything a beginner should know about, add `forYou` (what it means for them, in everyday words) and, if there is something to do, `tryIt`
   - New tools in `ecosystem` need all four parts: `plain`, `analogy`, `example`, `notFor`
   - If a tool is being retired, set `status: "legacy"` and a `notice`
   - If a new tool answers an everyday goal, add or update a row in `src/data/jobs.ts`
5. Edit `newlyUseful` (2–4 bullets max) when beginners should change habits
6. Add/fix a lab when people need practice
7. Run `npm run build`
8. Commit with a message like `Update Claude catalog for <change>`

## Sources to watch

- Anthropic / Claude release notes and product blog
- Claude Code docs / what’s new
- Google Gemini app blog
- Google Antigravity blog (including CLI / SDK / 2.0)
- Gemini Code Assist / AI Studio notes

Do not turn releases into a news feed. Teach the new capability.
