const { test, expect } = require('../fixtures/shopFixtures');
const quantities = require('../test-data/quantity.json');

const PRICE = 1500; // Mouse

test.describe('Boundary values for quantity', () => {
  for (const { value, valid } of quantities) {
    test(`quantity ${value} is ${valid ? 'accepted' : 'rejected'}`, async ({ cartPage }) => {
      await cartPage.add('Mouse');
      await cartPage.setQuantity(3); // a known previous state
      await cartPage.setQuantity(value);
      const qty = valid ? Number(value) : 3;
      await expect(cartPage.count).toHaveText(String(qty));
      await expect(cartPage.total).toHaveText('Rs. ' + (PRICE * qty).toLocaleString('en-US'));
      if (valid) await expect(cartPage.error).toBeEmpty();
      else await expect(cartPage.error).toHaveText('Quantity must be a whole number from 1 to 5');
    });
  }
});

test.describe('Decision table: item selected and quantity valid', () => {
  test('R1 no item, valid quantity: cannot update', async ({ cartPage }) => {
    await cartPage.quantity.fill('2');
    await expect(cartPage.updateButton).toBeDisabled();
  });
  test('R2 no item, invalid quantity: cannot update', async ({ cartPage }) => {
    await cartPage.quantity.fill('6');
    await expect(cartPage.updateButton).toBeDisabled();
  });
  test('R3 item selected, valid quantity: cart updates', async ({ cartPage }) => {
    await cartPage.add('Mouse');
    await cartPage.setQuantity(2);
    await expect(cartPage.total).toHaveText('Rs. 3,000');
  });
  test('R4 item selected, invalid quantity: cart unchanged', async ({ cartPage }) => {
    await cartPage.add('Mouse');
    await cartPage.setQuantity(6);
    await expect(cartPage.total).toHaveText('Rs. 1,500');
  });
});

test('state transition: empty, added, updated, removed, empty', async ({ cartPage }) => {
  await expect(cartPage.count).toHaveText('0');
  await expect(cartPage.checkoutButton).toBeDisabled();
  await cartPage.add('Mouse');
  await expect(cartPage.count).toHaveText('1');
  await cartPage.setQuantity(4);
  await expect(cartPage.total).toHaveText('Rs. 6,000');
  await cartPage.remove();
  await expect(cartPage.count).toHaveText('0');
  await expect(cartPage.checkoutButton).toBeDisabled();
});
