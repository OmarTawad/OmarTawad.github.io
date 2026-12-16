import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4322";
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30000,
  use: { baseURL },
  webServer: {
    command: "npm run preview -- --port 4322",
    url: baseURL,
    timeout: 60000,
    reuseExistingServer: false,
  },
});
