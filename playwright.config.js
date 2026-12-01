import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('@playwright/test').PlaywrightTestConfig} */
export default {
  testDir: __dirname,
  testMatch: 'record-demo.spec.js',
  timeout: 120_000,
  workers: 1,
  use: {
    viewport: { width: 1280, height: 720 },
    video: {
      mode: 'on',
      size: { width: 1280, height: 720 },
    },
    launchOptions: {
      headless: true,
    },
  },
  outputDir: path.join(__dirname, 'recordings', 'test-results'),
};