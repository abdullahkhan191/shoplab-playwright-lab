const { test, expect } = require('@playwright/test');

test('recorded cart search', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Search products').fill('Mouse');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator('.product').filter({ hasText: 'Mouse' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('#count')).toHaveText('1');
});
