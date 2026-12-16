// ShopLab: a small local demo shop. No database, no external API.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
let products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Mouse', price: 1500 },
  { id: 3, name: 'Keyboard', price: 3000 }
];
let nextId = 4;

const pages = {
  '/': 'index.html', '/help': 'help.html', '/accounts': 'account.html',
  '/app.js': 'app.js', '/style.css': 'style.css'
};
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

function send(res, status, body) {
  if (body === undefined) { res.writeHead(status); return res.end(); }
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise(resolve => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')); } catch { resolve(null); }
    });
  });
}

const validName = name => typeof name === 'string' && name.trim() !== '';
const validPrice = price => typeof price === 'number' && price >= 0;

async function api(req, res, url) {
  if (url === '/api/login' && req.method === 'POST') {
    const body = await readJson(req);
    if (body && body.email === 'student@example.com' && body.password === 'Test123') {
      return send(res, 200, { message: 'Welcome, Student', user: 'Student' });
    }
    return send(res, 401, { message: 'Invalid credentials' });
  }

  if (url === '/api/products') {
    if (req.method === 'GET') return send(res, 200, products);
    if (req.method === 'POST') {
      const body = await readJson(req);
      if (!body || !validName(body.name) || !validPrice(body.price)) {
        return send(res, 400, { message: 'Name and a non-negative price are required' });
      }
      const item = { id: nextId++, name: body.name.trim(), price: body.price };
      products.push(item);
      return send(res, 201, item);
    }
  }

  const match = url.match(/^\/api\/products\/(\d+)$/);
  if (match) {
    const item = products.find(p => p.id === Number(match[1]));
    if (!item) return send(res, 404, { message: 'Product not found' });
    if (req.method === 'GET') return send(res, 200, item);
    if (req.method === 'DELETE') {
      products = products.filter(p => p !== item);
      return send(res, 204);
    }
    if (req.method === 'PUT' || req.method === 'PATCH') {
      const body = await readJson(req);
      const next = req.method === 'PATCH' ? { ...item, ...body } : body;
      if (!next || !validName(next.name) || !validPrice(next.price)) {
        return send(res, 400, { message: 'Name and a non-negative price are required' });
      }
      item.name = next.name.trim();
      item.price = next.price;
      return send(res, 200, item);
    }
  }
  send(res, 404, { message: 'Not found' });
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname;
  if (url.startsWith('/api/')) return api(req, res, url);

  if (url === '/receipt.txt') {
    res.writeHead(200, {
      'Content-Type': 'text/plain',
      'Content-Disposition': 'attachment; filename="receipt.txt"'
    });
    return res.end('ShopLab demo receipt\n');
  }

  const file = pages[url];
  if (!file) return send(res, 404, { message: 'Not found' });
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] + '; charset=utf-8' });
  fs.createReadStream(path.join(__dirname, 'public', file)).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`ShopLab on http://127.0.0.1:${PORT}`));
