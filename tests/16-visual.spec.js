const { test, expect } = require('@playwright/test');

test('compare cart appearance @visual', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.product')).toHaveCount(3);
  await expect(page.locator('#cart')).toHaveScreenshot('empty-cart.png', { animations: 'disabled' });
});

// Lab activity
test('compare login form appearance @visual', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.product')).toHaveCount(3);
  await expect(page.locator('#login')).toHaveScreenshot('login-form.png', { animations: 'disabled' });
});
