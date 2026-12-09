# Agents Kit — Agent & Remote Automation Guide

**Agents Kit** (`https://agentskit.org`) is a client-side Ingress Anomaly Season Planner PWA (vanilla HTML/CSS/JS + Tailwind CSS v4 + Terser + Service Worker + Playwright).

## Repository Map

- `data.js`: `CURRENT_SEASON_ID` and `SEASON_DB` containing all season configs, tiers, activities, `autoSwitch` rules, and 4-language `i18n` (`zh`, `en`, `ja`, `de`).
- `app.js` / `core.js`: Client-side planner UI, token calculations, URL sharing, and season auto-switching.
- `style.css`: Custom styles and fallback medal badge classes (`.badge-bronze`, `.badge-silver`, `.badge-gold`, `.badge-platinum`, `.badge-onyx`).
- `scripts/convert_badges.py`: Pillow script converting `<tier>.png` into `<tier>.webp` and `<tier>_small.webp` (80×80).
- `build.js`: Minifies `core.js`, `data.js`, `app.js` into `dist/`, copies static assets, and updates `dist/sw.js` cache hash.
- `tests/`: Playwright test suite (`data_validation.spec.js`, `argo_and_features.spec.js`, `table_and_storage.spec.js`, `migration_test.spec.js`, `persist_and_share.spec.js`, `responsive_header.spec.js`, `season_transition.spec.js`).
- `.agents/skills/update-ingress-season/SKILL.md`: Standard runbook for checking Ingress news and updating seasons.

## Build & Verification Commands

```bash
npm run build
npx playwright test
python3 scripts/convert_badges.py static/<season_name>
```

## Rules for Remote Agents & Scheduled Automations

1. **Always follow `.agents/skills/update-ingress-season/SKILL.md`** when checking Ingress announcements or modifying `data.js` / badges.
2. **Check existing Season Overview posts for silent in-place edits**: Ingress sometimes edits existing Season Overview posts directly (for example, adding official medal images or revealing redacted/TBA details) without publishing a new news article. Always inspect the full content (text and embedded images) of the active and upcoming Season Overview posts in addition to `https://ingress.com/news`.
3. **Never commit generated outputs**: keep `dist/`, `utilities.css`, `legacy-site/`, `test-results/`, and `playwright-report/` untracked/uncommitted.
4. **Never push directly to `main` or `dev`**. Always create a dedicated feature/update branch and open a Pull Request.
5. **Prevent duplicate PRs**: before editing files during a scheduled check, inspect open GitHub PRs on `cyblocker/agents-kit` to verify there isn't already an open PR for the same announcement or season update.
6. **No-op cleanly**: if neither `https://ingress.com/news` nor the active/upcoming Season Overview posts have new season announcements, badge releases, or TBA/in-place updates compared to `data.js`, make **zero file edits** and report a concise status summary listing all URLs checked.
7. **Verify before opening PR**: both `npm run build` and `npx playwright test` must pass 100% before committing and opening the PR, and the PR description must link the official Ingress news URL(s).
