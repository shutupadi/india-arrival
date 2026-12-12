import { expect, test } from "@playwright/test";

test("currency choice persists and drives the converter", async ({ page }) => {
  await page.goto("/essentials");
  const converter = page.getByTestId("currency-converter");
  await expect(converter.getByTestId("fixture-warning")).toBeVisible();
  await converter.getByTestId("currency-button").click();
  await page.getByTestId("currency-option-EUR").click();
  await converter.getByTestId("converter-amount").fill("2500");
  // Fixture: 1 USD = 85 INR = 0.9 EUR → 2500 INR ≈ 26 EUR
  await expect(converter.getByTestId("converter-result")).toContainText("26");
  await expect(converter.getByTestId("converter-result")).toContainText("€");
  await page.reload();
  await expect(page.getByTestId("currency-button").first()).toContainText("EUR");
});

test("converter validates input", async ({ page }) => {
  await page.goto("/essentials");
  const amount = page.getByTestId("converter-amount");
  await amount.fill("");
  await expect(page.getByText("Enter an amount of zero or more.")).toBeVisible();
});

test("currency survives a language switch", async ({ page }) => {
  await page.goto("/essentials");
  await page.getByTestId("currency-converter").getByTestId("currency-button").click();
  await page.getByTestId("currency-option-JPY").click();
  await page.getByTestId("language-button").first().click();
  await page.getByTestId("language-option-hi").click();
  await expect(page).toHaveURL(/\/hi\/essentials$/);
  await expect(page.getByTestId("currency-converter").getByTestId("currency-button")).toContainText("JPY");
});
