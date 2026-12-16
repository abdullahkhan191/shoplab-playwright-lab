const { test, expect } = require('@playwright/test');

test('search and filter products', async ({ page }) => {
  await page.goto('/');
  const search = page.getByPlaceholder('Search products');
  await search.fill('Mouse');
  await search.press('Enter');
  await expect(page.locator('.product')).toHaveCount(1);
  await expect(page.locator('.product')).toContainText('Mouse');
  await search.clear();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByLabel('Under Rs. 5,000').check();
  await expect(page.locator('.product')).toHaveCount(2);
  await page.getByLabel('Sort').selectOption({ label: 'Price: Low to High' });
  await expect(page.locator('.product').first()).toContainText('Mouse');
  await page.getByText('Special offer').hover();
  await page.getByLabel('Under Rs. 5,000').uncheck();
  await expect(page.locator('.product')).toHaveCount(3);
});

// Lab activity
test('unknown product shows "No products found"', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Search products').fill('Camera');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.locator('.product')).toHaveCount(0);
  await expect(page.locator('#status')).toHaveText('No products found');
});

test('double-click on the offer text changes nothing', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.product')).toHaveCount(3);
  await page.getByText('Special offer').dblclick();
  // The app has no double-click behaviour, so the page must stay as it was.
  await expect(page).toHaveURL('/');
  await expect(page.locator('.product')).toHaveCount(3);
  await expect(page.locator('#count')).toHaveText('0');
});
