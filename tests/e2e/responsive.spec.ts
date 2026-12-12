import { expect, test } from "@playwright/test";

const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920];
const PAGES = ["/", "/explore", "/explore/agra", "/essentials", "/safety", "/purpose/education", "/ar"];

for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of PAGES) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}
