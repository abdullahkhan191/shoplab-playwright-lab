const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

test('login through page object', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('student@example.com', 'Test123');
  await expect(login.message).toHaveText('Welcome, Student');
});

// Lab activity
test('search, add and remove through page objects', async ({ page }) => {
  const products = new ProductPage(page);
  const cart = new CartPage(page);
  await products.open();
  await products.search('Keyboard');
  await expect(products.cards).toHaveCount(1);
  await products.addToCart('Keyboard');
  await expect(cart.selected).toHaveText('Keyboard');
  await expect(cart.total).toHaveText('Rs. 3,000');
  await cart.remove();
  await expect(cart.count).toHaveText('0');
});
