/**
 * Reusable UI helper functions for Playwright tests.
 */

/**
 * Wait until the page has finished loading network activity.
 * @param {import('@playwright/test').Page} page
 */
export async function waitForPageToLoad(page) {
  await page.waitForLoadState("networkidle");
}
