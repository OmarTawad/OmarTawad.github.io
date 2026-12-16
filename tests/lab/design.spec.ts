import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const output = "review-artifacts/";
for (const width of [1440, 390, 360, 768, 1024, 1920]) {
  test("Design lab at " + width, async ({ page }) => {
    const failures: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") failures.push(m.text());
    });
    page.on("pageerror", (e) => failures.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) failures.push(r.url());
    });
    page.on("requestfailed", (r) => failures.push(r.url()));
    const mobile = width < 768;
    const capture = width === 1440 || width === 390;
    await page.setViewportSize({ width, height: mobile ? 844 : 950 });
    for (const letter of ["A", "B", "C"]) {
      if (letter === "A") await page.goto("/design-lab/?hero=A");
      else
        await page
          .getByRole("link", { name: new RegExp("^" + letter + " ") })
          .click();
      await expect(page.locator(".hero")).toHaveClass(new RegExp(letter + "$"));
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() =>
          Array.from(document.fonts)
            .filter((f) => f.status === "loaded")
            .map((f) => f.family)
            .sort(),
        ),
      ).toEqual(["Geist", "JetBrains"]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBe(0);
      expect(
        await page
          .locator(".action")
          .first()
          .evaluate((el) => getComputedStyle(el).transitionDuration),
      ).toBe("0s");
      await expect(page.locator("h1")).toBeInViewport();
      expect
        .soft(
          await page
            .locator("a:visible:not(.skip),button:visible,summary:visible")
            .evaluateAll((els) =>
              els
                .filter(
                  (el) =>
                    el.getBoundingClientRect().height < 44 ||
                    el.getBoundingClientRect().width < 44,
                )
                .map((el) => el.textContent),
            ),
        )
        .toEqual([]);
      if (capture) {
        const violations = (await new AxeBuilder({ page }).analyze())
          .violations;
        expect
          .soft(violations.map((v) => [v.id, v.nodes.map((n) => n.target)]))
          .toEqual([]);
        await page.screenshot({ path: output + letter + "-" + width + ".png" });
        if (letter === "C")
          await page.screenshot({
            path: output + "full-" + width + ".png",
            fullPage: true,
          });
      }
    }
    const trigger = page.locator(".trigger");
    if (mobile) {
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Tab");
      await expect(page.locator("#links a").first()).toBeFocused();
      if (width === 390) await page.screenshot({ path: output + "menu.png" });
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await trigger.click();
    }
    await page.locator('#links a[href="#about"]').click();
    await expect(page).toHaveURL(/#about$/);
    for (const id of ["work", "experience"]) {
      const button = page.locator('.hero a[href="#' + id + '"]');
      await button.click();
      await expect(page).toHaveURL(new RegExp("#" + id + "$"));
      await expect(page.locator("#" + id + " h2")).toBeInViewport();
    }
    const plain = page.locator("#plain");
    await plain.check();
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page.locator(".stage[aria-hidden=false]")).toContainText(
      "Feature processing",
    );
    await plain.uncheck();
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await page.locator("summary").first().click();
    await expect(page.locator("details").first()).toHaveAttribute("open", "");
    const focus = page.locator("#states + .actions a").first();
    await focus.focus();
    await page.keyboard.press("Tab");
    await expect(page.locator("#states + .actions a").nth(1)).toHaveCSS(
      "outline-style",
      "solid",
    );
    if (width === 1440)
      await page
        .locator("#system .actions")
        .first()
        .locator("..")
        .evaluate((el) => el.querySelector("#states")?.scrollIntoView());
    if (width === 1440) await page.screenshot({ path: output + "states.png" });
    expect(failures).toEqual([]);
  });
}
