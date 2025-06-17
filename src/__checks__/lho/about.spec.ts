import { test, expect, Page } from "@playwright/test";

let page: Page;

test.describe("about", () => {
  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto("/about");
  });

  test("should render correctly", async () => {
    await expect(page.locator("[data-testid='AboutPage-intro']")).toBeVisible();
    await expect(page.locator("a[href='/static/cv.pdf']")).toBeVisible();
  });
});
