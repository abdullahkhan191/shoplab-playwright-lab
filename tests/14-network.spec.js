const { test, expect } = require('@playwright/test');

test('observe real response', async ({ page }) => {
  await page.route('**/api/products', r => r.continue());
  const pending = page.waitForResponse(r => r.url().endsWith('/api/products'));
  await page.goto('/');
  const response = await pending;
  expect(response.status()).toBe(200);
  expect(await response.json()).toHaveLength(3);
});

test('network failure', async ({ page }) => {
  await page.route('**/api/products', r => r.abort());
  await page.goto('/');
  await expect(page.locator('#status')).toHaveText('Unable to load products');
});

// Lab activity: the same loading test with two different delays.
for (const delay of [1500, 3000]) {
  test(`loading state with a ${delay} ms mocked delay`, async ({ page }) => {
    await page.route('**/api/products', async route => {
      await new Promise(resolve => setTimeout(resolve, delay));
      await route.fulfill({ json: [{ id: 9, name: 'Mock Tablet', price: 9000 }] });
    });
    await page.goto('/');
    await expect(page.locator('#status')).toHaveText('Loading products...');
    await expect(page.getByText('Mock Tablet')).toBeVisible();
  });
}
