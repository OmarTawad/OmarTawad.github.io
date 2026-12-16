import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test("static foundation at " + width, async ({ page }) => {
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") failures.push(msg.text());
    });
    page.on("requestfailed", (req) => failures.push(req.url()));
    page.on("response", (res) => {
      if (res.status() >= 400) failures.push(res.url());
    });
    await page.setViewportSize({ width, height: 720 });
    expect((await page.goto("/"))?.status()).toBe(200);
    await expect(page).toHaveTitle("Project OA. | Engineering Foundation");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("meta[name=description]")).toHaveAttribute(
      "content",
      /\S/,
    );
    const main = page.getByRole("main");
    await expect(main).toBeVisible();
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      main.getByRole("heading", { level: 1, name: "Project OA.", exact: true }),
    ).toBeInViewport();
    await expect(
      main.getByText("Engineering foundation initialized.", { exact: true }),
    ).toBeInViewport();
    await expect(main).toHaveCSS("padding-left", "24px");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(failures).toEqual([]);
  });
}
test.describe("progressive enhancement", () => {
  test.use({ javaScriptEnabled: false });
  test("content survives without scripting", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main h1")).toHaveText("Project OA.");
    await expect(
      page.getByText("Engineering foundation initialized."),
    ).toBeVisible();
  });
});
