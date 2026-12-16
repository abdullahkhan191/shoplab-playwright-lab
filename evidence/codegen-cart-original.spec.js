import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://127.0.0.1:3000/');
  await page.getByRole('searchbox', { name: 'Search products' }).click();
  await page.getByRole('searchbox', { name: 'Search products' }).fill('Mouse');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
});