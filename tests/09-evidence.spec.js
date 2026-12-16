const { test, expect } = require('@playwright/test');

test('capture test evidence', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(page.locator('.product')).toHaveCount(3);
  await page.screenshot({ path: testInfo.outputPath('homepage.png'), fullPage: true });
  await page.locator('#cart').screenshot({ path: testInfo.outputPath('cart.png') });
});
