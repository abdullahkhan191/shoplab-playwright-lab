class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByLabel('Email');
    this.password = page.getByLabel('Password');
    this.button = page.getByRole('button', { name: 'Login' });
    this.message = page.locator('#login-message');
  }
  async open() { await this.page.goto('/'); }
  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.button.click();
  }
}
module.exports = { LoginPage };
