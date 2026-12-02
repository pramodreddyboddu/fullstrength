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

1. Open `src/data/tools.ts`
2. Update `updatedAt` to today (`YYYY-MM-DD`)
3. Edit `newlyUseful` (2–4 bullets max)
4. Add a lab or mark an existing lab `tag: "Updated"` / `"New"`
5. Run `npm run build`
6. Commit with a message like `Update Claude playbook for <change>`

## Sources to watch

- Anthropic / Claude product blog and changelog
- Google Gemini / Google AI product notes

Do not turn releases into a news feed. Teach the new capability.
