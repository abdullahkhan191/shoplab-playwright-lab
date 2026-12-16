const { test, expect } = require('../fixtures/shopFixtures');

test('login using custom fixture', async ({ loginPage }) => {
  await loginPage.login('student@example.com', 'Test123');
  await expect(loginPage.message).toHaveText('Welcome, Student');
});

test('built-in API fixture', async ({ request }) => {
  const response = await request.get('/api/products');
  expect(response.status()).toBe(200);
});

test('cart using custom fixture', async ({ cartPage }) => {
  await cartPage.add('Laptop');
  await cartPage.setQuantity(2);
  await expect(cartPage.total).toHaveText('Rs. 100,000');
});
