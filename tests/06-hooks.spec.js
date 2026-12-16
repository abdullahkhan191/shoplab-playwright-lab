const { test, expect } = require('@playwright/test');

test.describe('ShopLab smoke suite', () => {
  test.beforeAll(() => console.log('Suite starts'));
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('homepage @smoke', async ({ page }) => {
    await expect(page).toHaveTitle('ShopLab');
  });

  test('search @regression', async ({ page }) => {
    await page.getByPlaceholder('Search products').fill('Mouse');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.locator('.product')).toContainText('Mouse');
  });

  // Lab activity
  test('search for a missing product @negative', async ({ page }) => {
    await page.getByPlaceholder('Search products').fill('Camera');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.locator('#status')).toHaveText('No products found');
  });

  test.afterEach(async ({ page }, testInfo) => {
    await page.screenshot({ path: testInfo.outputPath('finish.png') });
  });
  test.afterAll(() => console.log('Suite ends'));
});
