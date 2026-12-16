class CartPage {
  constructor(page) {
    this.page = page;
    this.selected = page.locator('#selected');
    this.count = page.locator('#count');
    this.total = page.locator('#total');
    this.error = page.locator('#qty-error');
    this.order = page.locator('#order');
    this.quantity = page.getByLabel('Quantity');
    this.updateButton = page.getByText('Update cart', { exact: true });
    this.removeButton = page.getByText('Remove item');
    this.checkoutButton = page.getByText('Checkout', { exact: true });
  }
  async setQuantity(value) {
    await this.quantity.fill(String(value));
    await this.updateButton.click();
  }
  async remove() { await this.removeButton.click(); }
  async checkout() { await this.checkoutButton.click(); }
}
module.exports = { CartPage };
