const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('save and reuse authenticated state', async ({ page, browser }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill('student@example.com');
  await page.getByLabel('Password').fill('Test123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#login-message')).toHaveText('Welcome, Student');

  const state = await page.context().storageState();
  const context = await browser.newContext({ storageState: state });
  try {
    const loggedIn = await context.newPage();
    await loggedIn.goto('http://127.0.0.1:3000/accounts');
    await expect(loggedIn.locator('#account')).toHaveText('Welcome, Student');
    await loggedIn.goto('http://127.0.0.1:3000/');
    await loggedIn.getByRole('button', { name: 'Logout' }).click();
    await loggedIn.goto('http://127.0.0.1:3000/accounts');
    await expect(loggedIn.locator('#account')).toHaveText('Please log in');
  } finally { await context.close(); }
});

// Lab activity
test('account page without login', async ({ page }) => {
  await page.goto('/accounts');
  await expect(page.locator('#account')).toHaveText('Please log in');
});

test('save state to a file and reuse it', async ({ page, browser }) => {
  const file = path.join(__dirname, '..', 'playwright', '.auth', 'student.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });

  const login = new LoginPage(page);
  await login.open();
  await login.login('student@example.com', 'Test123');
  await expect(login.message).toHaveText('Welcome, Student');
  await page.context().storageState({ path: file });

  const context = await browser.newContext({ storageState: file });
  try {
    const loggedIn = await context.newPage();
    await loggedIn.goto('http://127.0.0.1:3000/accounts');
    await expect(loggedIn.locator('#account')).toHaveText('Welcome, Student');
  } finally { await context.close(); }
});
