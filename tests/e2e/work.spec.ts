import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const slugs = ["netsentinel", "omar", "prism", "bare-metal-edge"];
const routes = ["/work/", ...slugs.map((s) => "/work/" + s + "/")];
const dir = "review-artifacts/case-studies/";
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test("Portfolio at " + width, async ({ page, baseURL }) => {
    test.setTimeout(100000);
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) => errors.push(r.url()));
    page.on("response", (r) => {
      if (r.status() >= 400 || !r.url().startsWith(baseURL!))
        errors.push(r.url());
    });
    const titles = new Set(),
      descriptions = new Set();
    for (const [i, path] of routes.entries()) {
      expect((await page.goto(path))?.ok()).toBeTruthy();
      await page.evaluate(() => document.fonts.ready);
      const canonical = "https://omartawad.github.io" + path;
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
        "href",
        canonical,
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        "content",
        canonical,
      );
      const title = await page.title(),
        desc = await page
          .locator("meta[name=description]")
          .getAttribute("content");
      expect(desc?.length).toBeGreaterThan(40);
      titles.add(title);
      descriptions.add(desc);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        "content",
        title,
      );
      await expect(
        page.locator('meta[property="og:description"]'),
      ).toHaveAttribute("content", desc!);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("figure figcaption")).toHaveCount(i ? 1 : 4);
      await expect(page.locator("figure .caption")).toHaveCount(i ? 1 : 4);
      await expect(page.locator("main")).not.toContainText(
        /TBD|Lorem ipsum|BF16|\d+%|CV-reported/,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBe(0);
      if (width === 390 || width === 1440) {
        const name = slugs[i - 1] ?? "index";
        const file = (view: string) =>
          dir + name + "-" + view + "-" + width + ".png";
        await page.screenshot({ path: file("hero") });
        await page.screenshot({ path: file("full"), fullPage: true });
        if (i) {
          await page.locator("figure").screenshot({ path: file("figure") });
          await page
            .locator(".case-nav")
            .screenshot({ path: file("navigation") });
        }
      }
      expect(
        (await new AxeBuilder({ page }).analyze()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => n.target),
        ]),
      ).toEqual([]);
      const link = page.locator("main .case-link").first();
      await link.focus();
      await expect(link).toHaveCSS("outline-style", "solid");
      if (i === 1) {
        await page.getByRole("button", { name: "Next", exact: true }).click();
        await expect(page.locator(".stage:visible")).toContainText(
          "Feature processing",
        );
      }
    }
    expect(titles.size).toBe(5);
    expect(descriptions.size).toBe(5);
    expect(errors).toEqual([]);
  });
}
test.describe("Static work links", () => {
  test.use({ javaScriptEnabled: false });
  test("sitemap and round trip", async ({ page, request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/", "/experience/", ...routes])
      expect(xml).toContain(
        "<loc>https://omartawad.github.io" + path + "</loc>",
      );
    expect(xml).not.toMatch(/design-lab|404/);
    await page.goto("/");
    await expect(page.locator(".study-link")).toHaveCount(3);
    await page.locator("#links a").first().click();
    await expect(page).toHaveURL(/\/work\/$/);
    for (const [i, slug] of slugs.entries()) {
      await page.locator(".entry a").nth(i).click();
      expect(new URL(page.url()).pathname).toBe("/work/" + slug + "/");
      await page.reload();
      await expect(page.locator(".chapter")).toHaveCount(3);
      if (i === 0) await expect(page.locator(".stage:visible")).toHaveCount(5);
      await page.locator(".case-nav a").last().click();
      expect(new URL(page.url()).pathname).toBe(routes[1 + ((i + 1) % 4)]);
      await page.locator(".study > a").click();
      await expect(page).toHaveURL(/\/work\/$/);
    }
  });
});
