/**
 * Playwright Test runner entry — same demo flow as record-demo.mjs.
 * Videos land in ./recordings/ via playwright.config.js (recordVideo dir).
 */
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PAGE_URL = `file://${path.join(__dirname, 'index.html')}`;

const S = {
  modeAll: 'button.mode-tab-btn[data-mode="all"]',
  hudSiriraj: '#hudZoomSirirajBtn',
  hudBobae: '#hudZoomBobaeBtn',
  sideSiriraj: '#sideZoomSirirajBtn',
  sideBobae: '#sideZoomBobaeBtn',
  langEn: '#sidebar .lang-switcher button[data-lang="en"]',
  simPlay: '#simPlayBtn',
  simPlayIcon: '#simPlayIcon',
  mapTileLoaded: '#map .leaflet-tile-loaded',
  mapRoutePath: '#map .leaflet-overlay-pane path',
};

async function waitForMap(page) {
  await page.waitForSelector(S.mapTileLoaded, { timeout: 30_000 });
  try {
    await page.waitForSelector(S.mapRoutePath, { timeout: 20_000 });
  } catch {
    await page.waitForTimeout(1500);
  }
}

async function clickZoom(page, hud, side) {
  const s = page.locator(side);
  if (await s.isVisible()) await s.click();
  else await page.locator(hud).click({ force: true });
}

test('record marathon planner demo', async ({ page }) => {
  test.setTimeout(120_000);

  await page.goto(PAGE_URL, { waitUntil: 'load', timeout: 60_000 });
  await waitForMap(page);

  await page.locator(S.langEn).click();
  await expect(
    page.locator('#sidebar .lang-switcher button[data-lang="en"]'),
  ).toHaveClass(/lang-btn--active/);
  await page.waitForTimeout(3000);

  await page.locator(S.modeAll).click();
  await page.waitForTimeout(3500);

  await clickZoom(page, S.hudSiriraj, S.sideSiriraj);
  await page.waitForTimeout(4500);

  await clickZoom(page, S.hudBobae, S.sideBobae);
  await page.waitForTimeout(4500);

  await page.locator(S.simPlay).click();
  await expect(page.locator(`${S.simPlayIcon}.fa-pause`)).toBeVisible();
  await page.waitForTimeout(5000);

  await page.locator(S.simPlay).click();
  await expect(page.locator(`${S.simPlayIcon}.fa-play`)).toBeVisible();
  await page.waitForTimeout(800);
});