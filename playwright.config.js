import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry', // trace consultable si un test échoue
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Lance Vite avant les tests (ou réutilise celui déjà lancé)
  webServer: {
    command: 'npm run dev -- --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
})
