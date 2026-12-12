import { expect, test } from "@playwright/test";

test("mobile menu opens, navigates and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("mobile-menu-button").click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Travel Essentials" }).click();
  await expect(page).toHaveURL(/\/essentials$/);
  await expect(menu).toHaveCount(0);
});

test("mobile menu closes with Escape", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("mobile-menu-button").click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Menu" })).toHaveCount(0);
});

test("touch targets in the header are at least 44px", async ({ page }) => {
  await page.goto("/");
  for (const id of ["mobile-menu-button", "language-button"]) {
    const box = await page.getByTestId(id).locator("visible=true").first().boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});
