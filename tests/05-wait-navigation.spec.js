const { test, expect } = require('@playwright/test');

test('wait for products and navigate', async ({ page }) => {
  const ready = page.waitForResponse(r =>
    r.url().endsWith('/api/products') && r.status() === 200);
  await page.goto('/');
  await ready;
  await expect(page.locator('.product').first()).toBeVisible();
  await page.getByRole('link', { name: 'Help', exact: true }).click();
  await page.waitForURL('**/help');
  await expect(page).toHaveURL(/\/help$/);
  await expect(page).toHaveTitle('ShopLab Help');
  await page.goBack();
  await expect(page).toHaveTitle('ShopLab');
  await page.goForward();
  await expect(page).toHaveTitle('ShopLab Help');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Help' })).toBeVisible();
});

// Lab activity
test('account page asks a visitor to log in', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Account' }).click();
  await expect(page).toHaveURL(/\/accounts$/);
  await expect(page.locator('#account')).toHaveText('Please log in');
});
