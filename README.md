# Fullstrength

A practical learning site for **Claude** and **Gemini** — playbooks and labs, not AI news.

## What it is

- Plain-English playbooks for each tool
- Short labs with starter prompts and success checks
- An update model that stays current without becoming a newsfeed

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update a playbook

1. Edit `src/data/claude.ts` or `src/data/gemini.ts` (see `UPDATING.md`)
2. Change `updatedAt` (YYYY-MM-DD)
3. Adjust `newlyUseful` and add/fix a lab when a release changes beginner usage
4. Run `npm run build` to verify

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — lint
