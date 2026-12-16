const { test, expect } = require('@playwright/test');
const logins = require('../test-data/login.json');
const searches = require('../test-data/searchData.json');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');

test.describe('DDT login', () => {
  logins.forEach((row, index) => {
    test('login data ' + (index + 1), async ({ page }) => {
      const login = new LoginPage(page);
      await login.open();
      await login.login(row.email, row.password);
      await expect(login.message).toHaveText(row.expected);
    });
  });
});

// Lab activity
test.describe('DDT search', () => {
  for (const row of searches) {
    test(`search for ${row.term}`, async ({ page }) => {
      const products = new ProductPage(page);
      await products.open();
      await products.search(row.term);
      await expect(products.cards).toHaveCount(row.count);
      await expect(products.status).toHaveText(row.message);
    });
  }
});

test('empty login fields are stopped by field validation', async ({ page }) => {
  const login = new LoginPage(page);
  let requests = 0;
  page.on('request', r => { if (r.url().endsWith('/api/login')) requests++; });
  await login.open();
  await login.button.click();
  expect(await login.email.evaluate(el => el.validity.valueMissing)).toBe(true);
  await expect(login.message).toBeEmpty();
  expect(requests).toBe(0);
});
