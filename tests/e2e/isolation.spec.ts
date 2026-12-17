import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
test("only approved public routes and assets reach the build", async ({
  request,
}) => {
  expect((await request.get("/design-lab/")).status()).toBe(404);
  const files = readdirSync("dist", { recursive: true, encoding: "utf8" }).map(
    (p) => p.replaceAll("\\", "/"),
  );
  expect(files.filter((p) => p.endsWith(".html")).sort()).toEqual([
    "404.html",
    "experience/index.html",
    "index.html",
    "work/bare-metal-edge/index.html",
    "work/index.html",
    "work/netsentinel/index.html",
    "work/omar/index.html",
    "work/prism/index.html",
  ]);
  expect(files.filter((p) => p.endsWith(".woff2"))).toHaveLength(2);
  for (const name of files) {
    expect(name).not.toMatch(/design-lab|preview-content/);
    if (/\.(html|css|js|txt|xml)$/.test(name))
      expect(readFileSync("dist/" + name, "utf8")).not.toMatch(
        /Interaction review|Show original diagram|design-lab|Hero concepts|Development preview|CV-reported|Magna Cum Laude|3\.8\/4\.0|Security\+|SAP certifications|Vice President|IEEE · Published|ACM · Under review|\.state-Focus|Engineering foundation initialized|3\.8 \/ 4\.0/,
      );
  }
});
