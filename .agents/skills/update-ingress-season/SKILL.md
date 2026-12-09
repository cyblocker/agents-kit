---
name: update-ingress-season
description: >-
  Use this skill when checking official Ingress news for schedule/badge updates
  or when updating/adding an Ingress anomaly season in agents-kit.
---

# Updating Ingress Anomaly Season in Agents-Kit

This runbook guides you through checking official Ingress news and adding or updating an Ingress Anomaly Season in `agents-kit`.

## Overview of Project Architecture

- **`data.js`**: Contains `CURRENT_SEASON_ID` and `SEASON_DB` with season configurations, activities, tiers, `autoSwitch` rules, and localized translations (`zh`, `en`, `ja`, `de`).
- **`app.js`**: Application logic. Handles reactive calculations, bounty projections, countdown timers, season switching, persistence, and share URLs. Automatically parses `SEASON_DB` keys matching `/^(\d{4})_(q\d)_(.+)$/i` for the season selector dropdown.
- **`style.css`**: Defines CSS rules, card styles, and fallback badges (`.badge-bronze`, `.badge-silver`, `.badge-gold`, `.badge-platinum`, `.badge-onyx`).
- **`scripts/convert_badges.py`**: Python script using Pillow that scans a target season directory and converts all `<tier>.png` badge files into `<tier>.webp` (full size) and `<tier>_small.webp` (80×80).
- **`build.js`**: Minifies `core.js`, `data.js`, `app.js` into `dist/` and computes asset hashes for `dist/sw.js`.
- **`tests/`**: Playwright test suite validating data integrity (`data_validation.spec.js`), table calculations, localStorage persistence, URL share payloads, legacy migration, and season transitions.

---

## 0. Autonomous Official News Check Mode (Remote Scheduled Runs)

When running as a scheduled automation or checking `https://ingress.com/news` proactively:

1. **Fetch Official News & Season Overview Posts**:
   - Read `https://ingress.com/news` and inspect any recent Anomaly Season, Dispatch Campaign, Global Operation, First Saturday (IFS), or Shard Storm announcement posts.
   - **Always check existing Season Overview posts for silent in-place edits**: Ingress sometimes edits existing Season Overview posts directly without publishing a new article on `https://ingress.com/news`. Always open and inspect the full content (both text and embedded medal images) of the active and upcoming Season Overview posts (e.g., `https://ingress.com/news/2026-cygnus`, `https://ingress.com/news/2027-argo`, and any newer season overview URL) for silent in-place edits—such as revealed redacted `▓▓▓▓▓` Dispatch/Global Op names, newly added badge images, or changed dates/locations/caps—even if no new article appears on `https://ingress.com/news`.
2. **Compare Against `data.js`**:
   - Inspect `CURRENT_SEASON_ID` and the latest season entries in `SEASON_DB` (including upcoming seasons such as `2027_q1_argo`).
   - Check if any of these **5 concrete update triggers** occurred:
     1. **New Anomaly Season announced** that is not yet in `SEASON_DB`.
     2. **TBA placeholders filled in** for an existing season (e.g., TBA Dispatch campaign names/dates, `Global Op #2`, Shard Storm host cities/dates).
     3. **Official badge PNGs released** for a season where `badgePath` is still `""`.
     4. **Mid-season changes**: newly added operations, updated UTC windows, changed token caps, or revised tier thresholds.
     5. **Lifecycle updates**: `autoSwitch` rule or `cardEnabled` flag needs updating.
3. **No-Op Exit Rule**:
   - If none of the 5 triggers apply after inspecting both `https://ingress.com/news` and the active/upcoming Season Overview posts, **make zero file edits**, do not create a branch or PR, and exit with a concise summary listing both the latest news checked and the Season Overview URLs checked, confirming `data.js` is already up to date.
4. **Duplicate-PR Check**:
   - Before making edits or opening a PR, inspect open GitHub PRs on `cyblocker/agents-kit`. If an open PR already covers the same announcement or update, report that and avoid opening a duplicate PR.

---

## Step-by-Step Procedure

### 1. Extract Season Information from Official Source

Read the official announcement (e.g., from `https://ingress.com/news/...` or user-provided notes):

1. **Season ID & Naming**:
   - Format: `YYYY_qX_name` (e.g., `2026_q4_cygnus`, `2027_q1_argo`).
   - Title: e.g., `"Argo Anomaly Season (2027 Q1)"`.
2. **Season Dates & Auto-Switch**:
   - `endTime`: ISO local date string for midnight of final day (e.g., `"2027-04-30T23:59:59"`). Must always be later than all event dates within the season.
   - `autoSwitch` (optional, on the outgoing season): `{ targetSeasonId: '<next_season_id>', afterEventId: '<last_event_id>' }` (or `afterUtc: '<ISO_UTC_Z>'`) to switch the default active season automatically once the outgoing season's final operation finishes.
