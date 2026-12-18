import { defineConfig } from 'playwright/test';

const port = process.env.CC_QA_PORT || '4317';
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: '.',
  workers: 1,
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: '.qa/results.json' }],
    ['html', { outputFolder: '.qa/html', open: 'never' }],
  ],
  outputDir: '.qa/results',
  use: {
    baseURL,
    browserName: 'chromium',
    channel: process.env.CC_QA_BROWSER_CHANNEL || undefined,
    locale: 'en-US',
    timezoneId: 'Europe/Bratislava',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node fixtures/server.cjs',
    url: `${baseURL}/auth/mode`,
    reuseExistingServer: false,
    stdout: 'ignore',
    env: { PORT: port },
  },
  projects: [
    { name: 'ui', testMatch: '**/ui/*.spec.ts' },
    { name: 'api', testMatch: '**/api/*.spec.ts' },
  ],
});
