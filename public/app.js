const $ = id => document.getElementById(id);
const money = value => 'Rs. ' + value.toLocaleString('en-US');

let products = [];
let query = '';
let cart = null; // { name, price, qty }

function render() {
  let list = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  if ($('budget').checked) list = list.filter(p => p.price < 5000);
  if ($('sort').value === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if ($('sort').value === 'high') list = [...list].sort((a, b) => b.price - a.price);

  $('products').replaceChildren(...list.map(p => {
    const card = document.createElement('article');
    card.className = 'product';
    const name = document.createElement('h3');
    name.textContent = p.name;
    const price = document.createElement('p');
    price.textContent = money(p.price);
    const add = document.createElement('button');
    add.type = 'button';
    add.textContent = 'Add to cart';
    add.onclick = () => { cart = { name: p.name, price: p.price, qty: 1 }; showCart(); };
    card.append(name, price, add);
    return card;
  }));
  $('status').textContent = list.length ? '' : 'No products found';
}

function showCart() {
  $('selected').textContent = cart ? cart.name : 'None';
  $('count').textContent = cart ? cart.qty : 0;
  $('total').textContent = money(cart ? cart.price * cart.qty : 0);
  $('qty').value = cart ? cart.qty : 1;
  $('qty-error').textContent = '';
  $('order').textContent = '';
  for (const id of ['update', 'remove', 'checkout']) $(id).disabled = !cart;
}

async function load() {
  $('status').textContent = 'Loading products...';
  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    products = await response.json();
    render();
  } catch {
    $('status').textContent = 'Unable to load products';
  }
}

$('search-form').onsubmit = event => {
  event.preventDefault();
  query = $('search').value.trim();
  render();
};
$('budget').onchange = render;
$('sort').onchange = render;

$('update').onclick = () => {
  const qty = Number($('qty').value);
  if ($('qty').value === '' || !Number.isInteger(qty) || qty < 1 || qty > 5) {
    $('qty-error').textContent = 'Quantity must be a whole number from 1 to 5';
    return; // the previous quantity and total stay as they are
  }
  cart.qty = qty;
  showCart();
};
$('remove').onclick = () => { cart = null; showCart(); };
$('checkout').onclick = () => { $('order').textContent = 'Demo order confirmed'; };

// Demo session only: a user label in localStorage. This is not real security.
function showUser() {
  const user = localStorage.getItem('shoplab-user');
  $('login-message').textContent = user ? 'Welcome, ' + user : '';
  $('logout').hidden = !user;
}
$('login-form').onsubmit = async event => {
  event.preventDefault();
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('email').value, password: $('password').value })
  });
  const body = await response.json();
  if (response.ok) { localStorage.setItem('shoplab-user', body.user); showUser(); }
  else $('login-message').textContent = body.message;
};
$('logout').onclick = () => { localStorage.removeItem('shoplab-user'); showUser(); };

$('note').onchange = () => { $('filename').textContent = $('note').files[0]?.name ?? 'none'; };
$('confirm').onclick = () => {
  $('confirmation').textContent = window.confirm('Confirm this demo action?') ? 'Confirmed' : 'Cancelled';
};

showUser();
load();
