// Written from the accessibility snapshot returned by Playwright MCP.
const { test, expect } = require('@playwright/test');

test('searching for Mouse shows exactly one product', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search products' }).fill('Mouse');
  await page.getByRole('button', { name: 'Search' }).click();
  const cards = page.getByRole('article');
  await expect(cards).toHaveCount(1);
  await expect(cards.getByRole('heading', { name: 'Mouse' })).toBeVisible();
});
