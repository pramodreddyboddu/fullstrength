# Live update checklist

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
4. Add a `releases` row with plain-English summary + beginnerImpact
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
