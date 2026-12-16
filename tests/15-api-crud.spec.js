const { test, expect } = require('@playwright/test');

test('product CRUD workflow', async ({ request }) => {
  const created = await request.post('/api/products', {
    data: { name: 'Practice Tablet', price: 8000 }
  });
  expect(created.status()).toBe(201);
  const item = await created.json();
  const url = '/api/products/' + item.id;
  try {
    const put = await request.put(url, { data: { name: 'Tablet Pro', price: 9000 } });
    expect(put.status()).toBe(200);
    expect((await put.json()).name).toBe('Tablet Pro');
    const patch = await request.patch(url, { data: { price: 9500 } });
    expect(patch.status()).toBe(200);
    const read = await request.get(url);
    expect(await read.json()).toEqual({ id: item.id, name: 'Tablet Pro', price: 9500 });
  } finally {
    const deleted = await request.delete(url);
    expect(deleted.status()).toBe(204);
  }
  expect((await request.get(url)).status()).toBe(404);
});

// Lab activity: negative POST tests.
for (const [label, data] of [
  ['an empty name', { name: '', price: 100 }],
  ['a negative price', { name: 'Bad item', price: -5 }]
]) {
  test(`POST with ${label} returns 400`, async ({ request }) => {
    const res = await request.post('/api/products', { data });
    expect(res.status()).toBe(400);
    expect(await (await request.get('/api/products')).json()).toHaveLength(3);
  });
}
