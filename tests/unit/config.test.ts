import { expect, it } from "vitest";
import config from "../../astro.config.mjs";
it("builds for the user Pages origin without a project prefix", () => {
  expect(new URL(config.base!, config.site).href).toBe(
    "https://omartawad.github.io/",
  );
  expect(config.base).toBe("/");
});
it("produces static pages without a server adapter", () => {
  expect(config.output).toBe("static");
  expect(config.adapter).toBeUndefined();
});
