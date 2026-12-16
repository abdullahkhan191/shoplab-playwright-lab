const { test, expect } = require('@playwright/test');

test('mock product list', async ({ page }) => {
  await page.route('**/api/products', route =>
    route.fulfill({ status: 200, json: [{ id: 9, name: 'Mock Tablet', price: 9000 }] }));
  await page.goto('/');
  await expect(page.getByText('Mock Tablet')).toBeVisible();
  await expect(page.locator('.product')).toHaveCount(1);
});

test('mock empty list', async ({ page }) => {
  await page.route('**/api/products', route => route.fulfill({ status: 200, json: [] }));
  await page.goto('/');
  await expect(page.locator('#status')).toHaveText('No products found');
});

test('mock server error', async ({ page }) => {
  await page.route('**/api/products', route =>
    route.fulfill({ status: 500, json: { message: 'Server error' } }));
  await page.goto('/');
  await expect(page.locator('#status')).toHaveText('Unable to load products');
});

// Lab activity
for (const status of [404, 401]) {
  test(`mock ${status} response`, async ({ page }) => {
    await page.route('**/api/products', route =>
      route.fulfill({ status, json: { message: 'Mocked error' } }));
    await page.goto('/');
    await expect(page.locator('#status')).toHaveText('Unable to load products');
    await expect(page.locator('.product')).toHaveCount(0);
  });
}
