# Project rules

This file is the only copy of the project rules, shared by Claude and ChatGPT Codex.
CLAUDE.md only imports it, so change rules here and nowhere else.

## Handoff

- Before starting, read HANDOFF.md.
- Before ending a task, update HANDOFF.md. Rewrite it to show the current state; do not add a log.
- Keep it to 30 lines or fewer. Say what was tested and what was not.
- No secrets, passwords, tokens or personal data in it.

## Commits

- Codex does not commit: its workspace-write sandbox blocks `.git`.
- Claude reviews the diff and tests, then commits locally with a clear message.
- Never push without the user's approval (a push to main deploys the live site via GitHub Pages).

## Working style

- When I push back, judge it on the merits. Defend your reasoning if it still holds, investigate if unsure, name the exact mistake if wrong.
- If your approach hits an obstacle, change approach inside the task scope and keep going. Stop only for my instructions, a policy, or a real technical dependency.
- On long runs, post a short progress update at natural breaks, then continue.

## Project facts

- Zishun Gao's bilingual (English / 中文) portfolio site. Vite + React 19 + TypeScript, motion, GSAP, three.js. Multi-page: every page is an entry in `vite.config.ts`.
- Served by GitHub Pages under `/Web-2/` (workflow `.github/workflows/deploy.yml` on push to main). `BASE_PATH=/` for other hosts.
- Check: `npm run build` (tsc + vite build). No test suite.
- Do not touch: `public/cv/` (CV PDFs), `byd/`, `ding-fang/`, other case studies' content, `.github/`.
- No new npm packages (Codex has no network). Everything a page needs must already be in `package.json`.
- Never put a client's real data, files, logins or live-site links into demos; demos use fictional data only.
