import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Agra guide shows sourced facts, official prices and verification date", async ({ page }) => {
  await page.goto("/explore/agra");
  await expect(page.getByRole("heading", { level: 1, name: "Agra" })).toBeVisible();
  await expect(page.getByTestId("draft-notice")).toBeVisible();
  const taj = page.locator("#taj-mahal");
  await expect(taj.getByText("Closed on Fridays")).toBeVisible();
  await expect(taj.getByText("₹1,100")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sources" })).toBeVisible();
  await expect(page.getByTestId("last-verified")).toContainText("Last verified");
  // Every footnote points at a source on the page.
  const refs = await page.locator('sup a[href^="#source-"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
  expect(refs.length).toBeGreaterThan(5);
  for (const href of new Set(refs)) await expect(page.locator(href)).toHaveCount(1);
});

test("prices show an approximate conversion in the chosen currency", async ({ page }) => {
  await page.goto("/essentials");
  await page.getByTestId("currency-converter").getByTestId("currency-button").click();
  await page.getByTestId("currency-option-EUR").click();
  await page.goto("/explore/agra");
  await expect(page.locator("#taj-mahal").getByTestId("price-converted").first()).toContainText("€");
});

test("Delhi guide shows the temporary Biennale ticketing notice", async ({ page }) => {
  await page.goto("/explore/delhi");
  await expect(page.getByTestId("notices")).toContainText("India Biennale pass");
});

test("guides under review are not indexed", async ({ page }) => {
  await page.goto("/explore/jaipur");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test("saving a place adds it to My Trips and survives a refresh", async ({ page }) => {
  await page.goto("/explore/agra");
  await page.getByTestId("save-agra-taj-mahal").click();
  await expect(page.getByTestId("save-agra-taj-mahal")).toHaveAttribute("aria-pressed", "true");
  await page.goto("/trips");
  await expect(page.getByTestId("saved-places")).toContainText("Taj Mahal");
  await page.reload();
  await page.getByRole("button", { name: "Remove Taj Mahal" }).click();
  await expect(page.getByText("Places you save from destination guides will appear here.")).toBeVisible();
});

test("explore filters by interest and month and links to guides", async ({ page }) => {
  await page.goto("/explore");
  await page.getByTestId("filter-guides").check();
  await expect(page.getByTestId("destination-list").getByRole("listitem")).toHaveCount(3);
  await page.getByTestId("filter-month").selectOption("6");
  await expect(page.getByText("No destinations match", { exact: true })).toBeVisible();
  await page.getByTestId("filter-month").selectOption("12");
  await page.getByTestId("guide-jaipur").click();
  await expect(page).toHaveURL(/\/explore\/jaipur$/);
});

test("unknown destination returns 404", async ({ page }) => {
  const res = await page.goto("/explore/atlantis");
  expect(res?.status()).toBe(404);
});

test("no serious accessibility violations on a guide", async ({ page }) => {
  await page.goto("/explore/agra");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
});
