/**
 * Bangkok 10-District Marathon — scripted UI demo with Playwright video capture.
 *
 * Selectors match index.html (v2.0):
 *   Route modes:     button.mode-tab-btn[data-mode="all"|"mini"|"half"|"full"]
 *   Quick-zoom HUD:  #hudZoomSirirajBtn, #hudZoomBobaeBtn (lg+ viewport)
 *   Quick-zoom side: #sideZoomSirirajBtn, #sideZoomBobaeBtn (sidebar)
 *   Language:        button.lang-btn[data-lang="en"|"th"|"zh"|"ja"]
 *   Simulation:      #simPlayBtn (#simPlayIcon toggles fa-play / fa-pause)
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RECORDINGS_DIR = path.join(__dirname, 'recordings');
const PAGE_URL = `file://${path.join(__dirname, 'index.html')}`;

const SELECTORS = {
  modeAll: 'button.mode-tab-btn[data-mode="all"]',
  modeMini: 'button.mode-tab-btn[data-mode="mini"]',
  modeHalf: 'button.mode-tab-btn[data-mode="half"]',
  modeFull: 'button.mode-tab-btn[data-mode="full"]',
  hudSiriraj: '#hudZoomSirirajBtn',
  hudBobae: '#hudZoomBobaeBtn',
  sideSiriraj: '#sideZoomSirirajBtn',
  sideBobae: '#sideZoomBobaeBtn',
  langEn: '#sidebar .lang-switcher button[data-lang="en"]',
  simPlay: '#simPlayBtn',
  simPlayIcon: '#simPlayIcon',
  mapTileLoaded: '#map .leaflet-tile-loaded',
  mapRoutePath: '#map .leaflet-overlay-pane path',
  riskBuffers: '#chkRiskBuffers',
};

/** Comfortable pauses for viewers (ms). */
const PAUSE = {
  afterLoad: 3000,
  afterAllRoutes: 3500,
  afterSirirajZoom: 4500,
  afterBobaeZoom: 4500,
  afterSimSegment: 5000,
};

fs.mkdirSync(RECORDINGS_DIR, { recursive: true });

async function waitForMapReady(page) {
  await page.waitForLoadState('load');
  await page.waitForSelector(SELECTORS.mapTileLoaded, {
    timeout: 30_000,
    state: 'attached',
  });
  try {
    await page.waitForSelector(SELECTORS.mapRoutePath, { timeout: 20_000 });
  } catch {
    // Polylines may render as canvas in some Leaflet builds; brief extra wait for tiles.
    await page.waitForTimeout(1500);
  }
}

async function clickBypassZoom(page, hudSelector, sideSelector) {
  const side = page.locator(sideSelector);
  if (await side.isVisible().catch(() => false)) {
    await side.click();
    return;
  }
  // HUD pills sit under the top-right basemap stack at some widths; force if needed.
  await page.locator(hudSelector).click({ force: true });
}

async function runDemo() {
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: {
      dir: RECORDINGS_DIR,
      size: { width: 1280, height: 720 },
    },
  });

  const page = await context.newPage();

  try {
    // 1 — Open page; wait for tiles + route geometry
    await page.goto(PAGE_URL, { waitUntil: 'load', timeout: 60_000 });
    await waitForMapReady(page);

    // English UI for the whole walkthrough (default locale is Thai)
    await page.locator(SELECTORS.langEn).click();
    await page.waitForSelector(
      '#sidebar .lang-switcher button[data-lang="en"].lang-btn--active',
      { timeout: 5000 },
    );
    await page.waitForTimeout(PAUSE.afterLoad);

    // Ensure risk buffers layer stays on for bypass visualization
    const buffers = page.locator(SELECTORS.riskBuffers);
    if (!(await buffers.isChecked())) {
      await buffers.check();
    }

    // 2 — All Routes overlap comparison (default mode is "all"; click refreshes view)
    await page.locator(SELECTORS.modeAll).click();
    await page.waitForTimeout(PAUSE.afterAllRoutes);

    // 3 — Siriraj Hospital ER bypass zoom
    await clickBypassZoom(page, SELECTORS.hudSiriraj, SELECTORS.sideSiriraj);
    await page.waitForTimeout(PAUSE.afterSirirajZoom);

    // 4 — Bo Bae Market bypass zoom
    await clickBypassZoom(page, SELECTORS.hudBobae, SELECTORS.sideBobae);
    await page.waitForTimeout(PAUSE.afterBobaeZoom);

    // 5 — Simulation play, then pause
    await page.locator(SELECTORS.simPlay).click();
    await page.waitForSelector(`${SELECTORS.simPlayIcon}.fa-pause`, {
      timeout: 5000,
    });
    await page.waitForTimeout(PAUSE.afterSimSegment);

    await page.locator(SELECTORS.simPlay).click();
    await page.waitForSelector(`${SELECTORS.simPlayIcon}.fa-play`, {
      timeout: 5000,
    });
    await page.waitForTimeout(800);
  } finally {
    const video = page.video();
    await context.close();
    await browser.close();

    if (video) {
      const videoPath = await video.path();
      console.log(`\nRecording saved: ${videoPath}\n`);
      console.log(
        'All videos in this run are under:',
        RECORDINGS_DIR,
        '(Playwright names each file with a unique id; only the latest path is printed above.)\n',
      );
    }
  }
}

runDemo().catch((err) => {
  console.error(err);
  process.exit(1);
});