// spec: specs/shoplab-plan.md
// seed: tests/20-seed.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Search and cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  const addMouse = page => page.getByRole('article')
    .filter({ hasText: 'Mouse' })
    .getByRole('button', { name: 'Add to cart' }).click();

  const setQuantity = async (page, value) => {
    await page.getByRole('spinbutton', { name: 'Quantity' }).fill(value);
    await page.getByRole('button', { name: 'Update cart' }).click();
  };

  test('search for an existing product', async ({ page }) => {
    await page.getByRole('searchbox', { name: 'Search products' }).fill('Mouse');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByRole('article')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Mouse' })).toBeVisible();
  });

  test('empty search shows every product', async ({ page }) => {
    const box = page.getByRole('searchbox', { name: 'Search products' });
    await box.fill('Mouse');
    await page.getByRole('button', { name: 'Search' }).click();
    await box.clear();
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByRole('article')).toHaveCount(3);
  });

  test('quantity 5 is accepted (upper boundary)', async ({ page }) => {
    await addMouse(page);
    await setQuantity(page, '5');
    await expect(page.locator('#count')).toHaveText('5');
    await expect(page.locator('#total')).toHaveText('Rs. 7,500');
  });

  test('quantity 6 is rejected (above upper boundary)', async ({ page }) => {
    await addMouse(page);
    await setQuantity(page, '6');
    await expect(page.getByRole('alert')).toHaveText('Quantity must be a whole number from 1 to 5');
    await expect(page.locator('#total')).toHaveText('Rs. 1,500');
  });

  test('quantity 0 is rejected (below lower boundary)', async ({ page }) => {
    await addMouse(page);
    await setQuantity(page, '0');
    await expect(page.getByRole('alert')).toHaveText('Quantity must be a whole number from 1 to 5');
    await expect(page.locator('#count')).toHaveText('1');
  });
});
