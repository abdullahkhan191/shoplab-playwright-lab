const { test, expect } = require('@playwright/test');

test('seed for agent exploration', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.product')).toHaveCount(3);
});
