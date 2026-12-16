const { test, expect } = require('@playwright/test');

test('homepage opens', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('ShopLab Store');
  await expect(page.getByRole('heading', { name: 'ShopLab' })).toBeVisible();
});

// Lab activity: open the Help page and verify its heading.
test('help page shows its heading', async ({ page }) => {
  await page.goto('/help');
  await expect(page.getByRole('heading', { name: 'Help' })).toBeVisible();
});
