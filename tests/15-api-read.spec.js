const { test, expect } = require('@playwright/test');

test('GET products', async ({ request }) => {
  const res = await request.get('/api/products');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/json');
  const body = await res.json();
  expect(Array.isArray(body)).toBe(true);
  expect(body).toEqual(expect.arrayContaining([{ id: 1, name: 'Laptop', price: 50000 }]));
});

test('GET missing product', async ({ request }) => {
  const res = await request.get('/api/products/99999');
  expect(res.status()).toBe(404);
  expect((await res.json()).message).toBe('Product not found');
});

test('invalid login API', async ({ request }) => {
  const res = await request.post('/api/login', {
    data: { email: 'student@example.com', password: 'Wrong123' }
  });
  expect(res.status()).toBe(401);
});

// Lab activity
test('GET product 2', async ({ request }) => {
  const res = await request.get('/api/products/2');
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ id: 2, name: 'Mouse', price: 1500 });
});

test('valid login API', async ({ request }) => {
  const res = await request.post('/api/login', {
    data: { email: 'student@example.com', password: 'Test123' }
  });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ message: 'Welcome, Student', user: 'Student' });
});
