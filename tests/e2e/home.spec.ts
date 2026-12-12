import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("homepage explains the product and offers the six purposes", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "India, made simple." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What brings you to India?" })).toBeVisible();
  for (const p of ["vacation", "medical", "education", "business", "spirituality", "family"]) {
    await expect(page.getByTestId(`purpose-${p}`)).toBeVisible();
  }
  await page.getByRole("link", { name: "Plan my visit" }).click();
  await expect(page).toHaveURL(/\/plan$/);
});

test("every purpose has a working entry page", async ({ page }) => {
  for (const p of ["vacation", "medical", "education", "business", "spirituality", "family"]) {
    const res = await page.goto(`/purpose/${p}`);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Official resources" })).toBeVisible();
  }
});

test("header navigation reaches every section", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" }).first();
  for (const [name, url] of [
    ["Explore India", /\/explore$/],
    ["Plan Your Trip", /\/plan$/],
    ["Travel Essentials", /\/essentials$/],
    ["Safety", /\/safety$/],
  ] as const) {
    await nav.getByRole("link", { name }).click();
    await expect(page).toHaveURL(url);
  }
  await page.getByRole("link", { name: "My Trips" }).first().click();
  await expect(page).toHaveURL(/\/trips$/);
  await page.getByRole("link", { name: "Sign In" }).first().click();
  await expect(page).toHaveURL(/\/sign-in$/);
});

test("unknown pages show a localised 404", async ({ page }) => {
  const res = await page.goto("/fr/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "We couldn't find that page" })).toBeVisible();
});

test("safety centre shows verified emergency numbers with sources", async ({ page }) => {
  await page.goto("/safety");
  await expect(page.getByRole("link", { name: "Call 112" })).toHaveAttribute("href", "tel:112");
  await expect(page.getByText("Last verified").first()).toBeVisible();
  await expect(page.getByText("does not dispatch emergency services")).toBeVisible();
});

test("destination filter narrows the list and shows an empty state", async ({ page }) => {
  await page.goto("/explore");
  await page.getByTestId("destination-search").fill("rajasthan");
  await expect(page.getByTestId("destination-list").getByRole("listitem")).toHaveCount(3);
  await page.getByTestId("destination-search").fill("zzz");
  await expect(page.getByText("No destinations match “zzz”")).toBeVisible();
});

for (const path of ["/", "/essentials", "/safety", "/purpose/medical", "/ar"]) {
  test(`no serious accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });
}
