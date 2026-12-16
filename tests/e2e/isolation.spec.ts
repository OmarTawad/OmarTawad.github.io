import { test, expect } from "@playwright/test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
test("development lab and its preview data stay out of production", async ({
  request,
}) => {
  expect(existsSync("dist/design-lab")).toBe(false);
  expect((await request.get("/design-lab/")).status()).toBe(404);
  for (const name of readdirSync("dist", {
    recursive: true,
    encoding: "utf8",
  })) {
    expect(name).not.toMatch(/design-lab|\.woff2$/);
    if (/\.(html|css|js)$/.test(name))
      expect(readFileSync("dist/" + name, "utf8")).not.toMatch(
        /NetSentinel|OA Design Lab|Young Professionals Program|\.sculpture\s*\{/,
      );
  }
});
