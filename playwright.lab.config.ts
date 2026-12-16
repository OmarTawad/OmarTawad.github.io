import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/lab",
  workers: 1,
  timeout: 90000,
  use: { baseURL: "http://127.0.0.1:4321", reducedMotion: "reduce" },
  webServer: {
    command: "npm run dev -- --port 4321",
    url: "http://127.0.0.1:4321/design-lab/",
    reuseExistingServer: true,
    timeout: 90000,
  },
});
