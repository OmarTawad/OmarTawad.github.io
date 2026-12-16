import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [1440, 390, 360, 768, 1024, 1920]) {
  test("Homepage review " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 950 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".record")).toContainText("Magna Cum Laude");
    await expect(page.locator("#research small")).toHaveCount(4);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBe(0);
    expect(
      (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
    ).toEqual([]);
    if (width === 390 || width === 1440) {
      const file = (name: string) =>
        "review-artifacts/homepage/" + name + "-" + width + ".png";
      await page.screenshot({ path: file("full"), fullPage: true });
      for (const [name, selector] of Object.entries({
        hero: ".hero",
        credibility: ".record",
        featured: ".showcase>.project",
        secondary: ".pair",
        journey: "#journey",
        expertise: "#expertise",
        research: "#research",
        about: "#about",
        contact: "footer",
      })) {
        await page.locator(selector).screenshot({ path: file(name) });
      }
    }
  });
}
