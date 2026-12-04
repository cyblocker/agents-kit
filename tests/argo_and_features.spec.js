const { test, expect } = require('@playwright/test');
const fs = require('fs');

async function mockBrowserDate(page, dateStr) {
  await page.addInitScript((isoDate) => {
    const RealDate = Date;
    const timeOffset = new RealDate(isoDate).getTime() - RealDate.now();
    window.Date = function (...args) {
      if (!new.target) {
        return new RealDate(RealDate.now() + timeOffset).toString();
      }
      if (args.length === 0) {
        return new RealDate(RealDate.now() + timeOffset);
      }
      return new RealDate(...args);
    };
    window.Date.prototype = RealDate.prototype;
    window.Date.now = function () {
      return RealDate.now() + timeOffset;
    };
    window.Date.UTC = RealDate.UTC;
    window.Date.parse = RealDate.parse;
  }, dateStr);
}

test.describe('2027 Argo Season, Global Cygnus Card, Recursion Wings & Extra Bounties', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
    page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

    await page.addInitScript(() => {
      delete window.navigator.__proto__.serviceWorker;
    });
  });

  test('should keep Cygnus as default season and enable its share card globally', async ({ page }) => {
    // Even early in Cygnus with 0 points, card-module should be visible because cardEnabled is true
    await mockBrowserDate(page, '2026-10-15T12:00:00Z');
    await page.goto('http://localhost:8001/?lang=en');
    await page.evaluate(() => localStorage.clear());
    await page.goto('http://localhost:8001/?lang=en');

    await expect(page.locator('#season-selector')).toHaveValue('2026_q4_cygnus');
    await expect(page.locator('#page-title')).toHaveText('CYGNUS SEASON PLANNER');
    await expect(page.locator('#card-module')).toBeVisible();
    await expect(page.locator('#optional-tier-toggle-wrap')).toBeHidden();
    await expect(page.locator('#ctl-anomaly')).toHaveText('Shard Storm');
  });

  test('should allow selecting 2027 Argo season and display all 15 activities with clear TBA labels', async ({ page }) => {
    await mockBrowserDate(page, '2026-12-04T12:00:00Z');
    await page.goto('http://localhost:8001/?lang=en');
    await page.evaluate(() => localStorage.clear());
    await page.goto('http://localhost:8001/?lang=en');

    const selector = page.locator('#season-selector');
    await expect(selector.locator('option[value="2027_q1_argo"]')).toHaveText('Argo (2027 Jan-Apr)');
    await selector.selectOption('2027_q1_argo');

    await expect(page.locator('#page-title')).toHaveText('ARGO SEASON PLANNER');
    await expect(page.locator('#page-subtitle')).toHaveText('2027 (Jan 1 - Apr 30)');
    await expect(page.locator('#card-module')).toBeHidden();

    const rows = page.locator('#activity-body tr');
    await expect(rows).toHaveCount(15);

    const expectedNames = [
      'Daily Bounties',
      'IFS - January',
      'IFS - February',
      'IFS - March',
      'IFS - April',
      'Dispatch Campaign (Jan · TBA)',
      'Argo: Global Links',
      'Lunar New Year 2027',
      "Valentine's Day 2027",
      'Dispatch Campaign (Feb · TBA)',
      'Dispatch Campaign (Early Mar · TBA)',
      'Argo: Global Op #2 (TBA)',
      'Dispatch Campaign (Late Mar · TBA)',
      'Dispatch Campaign (Apr · TBA)',
      'Shard Storm'
    ];
    for (const name of expectedNames) {
      await expect(page.locator(`#activity-body tr:has-text("${name}")`)).toBeVisible();
    }
  });

  test('should support optional Gold with Recursion Wings tier toggle and persist across reload and JSON export/import', async ({ page }) => {
    await mockBrowserDate(page, '2026-12-04T12:00:00Z');
    await page.goto('http://localhost:8001/?lang=en');
    await page.evaluate(() => localStorage.clear());
    await page.goto('http://localhost:8001/?lang=en');

    const selector = page.locator('#season-selector');
    await selector.selectOption('2027_q1_argo');

    const toggleWrap = page.locator('#optional-tier-toggle-wrap');
    const toggleCheckbox = page.locator('#toggle-optional-tiers');
    await expect(toggleWrap).toBeVisible();
    await expect(toggleCheckbox).toBeChecked();

    // Default: 4 tiers including Gold+Wings (40k)
    await expect(page.locator('#badge-container .badge-item')).toHaveCount(4);
    await expect(page.locator('#badge-container')).toContainText('Gold+Wings (40k)');

    const globalTotalInput = page.locator('#global-total-actual');
    await globalTotalInput.fill('20000');
    await globalTotalInput.evaluate(el => el.dispatchEvent(new Event('input')));

    await expect(page.locator('#next-tier-diff')).toHaveText('20,000');
    await expect(page.locator('#next-tier-name')).toHaveText('Until Gold with Recursion Wings Badge');
    await expect(page.locator('#main-progress-bar')).toHaveAttribute('style', /width:\s*50%/);
    await expect(page.locator('#card-module')).toBeHidden();

    // Uncheck to hide Recursion Wings
    await toggleCheckbox.uncheck();
    await expect(page.locator('#badge-container .badge-item')).toHaveCount(3);
    await expect(page.locator('#badge-container')).not.toContainText('Gold+Wings');
    await expect(page.locator('#next-tier-diff')).toHaveText('MAX');
    await expect(page.locator('#next-tier-name')).toHaveText('Gold Achieved!');
    await expect(page.locator('#main-progress-bar')).toHaveAttribute('style', /width:\s*100%/);
    await expect(page.locator('#card-module')).toBeVisible();

    // Verify persistence across reload
    await page.reload();
    await page.locator('#season-selector').selectOption('2027_q1_argo');
    await expect(page.locator('#toggle-optional-tiers')).not.toBeChecked();
    await expect(page.locator('#badge-container .badge-item')).toHaveCount(3);

    // Export JSON and verify hideOptionalTiers flag is exported, then import back after clearing
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('span:has-text("Export JSON")')
    ]);
    const path = await download.path();
    const exported = JSON.parse(fs.readFileSync(path, 'utf8'));
    expect(exported.hideOptionalTiers).toBe(true);

    await page.evaluate(() => localStorage.clear());
    await page.reload();
    page.on('dialog', async dialog => dialog.accept());
    await page.setInputFiles('#import-file', {
      name: 'argo_export.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(exported))
    });

    await expect(page.locator('#season-selector')).toHaveValue('2027_q1_argo');
    await expect(page.locator('#toggle-optional-tiers')).not.toBeChecked();
    await expect(page.locator('#badge-container .badge-item')).toHaveCount(3);
  });

  test('should support optional extra paid daily bounties (+40 tokens/day) without interrupting default UI', async ({ page }) => {
    await mockBrowserDate(page, '2026-12-04T12:00:00Z');
    await page.goto('http://localhost:8001/?lang=en');
    await page.evaluate(() => localStorage.clear());
    await page.goto('http://localhost:8001/?lang=en');

    await page.locator('#season-selector').selectOption('2027_q1_argo');

    const bountyRow = page.locator('#activity-body tr:has-text("Daily Bounties")');
    await expect(bountyRow.locator('span:has-text("See projected range")')).toBeVisible();
    await expect(bountyRow.locator('.bounty-hint')).toHaveText('Max remaining from tomorrow to season end: 7200 tokens');
    await expect(page.locator('#planned-total-range')).toHaveText('0 - 7,200');

    // Collapsed by default; only subtle toggle button is visible
    await expect(page.locator('#extra-bounty-panel')).toHaveCount(0);
    const toggleBtn = page.locator('#btn-toggle-extra-bounties');
    await expect(toggleBtn).toBeVisible();

    // Expand and add 10 extra paid days -> +400 tokens
    await toggleBtn.click();
    const extraInput = page.locator('#input-extra-bounty-days');
    await expect(extraInput).toBeVisible();
    await extraInput.fill('10');

    await expect(page.locator('#extra-bounty-bonus-preview')).toHaveText('+400 tokens');
    await expect(bountyRow.locator('.bounty-hint')).toHaveText('Max remaining: 7200 + 400 (10d extra paid) = 7600 tokens');
    await expect(page.locator('#planned-total-range')).toHaveText('0 - 7,600');

    // Clamping above maxExtraDays (120 for Argo)
    await extraInput.fill('999');
    await expect(extraInput).toHaveValue('120');
    await expect(page.locator('#extra-bounty-bonus-preview')).toHaveText('+4800 tokens');
    await expect(page.locator('#planned-total-range')).toHaveText('0 - 12,000');

    // Set back to 10 and verify reload persistence and season isolation
    await extraInput.fill('10');
    await expect(page.locator('#planned-total-range')).toHaveText('0 - 7,600');

    await page.locator('#season-selector').selectOption('2026_q4_cygnus');
    await expect(page.locator('#extra-bounty-panel')).toHaveCount(0);

    await page.reload();
    await page.locator('#season-selector').selectOption('2027_q1_argo');
    await expect(page.locator('#input-extra-bounty-days')).toHaveValue('10');
    await expect(page.locator('#planned-total-range')).toHaveText('0 - 7,600');

    // Clear resets to 0 and collapses the panel
    await page.locator('#btn-reset-extra-bounties').click();
    await expect(page.locator('#extra-bounty-panel')).toHaveCount(0);
    await expect(page.locator('#planned-total-range')).toHaveText('0 - 7,200');
  });

  test('should automatically switch active season from Cygnus to Argo when Crystal Horizon ends', async ({ page }) => {
    // 1. Just before Crystal Horizon ends (2026-12-21T18:00:00Z): still Cygnus
    await mockBrowserDate(page, '2026-12-21T17:59:00Z');
    await page.goto('http://localhost:8001/?lang=en');
    await page.evaluate(() => localStorage.clear());
    await page.goto('http://localhost:8001/?lang=en');

    await expect(page.locator('#season-selector')).toHaveValue('2026_q4_cygnus');
    await expect(page.locator('#page-title')).toHaveText('CYGNUS SEASON PLANNER');

    // 2. Right after Crystal Horizon ends: automatically opens Argo
    const pageAfter = await page.context().newPage();
    await pageAfter.addInitScript(() => {
      delete window.navigator.__proto__.serviceWorker;
    });
    await mockBrowserDate(pageAfter, '2026-12-21T18:00:01Z');
    await pageAfter.goto('http://localhost:8001/?lang=en');

    await expect(pageAfter.locator('#season-selector')).toHaveValue('2027_q1_argo');
    await expect(pageAfter.locator('#page-title')).toHaveText('ARGO SEASON PLANNER');

    // User can still switch back to Cygnus manually
    await pageAfter.locator('#season-selector').selectOption('2026_q4_cygnus');
    await expect(pageAfter.locator('#page-title')).toHaveText('CYGNUS SEASON PLANNER');
  });
});