3. **Medal Tiers Setup (Variable Tier Counts & Optional Bonus Tiers)**:
   - **Crucial**: Medal tiers vary across seasons! Do not assume exactly 3 tiers:
     - **3 Tiers** (e.g., Apollo, Cygnus): Bronze, Silver, Gold.
     - **4 Tiers** (e.g., Orion): Bronze, Silver, Gold, Platinum.
     - **5 Tiers** (Classic Ingress hierarchy): Bronze, Silver, Gold, Platinum, Onyx.
     - **Optional Bonus Tiers** (e.g., Argo's `Gold with Recursion Wings`): include `nameKey`, `shortNameKey`, `slug` (e.g. `'gold_wings'`), `baseSlug: 'gold'`, `recursionWings: true`, `hasOwnBadgeImage: false`, `badgeText: 'G'`, and `optional: true`.
     - **Recursion Wings Badge Rule**:
       - Recursion Wings are rendered underneath the Gold badge using the shared assets `static/common/recursion_wings.png` (progress bar) and `static/common/recursion_wings_lg.png` (share card).
       - **When official news does NOT publish a standalone Recursion badge image (default)**: set `baseSlug: 'gold'`, `recursionWings: true`, `hasOwnBadgeImage: false`, `badgeText: 'G'`. Do NOT create a separate `gold_wings.png` — the UI automatically combines the season's Gold badge (`gold.webp` / `gold_small.webp`, or Gold CSS fallback when `badgePath === ""`) with the Recursion Wings emblem underneath.
       - **When official news DOES publish a standalone Recursion badge image (with wings already baked in)**: save it as `static/<season_name>/gold_wings.png`, run `python3 scripts/convert_badges.py static/<season_name>`, and set `hasOwnBadgeImage: true` on the tier so the UI displays `gold_wings.webp` directly without double-overlaying wings.
   - Inspect the announcement to determine the exact number of tiers and token requirements.
   - For each standard tier, create an object: `{ name: '<TierName>', value: <threshold>, color: '<rgba_color>' }`.
   - Standard tier colors:
     - Bronze: `rgba(205,127,50,0.5)`
     - Silver: `rgba(192,192,192,0.5)`
     - Gold: `rgba(255,215,0,0.5)`
     - Platinum: `rgba(229,228,226,0.5)`
     - Onyx: `rgba(51,65,85,0.6)`
4. **Activities**:
   - **Daily Bounties**:
     - `localStart`: Start date `"YYYY-MM-DDT00:00:00"`.
     - `localEnd`: End date `"YYYY-MM-DDT23:59:59"`.
     - Calculate total days $D$.
     - `dailyMax`: Max tokens earnable daily (usually 60 or 80).
     - `max`: $D \times \text{dailyMax}$.
     - `isBounty: true`.
   - **First Saturday (IFS)**:
     - 1 entry per month (e.g., `ifs_jan`, `ifs_feb`, `ifs_mar`).
     - `type: 'binary'`, `max: 2500`, `unit: 'tokens'`.
   - **Global Campaigns / Operations**:
     - `utcStart`: UTC start ISO string (e.g. `"2027-01-20T18:00:00Z"`).
     - `utcEnd`: UTC end ISO string (e.g. `"2027-02-09T18:00:00Z"`).
     - `type: 'presets'`, `max: <token_limit>`.
   - **Shard Storm / XM Anomaly**:
     - Check whether the season features traditional on-site Anomalies, Shard Storms, or both.
     - **Shard Storm**: Use `type: 'incremental'`, `presets: [2500]`, and `max: 7500` (which automatically generates `+2.5k` and `Reset` buttons).
     - **XM Anomaly**: Use `type: 'incremental'`, `presets: [3000, 5000]`, and `max: 30000` (which automatically generates `+3k`, `+5k`, and `Reset` buttons).
5. **Localization (`i18n`)**:
   - Provide translations across all four supported languages:
     - `zh` (Simplified Chinese)
     - `en` (English)
     - `ja` (Japanese)
     - `de` (German)
   - Include: `pageTitle`, `pageSubtitle`, `cardTitle`, `footerSource`, any optional tier keys (`tier_*`), activity names (`act_*`), and descriptions (`desc_*`).

---

### 2. Badge Acquisition and Card Generation Setup

Adapt your actions according to whether badge assets are available:

1. **If Badge Images Are Available in the Announcement**:
   - For **every tier** in the season's setup:
     - Find the corresponding 512×512 PNG image URL (e.g. `googleusercontent.com` URLs with `=s0`).
     - Save as `static/<season_name>/<tier_name_lowercase>.png`.
       - For 3-tier: `bronze.png`, `silver.png`, `gold.png`.
       - For 4-tier: `bronze.png`, `silver.png`, `gold.png`, `platinum.png`.
       - For 5-tier: `bronze.png`, `silver.png`, `gold.png`, `platinum.png`, `onyx.png`.
   - Run the badge conversion script:
     ```bash
     python3 scripts/convert_badges.py static/<season_name>
     ```
     `convert_badges.py` will process every `.png` in the folder and generate:
     - `<tier_name_lowercase>.webp` (full resolution for card generation)
     - `<tier_name_lowercase>_small.webp` (80×80 for progress bar markers)
   - Set in `data.js`:
     - `badgePath: "static/<season_name>/"`
     - `cardEnabled: true` (or `false` if you want it to unlock automatically only when criteria are met)

2. **If Badge Images Are NOT Yet Available**:
   - Set in `data.js`:
     - `badgePath: ""`
     - `cardEnabled: false`
   - The UI automatically falls back to rendering circular CSS badges with the first letter of each tier and class `badge-${tier.name.toLowerCase()}`.
   - Verify that `style.css` contains matching CSS classes for any custom tier names (e.g. `.badge-bronze`, `.badge-silver`, `.badge-gold`, `.badge-platinum`, `.badge-onyx`, or `slug` styles).

3. **Automatic Card Visibility Conditions**:
   The commemorative card generation module (`#card-module`) dynamically reveals itself when **any** of the following conditions are met:
   - `season.cardEnabled === true`: Manual override flag in `data.js`.
   - **Highest Medal Tier Achieved**: User's `totalActual` meets or exceeds the top standard tier requirement.
   - **Last Event Starts**: The current date/time is at or past the start of the final non-bounty event of the season (`new Date() >= lastEventStartDate`, guarded by the 35-day safety check).
   - **Season Concluded**: Current date has passed `season.endTime`.

---

### 3. Update `data.js`

1. Determine `CURRENT_SEASON_ID`:
   - If setting the new season as active immediately, set `const CURRENT_SEASON_ID = '<new_season_id>';`.
   - If keeping the current ongoing season active until the quarter starts, keep `CURRENT_SEASON_ID` unchanged, optionally add/update `autoSwitch` on the active season, and append/update the target season in `SEASON_DB`.
2. Add or update the season object under `SEASON_DB["<season_id>"]`:
   - `id`, `name`, `cardEnabled`, `badgePath`, `endTime`, `tiers`, `activities`, `i18n` (and `autoSwitch` if applicable).

---

### 4. Build Assets

Run the build script to compile Tailwind utilities and minify JS files into `dist/`:
```bash
npm run build
```

Verify that `dist/data.min.js`, `dist/core.min.js`, `dist/app.min.js`, `dist/style.css`, and static badge folders are copied to `dist/`, and `dist/sw.js` has a fresh hash.

---

### 5. Run Test Suite

Run Playwright tests:
```bash
npx playwright test
```

The test suite includes `tests/data_validation.spec.js`, which automatically validates:
- `endTime` covers all activity start and end dates.
- Tiers are strictly ascending in value.
- Bounty formulas match the days and daily maximum.
- All 4 languages (`zh`, `en`, `ja`, `de`) have complete i18n dictionaries for all activities.
- All `autoSwitch` rules point to valid `targetSeasonId`s and valid event timestamps.

If `CURRENT_SEASON_ID` was changed:
- Check `tests/table_and_storage.spec.js`: Test 1 verifies that non-bounty activities default to 0 on initial page load. Ensure the locator references an activity row that actually exists in the new default season.

---

### 6. Validation Checklist

- [ ] Number of tiers and tier names match the official announcement exactly (support 1, 3, 4, 5+ tiers and optional bonus tiers).
- [ ] If `badgePath` is set, every standard tier has `<tier_name_lowercase>.png`, `<tier_name_lowercase>.webp`, and `<tier_name_lowercase>_small.webp` in `static/<season_name>/`; for a Recursion Wings tier, verify `hasOwnBadgeImage: false` (overlaying `static/common/recursion_wings*.png` under `baseSlug: 'gold'`) unless a standalone `gold_wings.png` was officially released (`hasOwnBadgeImage: true`).
- [ ] If `badgePath` is empty (`""`), verify fallback CSS `.badge-<tier>` exists in `style.css`.
- [ ] Season `endTime` strictly covers all activity dates (`lastEventStartDate < endTime`).
- [ ] Bounty calculation: $\text{days} \times \text{dailyMax} == \text{max}$.
- [ ] UTC start and end strings end with `Z` (e.g., `2027-01-20T18:00:00Z`).
- [ ] All four language dictionaries (`zh`, `en`, `ja`, `de`) have entries for every `nameKey` and `descKey`.
- [ ] Season ID adheres to `YYYY_qX_name` format so `app.js` dropdown renders `Name (YYYYQX)` cleanly.
- [ ] `npm run build` succeeds without warnings.
- [ ] `npx playwright test` passes 100% (including `data_validation.spec.js`).

---

### 7. Remote Agent PR Workflow

When changes were made in a Remote Agent session:

1. Create a descriptive branch from `main` (e.g., `git checkout -b update/argo-jan-dispatch`).
2. Keep `dist/`, `utilities.css`, `legacy-site/`, `test-results/`, and `playwright-report/` uncommitted (do not commit generated build output).
3. Commit only the source/asset changes (`data.js`, `static/...`, `style.css`, `tests/...`, etc.) with a clear commit message.
4. Push the branch and open a Pull Request against `main`, including:
   - The official Ingress news URL(s) used as source.
   - A concise summary of updated fields, dates, tokens, or badge assets.
   - Confirmation that `npm run build` and `npx playwright test` passed.
