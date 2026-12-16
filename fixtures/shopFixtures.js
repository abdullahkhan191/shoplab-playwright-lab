const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.open();
    await use(login);
  },
  // Opens the homepage and gives the test the cart methods, plus add().
  cartPage: async ({ page }, use) => {
    const products = new ProductPage(page);
    await products.open();
    const cart = new CartPage(page);
    cart.add = name => products.addToCart(name);
    await use(cart);
  }
});
module.exports = { test, expect };
