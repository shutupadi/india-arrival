import { expect, test } from "@playwright/test";

test("switching language keeps the current page and query", async ({ page }) => {
  await page.goto("/purpose/medical?ref=test");
  await page.getByTestId("language-button").first().click();
  await page.getByTestId("language-option-de").click();
  await expect(page).toHaveURL(/\/de\/purpose\/medical\?ref=test$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Medizinische Behandlung");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
});

test("the chosen language is remembered", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("language-button").first().click();
  await page.getByTestId("language-option-fr").click();
  await expect(page).toHaveURL(/\/fr$/);
  await page.goto("/safety");
  await expect(page).toHaveURL(/\/fr\/safety$/);
  // Switching back to English sticks too.
  await page.getByTestId("language-button").first().click();
  await page.getByTestId("language-option-en").click();
  await expect(page).toHaveURL(/\/safety$/);
  await page.goto("/explore");
  await expect(page).toHaveURL(/\/explore$/);
});

test("Arabic renders right-to-left with English fallback for untranslated text", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("الهند، بكل بساطة.");
  // FAQ is not translated yet and falls back to English.
  await expect(page.getByText("Frequently asked questions")).toBeVisible();
});

test("language menu shows native names and honest translation status", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("language-button").first().click();
  await expect(page.getByTestId("language-option-ja")).toContainText("日本語");
  await expect(page.getByTestId("language-option-ja")).toContainText("English for now");
  await expect(page.getByTestId("language-option-en")).toContainText("Fully translated");
  await expect(page.getByTestId("language-option-de")).toContainText("% translated");
});

test("browser language is suggested, not forced", async ({ browser }) => {
  const context = await browser.newContext({ locale: "es-ES" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  const banner = page.getByTestId("language-suggestion");
  await expect(banner).toContainText("Español");
  await banner.getByRole("button", { name: "No, thanks" }).click();
  await expect(banner).toHaveCount(0);
  await page.reload();
  await expect(page.getByTestId("language-suggestion")).toHaveCount(0);
  await context.close();
});

test("partially translated languages are not indexed", async ({ page }) => {
  await page.goto("/de");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index, follow/);
});

test("language grid opens as a dialog and closes with Escape", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("language-button").first().click();
  const dialog = page.getByRole("dialog", { name: "Choose a language" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTestId("language-save")).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("unticking 'save my preference' does not remember the language", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("language-button").first().click();
  await page.getByTestId("language-save").uncheck();
  await page.getByTestId("language-option-es").click();
  await expect(page).toHaveURL(/\/es$/);
  await page.goto("/safety");
  await expect(page).toHaveURL(/\/safety$/);
});
