const { test, expect } = require('@playwright/test');

test('find a product and controls', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#search')).toBeVisible();
  await expect(page.getByPlaceholder('Search products')).toBeVisible();
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  await expect(page.getByText('Special offer')).toBeVisible();
  const list = page.getByTestId('products');
  await expect(list.locator('article')).toHaveCount(3);
  const laptop = list.locator('article').filter({ hasText: 'Laptop' });
  await expect(laptop).toContainText('Rs. 50,000');
  await expect(page.locator('//h2[text()="Cart"]')).toBeVisible();
  await expect(list.locator('article').first()).toContainText('Laptop');
});

// Lab activity
test('role, nth, last, CSS and XPath locators', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Search' })).toBeEnabled();
  const cards = page.getByTestId('products').locator('article');
  await expect(cards.nth(1)).toContainText('Mouse');
  await expect(cards.last()).toContainText('Keyboard');
  await expect(page.locator('input#qty')).toHaveValue('1');              // CSS
  await expect(page.locator('//input[@id="qty"]')).toHaveValue('1');     // XPath
  await expect(page.getByLabel('Quantity')).toHaveValue('1');            // preferred
});
