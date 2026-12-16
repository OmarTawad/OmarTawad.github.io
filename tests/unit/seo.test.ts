import { expect, it } from "vitest";
import { metadata } from "../../src/lib/seo";
const site = new URL("https://omartawad.github.io/");
const page = {
  title: "Education",
  description: "Background",
  path: "/experience/",
} as const;
it("preserves the public path and defaults social fields", () => {
  expect(metadata(page, site)).toEqual({
    canonical: "https://omartawad.github.io/experience/",
    ogTitle: page.title,
    ogDescription: page.description,
  });
});
it("rejects external or fragment canonical paths", () => {
  expect(() => metadata({ ...page, path: "//example.org/" }, site)).toThrow();
  expect(() => metadata({ ...page, path: "/#contact" }, site)).toThrow();
});
