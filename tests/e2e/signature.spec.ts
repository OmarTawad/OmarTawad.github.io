import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test.describe("Interactive work at " + width, () => {
    test.use({
      viewport: { width, height: width < 768 ? 844 : 900 },
      hasTouch: width < 768,
      isMobile: width < 768,
    });
    test("stable walkthrough, keyboard and motion preference", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("requestfailed", (r) => errors.push(r.url()));
      await page.goto("/");
      await expect(page.locator("astro-island")).toHaveCount(0);
      await expect(page.locator(".filaments ellipse")).toHaveCount(156);
      const walk = page.locator(".walk");
      const next = walk.getByRole("button", { name: "Next" });
      const reset = walk.getByRole("button", { name: "Reset" });
      const previous = walk.getByRole("button", { name: "Previous" });
      const active = walk.locator(".stage[aria-hidden=false]");
      await expect(previous).toBeDisabled();
      await walk.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await next.focus();
      await expect(next).toHaveCSS("outline-style", "solid");
      const height = await walk.evaluate((el) => el.clientHeight);
      const y = await page.evaluate(() => scrollY);
      for (const [i, title] of [
        "Network traffic",
        "Feature processing",
        "Expert routing",
        "Specialist analysis",
        "Detection output",
      ].entries()) {
        if (i) await page.keyboard.press("Enter");
        await expect(active).toContainText(title);
        await expect(
          page.locator(".selected[data-step]").first(),
        ).toHaveAttribute("data-step", String(i + 1));
        await expect(next).toBeFocused();
        expect(await walk.evaluate((el) => el.clientHeight)).toBe(height);
        expect(await page.evaluate(() => scrollY)).toBe(y);
      }
      await expect(next).toBeDisabled();
      await page.emulateMedia({ reducedMotion: "reduce" });
      if (width < 768) await previous.tap();
      else await previous.click();
      await expect(active).toContainText("Specialist analysis");
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await expect(reset).toHaveCSS("transition-property", "border-color");
      await reset.click();
      await expect(active).toContainText("Network traffic");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBe(0);
      if (width === 390 || width === 1440)
        expect(
          (await new AxeBuilder({ page }).analyze()).violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]),
        ).toEqual([]);
      if (width < 768) {
        await page.evaluate(() => scrollTo(0, 0));
        const menu = page.locator(".trigger");
        for (let i = 0; i < 3; i++) {
          await menu.tap();
          await expect(page.locator("#links")).toBeVisible();
          await menu.tap();
          await expect(page.locator("#links")).toBeHidden();
        }
      }
      expect(errors).toEqual([]);
    });
  });
}
test.describe("Walkthrough fallback", () => {
  test.use({ javaScriptEnabled: false });
  test("every stage available without script", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".stage:visible")).toHaveCount(5);
    await expect(page.locator(".steps")).toBeHidden();
  });
});
