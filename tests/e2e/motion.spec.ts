import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  const mobile = width < 768;
  test.describe("Motion at " + width, () => {
    test.use({
      viewport: { width, height: mobile ? 844 : 900 },
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: "no-preference",
    });
    test("entrance, anchors and disclosures", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      page.on("requestfailed", (r) => errors.push(r.url()));
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await page.goto("/");
      const root = page.locator("html");
      const explore = page.locator('.hero a[href="#work"]');
      await expect(explore).toBeEnabled();
      if (width >= 1024) await expect(root).toHaveClass(/\blenis\b/);
      else await expect(root).not.toHaveClass(/\blenis\b/);
      if (mobile) {
        const menu = page.locator(".trigger");
        await menu.tap();
        await expect(menu).toHaveAttribute("aria-expanded", "true");
        await menu.tap();
      }
      await explore.click();
      await expect(page.locator("#work h2")).toBeInViewport();
      for (const project of await page.locator(".project").all()) {
        const summary = project.locator("summary");
        await summary.click();
        await expect(project.locator("details p")).toBeVisible();
        await expect
          .poll(() =>
            project
              .locator("[data-step]")
              .evaluateAll((nodes) =>
                nodes.some(
                  (n) => parseFloat(getComputedStyle(n).strokeWidth) > 3,
                ),
              ),
          )
          .toBeTruthy();
        await summary.click();
        await expect(project.locator("details")).not.toHaveAttribute(
          "open",
          "",
        );
      }
      await page.locator("#journey").scrollIntoViewIfNeeded();
      if (width >= 1024)
        await expect
          .poll(() =>
            page
              .locator(".progress-rule")
              .evaluate((e) => e.getBoundingClientRect().height),
          )
          .toBeGreaterThan(10);
      await page.getByRole("link", { name: "Back to top" }).click();
      await expect(page.locator("#top")).toBeInViewport();
      await page.goBack();
      await expect(page).toHaveURL(/#work$/);
      await page.goForward();
      await expect(page).toHaveURL(/#top$/);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBe(0);
      if (width === 1440 || width === 390)
        expect(
          (await new AxeBuilder({ page }).analyze()).violations.map(
            (v) => v.id,
          ),
        ).toEqual([]);
      expect(errors).toEqual([]);
    });
  });
}
test("wheel ownership, keyboard, preference and page lifecycle", async ({
  page,
}) => {
  await page.goto("/");
  const root = page.locator("html");
  const cd = await page.context().newCDPSession(page);
  const { result } = await cd.send("Runtime.evaluate", {
    expression: "window",
  });
  const wheelOwners = async () =>
    (
      await cd.send("DOMDebugger.getEventListeners", {
        objectId: result.objectId!,
      })
    ).listeners.filter((l) => l.type === "wheel" && !l.passive).length;
  const wheel = async () => {
    await page.mouse.wheel(0, 400);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(400);
    // A rounded pixel position can precede the last smooth-scroll frame.
    await expect(root).not.toHaveClass(/lenis-scrolling/);
    await page.keyboard.press("End");
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollHeight - innerHeight - scrollY,
        ),
      )
      .toBeLessThan(1);
    await expect(root).not.toHaveClass(/lenis-scrolling/);
    await page.keyboard.press("Home");
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(root).not.toHaveClass(/lenis-scrolling/);
  };
  await expect(root).toHaveClass(/lenis/);
  await page.evaluate(() => {
    for (let i = 0; i < 3; i++)
      window.dispatchEvent(new PageTransitionEvent("pageshow"));
  });
  expect(await wheelOwners()).toBe(1);
  await wheel();
  for (let i = 0; i < 2; i++) {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(root).not.toHaveClass(/lenis/);
    await expect(page.locator(".filaments")).toHaveCSS("transform", "none");
    await expect(page.locator(".signal").first()).not.toHaveAttribute(
      "transform",
      /.+/,
    );
    await expect(page.locator(".timeline .progress-rule")).toHaveCSS(
      "transform",
      "matrix(1, 0, 0, 0, 0, 0)",
    );
    expect(await wheelOwners()).toBe(0);
    await wheel();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(root).toHaveClass(/lenis/);
  }
  expect(await wheelOwners()).toBe(1);
  await page.keyboard.press("PageDown");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(600);
  await page.keyboard.press("PageUp");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.evaluate(() =>
    window.dispatchEvent(new PageTransitionEvent("pagehide")),
  );
  await expect(root).not.toHaveClass(/lenis/);
  await wheel();
});
test("failed optional scripts leave native page", async ({ page }) => {
  await page.route("**/controller.*.js", (route) => route.abort());
  await page.goto("/");
  await page.locator(".hero a").first().click();
  await expect(page.locator("#work h2")).toBeInViewport();
  await page.locator(".steps button").last().click();
  await expect(page.locator(".stage:visible")).toContainText(
    "Feature processing",
  );
  await page.locator("summary").first().click();
  await expect(page.locator("details p").first()).toBeVisible();
});
