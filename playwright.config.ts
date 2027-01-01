import { defineConfig } from '@playwright/test'

const PORT = 5199

export default defineConfig({
  testDir: './tests',
  outputDir: './node_modules/.tmp/test-results',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}`, viewport: { width: 1440, height: 900 } },
  webServer: {
    command: `npx vite --port ${PORT} --strictPort`,
    port: PORT,
    reuseExistingServer: true,
  },
})
