import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4176/';
const landscape = { width: 915, height: 412 };

export default defineConfig({
  testDir: './tests',
  testMatch: '**/tests/*.spec.js',
  use: { baseURL, locale: 'es-ES' },
  webServer: {
    command: 'node tools/serve.mjs',
    url: `${baseURL}health`,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], viewport: landscape, screen: landscape },
    },
  ],
});
