const { test, expect } = require('@playwright/test');

test('verify cart subtotal and removal', async ({ page }) => {
  await page.goto('/');
  const cart = page.locator('#cart');
  await expect(cart.getByText('Checkout')).toBeDisabled();
  await page.locator('.product').filter({ hasText: 'Mouse' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('#selected')).toHaveText('Mouse');
  await expect(page.locator('#count')).toHaveText('1');
  await page.getByLabel('Quantity').fill('3');
  await expect(page.getByLabel('Quantity')).toHaveValue('3');
  await page.getByText('Update cart', { exact: true }).click();
  const expected = 1500 * 3;
  await expect(page.locator('#total')).toHaveText('Rs. ' + expected.toLocaleString('en-US'));
  await expect(cart.getByText('Checkout')).toBeEnabled();
  await page.getByText('Remove item').click();
  await expect(page.locator('#count')).toHaveText('0');
  await expect(cart.getByText('Checkout')).toBeDisabled();
  await expect(page.getByText('Demo order confirmed')).not.toBeVisible();
});

// Lab activity: positive and negative checkout tests.
test('checkout succeeds with one item in the cart', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Under Rs. 5,000').check();
  await expect(page.getByLabel('Under Rs. 5,000')).toBeChecked();
  await expect(page.locator('.product')).toHaveCount(2);
  await page.locator('.product').filter({ hasText: 'Mouse' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('#cart')).toContainText('Mouse');
  await page.getByText('Checkout', { exact: true }).click();
  await expect(page.locator('#order')).toHaveText('Demo order confirmed');
});

test('checkout is blocked for an empty cart', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Checkout', { exact: true })).toBeDisabled();
  await expect(page.locator('#order')).toBeEmpty();
});

test('quantity 6 is rejected and the total stays the same', async ({ page }) => {
  await page.goto('/');
  await page.locator('.product').filter({ hasText: 'Mouse' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await page.getByLabel('Quantity').fill('6');
  await page.getByText('Update cart', { exact: true }).click();
  await expect(page.locator('#qty-error')).toContainText('from 1 to 5');
  await expect(page.locator('#count')).toHaveText('1');
  await expect(page.locator('#total')).toHaveText('Rs. 1,500');
});
