import { defineConfig, devices } from '@playwright/test';

/**
 * E2E runs against the static Storybook build, the same artefact Vercel serves.
 * Build first: `pnpm turbo run build --filter=docs...`, then `pnpm --filter docs e2e`.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://127.0.0.1:6007', trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node e2e/serve.mjs',
    url: 'http://127.0.0.1:6007/iframe.html',
    reuseExistingServer: !process.env.CI,
  },
});
