class ProductPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.getByPlaceholder('Search products');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.cards = page.locator('.product');
    this.status = page.locator('#status');
  }
  async open() { await this.page.goto('/'); }
  async search(term) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }
  async addToCart(name) {
    await this.cards.filter({ hasText: name })
      .getByRole('button', { name: 'Add to cart' }).click();
  }
}
module.exports = { ProductPage };
