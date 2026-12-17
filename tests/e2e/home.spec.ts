import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const pages = [
  ["/", "Omar Awad | Cybersecurity, AI & Enterprise Technology", "Omar Awad."],
  ["/experience/", "Experience & Education | Omar Awad", "Experience."],
  ["/404.html", "Page not found | Omar Awad", "Page not found."],
] as const;
const out = "review-artifacts/site/";
for (const width of [1440, 390, 360, 768, 1024, 1920]) {
  test("Production pages at " + width, async ({ page, baseURL }) => {
    test.setTimeout(90000);
    const mobile = width < 768;
    await page.setViewportSize({ width, height: mobile ? 844 : 950 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) => errors.push(r.url()));
    page.on("response", (r) => {
      if (r.status() >= 400 || !r.url().startsWith(baseURL!))
        errors.push(r.status() + " " + r.url());
    });
    for (const [path, title, heading] of pages) {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveTitle(title);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.locator("meta[name=description]")).toHaveAttribute(
        "content",
        /\S/,
      );
      const url = "https://omartawad.github.io" + path;
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
        "href",
        url,
      );
      await expect(page.locator("meta[property='og:url']")).toHaveAttribute(
        "content",
        url,
      );
      await expect(page.locator("meta[property='og:title']")).toHaveAttribute(
        "content",
        title,
      );
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(heading);
      await expect(page.locator("h1")).toBeInViewport();
      await expect(page.locator("footer a[href^=https]")).toHaveCount(2);
      for (const href of [
        "https://github.com/OmarTawad",
        "https://www.linkedin.com/in/omartawad/",
      ])
        await expect(
          page.locator('footer a[href="' + href + '"]'),
        ).toBeVisible();
      await expect(page.locator("#links a")).toHaveText([
        "Work",
        "Experience",
        "About",
        "Contact",
      ]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBe(0);
      expect(
        await page
          .locator("a:visible:not(.skip),summary:visible,button:visible")
          .evaluateAll((els) =>
            els
              .filter(
                (el) =>
                  el.getBoundingClientRect().height < 44 ||
                  el.getBoundingClientRect().width < 44,
              )
              .map((el) => el.textContent),
          ),
      ).toEqual([]);
      expect(
        await page
          .locator(".action")
          .first()
          .evaluate((e) => getComputedStyle(e).transitionDuration),
      ).toBe("0s");
      const violations = (await new AxeBuilder({ page }).analyze()).violations;
      expect
        .soft(violations.map((v) => [v.id, v.nodes.map((n) => n.target)]))
        .toEqual([]);
      if (width === 1440 || width === 390) {
        const name =
          path === "/"
            ? "home"
            : path === "/experience/"
              ? "experience"
              : "404";
        await page.screenshot({ path: out + name + "-" + width + ".png" });
        if (path === "/") {
          await page.screenshot({
            path: out + "full-" + width + ".png",
            fullPage: true,
          });
          if (!mobile) {
            await page.locator("#top").screenshot({ path: out + "header.png" });
            await page
              .locator("footer")
              .screenshot({ path: out + "footer.png" });
            console.log(
              "Cold page resources",
              await page.evaluate(() =>
                [
                  ...performance.getEntriesByType("navigation"),
                  ...performance.getEntriesByType("resource"),
                ].map((e) => {
                  const r = e as PerformanceResourceTiming;
                  return [
                    new URL(r.name).pathname,
                    r.transferSize,
                    r.encodedBodySize,
                    r.decodedBodySize,
                  ];
                }),
              ),
            );
          }
        }
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.keyboard.press("Tab");
      await expect(page.locator(".skip")).toBeFocused();
      await expect(page.locator(".skip")).toHaveCSS("outline-style", "solid");
      await page.keyboard.press("Enter");
      await expect(page.locator("main")).toBeFocused();
      const trigger = page.locator(".trigger");
      if (mobile) {
        await trigger.focus();
        await page.keyboard.press("Enter");
        await expect(trigger).toHaveAttribute("aria-expanded", "true");
        await page.keyboard.press("Tab");
        await expect(page.locator("#links a").first()).toBeFocused();
        if (width === 390 && path === "/")
          await page.screenshot({ path: out + "menu.png" });
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute("aria-expanded", "false");
        await trigger.click();
      }
      await page.locator('#links a[href="#contact"]').click();
      await expect(page.locator("footer h2")).toBeInViewport();
      await page.getByRole("link", { name: "Back to top" }).click();
      await expect(page.locator("#top")).toBeInViewport();
      if (path === "/") {
        await expect(page.locator(".statement")).toBeVisible();
        await expect(page.locator(".sculpture")).toHaveAttribute(
          "aria-hidden",
          "true",
        );
        await expect(page.locator(".project")).toHaveCount(3);
        for (const id of [
          "work",
          "journey",
          "expertise",
          "research",
          "about",
          "contact",
        ])
          await expect(page.locator("#" + id + " h2")).toBeVisible();
        for (const control of await page.locator("summary").all()) {
          await control.focus();
          await page.keyboard.press("Enter");
          await expect(control.locator("+ p")).toBeVisible();
          await page.keyboard.press("Space");
        }
        await page.locator('.hero a[href="#work"]').click();
        await expect(page.locator("#work h2")).toBeInViewport();
        await page.locator(".hero a").last().click();
        await expect(page).toHaveURL(/\/experience\/$/);
        await page.reload();
        await expect(page.locator(".role").first()).toContainText(
          "Young Professionals Program",
        );
      }
    }
    expect(errors).toEqual([]);
  });
}
test.describe("Static content", () => {
  test.use({ javaScriptEnabled: false });
  test("each route works without scripts", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [path, , heading] of pages) {
      await page.goto(path);
      await expect(page.locator("main h1")).toHaveText(heading);
      await expect(page.locator("#links a").first()).toBeVisible();
      if (path === "/") {
        await expect(page.locator(".statement")).toBeVisible();
        for (const control of await page.locator("summary").all()) {
          await control.click();
          await expect(control.locator("+ p")).toBeVisible();
        }
        await expect(page.locator("main h2")).toHaveCount(5);
        await expect(page.locator("details p").first()).toBeVisible();
      }
    }
  });
});
test("local links, deep links and favicon resolve", async ({
  page,
  request,
  baseURL,
}) => {
  for (const [path] of pages) {
    await page.goto(path);
    const links = await page
      .locator("a")
      .evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
    for (const href of new Set(links)) {
      const link = new URL(href);
      if (link.origin !== baseURL) continue;
      expect([
        ...pages.map(([p]) => p),
        "/work/",
        "/work/netsentinel/",
        "/work/omar/",
        "/work/prism/",
      ]).toContain(link.pathname);
      await page.goto(href);
      if (link.hash) await expect(page.locator(link.hash)).toHaveCount(1);
    }
  }
  expect((await request.get("/favicon.svg")).status()).toBe(200);
  const missing = await request.get("/never-a-route/");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("Page not found");
});
