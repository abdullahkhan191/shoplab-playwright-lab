const { test, expect } = require('@playwright/test');

test('search to checkout @e2e', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Search products').fill('Mouse');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.locator('.product')).toHaveCount(1);
  await page.locator('.product').getByRole('button', { name: 'Add to cart' }).click();
  await page.getByLabel('Quantity').fill('2');
  await page.getByText('Update cart', { exact: true }).click();
  await expect(page.locator('#total')).toHaveText('Rs. 3,000');
  await page.getByText('Checkout', { exact: true }).click();
  await expect(page.locator('#order')).toHaveText('Demo order confirmed');
});
