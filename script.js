// Prices in USD per category and size (litres). Change them here.
const CATS = {
  coffee: { 0.2: 3.5, 0.3: 4.5, 0.4: 5.5 },
  tea: { 0.3: 3.5, 1: 9 },
  milkshakes: { 0.3: 5, 0.4: 6 },
  lemonade: { 0.4: 4, 1: 9 }
};

// [category, name, image, sizes in litres, description]
const MENU = [
  ['coffee', 'Angelic Latte', 'coffee/angelLatte.jpg', [0.2, 0.3, 0.4], 'Silky steamed milk infused with white chocolate and a subtle hint of real vanilla bean, topped with a dusting of cinnamon sugar.'],
  ['coffee', 'Heavenly Espresso', 'coffee/heavenespresso.jpg', [0.2], 'A rich, double shot of dark roast bean blend with notes of dark cocoa, caramel finish, and a golden, velvety crema.'],
  ['coffee', 'Seraphim Caramel Macchiato', 'coffee/serCarMacchiatyto.jpg', [0.2, 0.3, 0.4], 'Layers of Madagascar vanilla syrup, cold milk, and dark espresso, drizzled with sweet golden caramel sauce.'],
  ['coffee', 'Cloud Nine Cold Brew', 'coffee/Cloud9.jpg', [0.2, 0.3, 0.4], 'Slow-steeped 16-hour cold brew topped with a thick layer of lightly sweetened vanilla bean cold foam.'],
  ['coffee', 'Halo Honey Mocha', 'coffee/haloHoneyMocha.jpg', [0.2, 0.3, 0.4], 'Rich espresso combined with raw wildflower honey, creamy oat milk, and a dusting of dark Dutch cocoa powder.'],
  ['coffee', 'Divine Cinnamon Flat White', 'coffee/DivCinnFlatWhite.jpg', [0.2], 'Ristretto double shot folded into micro-foamed milk with a touch of brown sugar and aromatic sweet cinnamon.'],
  ['tea', 'Starlight Jasmine Green Tea', 'tea/starJas.jpg', [0.3, 1], 'Delicate green tea leaves infused with fragrant jasmine blossoms and served over clear ice with a hint of lemon twist.'],
  ['tea', 'Garden of Eden Earl Grey', 'tea/GarEdenErl.jpg', [0.3, 1], 'Bold Bergamot black tea softened with lavender buds and steamed milk for a gentle floral finish.'],
  ['tea', 'Celestial Chamomile Mint', 'tea/CelChamMint.jpg', [0.3, 1], 'A soothing caffeine-free herbal blend of dried golden chamomile flowers and fresh spearmint leaves.'],
  ['tea', 'Sunrise Hibiscus Blossom', 'tea/SunHib.jpg', [0.3, 1], 'Tart red hibiscus floral tea paired with sweet dried berries and a splash of freshly squeezed orange juice.'],
  ['milkshakes', 'Vanilla Halo Shake', 'milkshake/VanShake.jpg', [0.3, 0.4], 'Ultra-creamy Madagascar vanilla bean ice cream blended with sweet cream and topped with a fluffy whipped cream halo.'],
  ['milkshakes', 'Milky Way Chocolate Dream', 'milkshake/MilkyChocoShake.jpg', [0.3, 0.4], 'Rich Belgian dark chocolate ice cream blended with crushed hazelnut praline and drizzled with fudge sauce.'],
  ['milkshakes', 'Cloudberry Strawberry Cream', 'milkshake/CloudStrawSHake.jpg', [0.3, 0.4], 'Fresh field strawberries blended with whole milk ice cream and swirled with sweet strawberry reduction.'],
  ['milkshakes', 'Golden Angel Caramel Shake', "milkshake/GoldenShake'.jpg", [0.3, 0.4], 'Salted butter caramel ice cream blended with crushed waffle cone bits and topped with golden sugar crystals.'],
  ['lemonade', 'Heavenly Citrus Blast', 'lemonade/HeavanCitrus.jpg', [0.4, 1], 'Freshly squeezed lemons balanced with pure cane sugar syrup, sparkling water, and crushed mint leaves.'],
  ['lemonade', 'Blue Sky Berry Lemonade', 'lemonade/Bluesky.jpg', [0.4, 1], 'Vibrant blue spirulina infused with tart lemonade and sweet wild blueberry syrup over pebbled ice.'],
  ['lemonade', 'Sunburst Passionfruit Lemonade', 'lemonade/SunPassion.jpg', [0.4, 1], 'Tropical passionfruit pulp layered with classic lemonade and fresh lime slices.'],
  ['lemonade', 'Angel Fizz Watermelon Cooler', 'lemonade/AngelWater.jpg', [0.4, 1], 'Sweet muddled watermelon juice mixed with fresh lemon, sparkling water, and a pinch of sea salt.'],
  ['lemonade', 'Holy Grapefruit & Rosemary Fizz', 'lemonade/HolyGrape.jpg', [0.4, 1], 'Ruby red grapefruit juice lightly sweetened and infused with fresh rosemary sprigs and soda water.'],
  ['lemonade', 'Paradise Dragonfruit Cooler', 'lemonade/ParadisDragon.jpg', [0.4, 1], 'Exotic pitaya (dragonfruit) muddled with white grape juice, fresh lemons, and crushed mint.']
];

const drinks = MENU.map(([cat, name, img, sizes, text], id) => ({ id, cat, name, img: 'img/' + img, sizes, text }));

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const price = (drink, size) => CATS[drink.cat][size];
const money = (n) => '$' + n.toFixed(2);
const sizeLabel = (size) => size + ' L';

let cart = loadCart();
let current = null;
let activeCat = 'coffee';
let doneMessage = '';
let toastTimer;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('heavenly-cart')) || [];
    return saved.filter((item) => drinks[item.id] && drinks[item.id].sizes.includes(item.size) && item.qty > 0);
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('heavenly-cart', JSON.stringify(cart));
  } catch {}
}

// Menu

function renderMenu() {
  $('#menu-list').innerHTML = drinks
    .filter((d) => d.cat === activeCat)
    .map((d) => {
      const from = Math.min(...d.sizes.map((s) => price(d, s)));
      return `
        <li class="dish">
          <img src="${d.img}" alt="${d.name}" width="96" height="96" loading="lazy" onerror="this.style.visibility='hidden'">
          <div>
            <h3>${d.name}</h3>
            <p>${d.text}</p>
            <div class="buy">
              <span>from ${money(from)}</span>
              <button class="btn small" type="button" data-id="${d.id}">Order</button>
            </div>
          </div>
        </li>`;
    })
    .join('');
}

$('.tabs').addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  activeCat = tab.dataset.cat;
  $$('.tab').forEach((t) => t.setAttribute('aria-pressed', t === tab));
  renderMenu();
});

$('#menu-list').addEventListener('click', (e) => {
  const button = e.target.closest('[data-id]');
  if (button) openDrink(Number(button.dataset.id));
});

// Drink modal

const drinkDlg = $('#drink-dlg');

function openDrink(id) {
  const d = drinks[id];
  current = { d, size: d.sizes[0], qty: 1 };
  const img = $('#d-img');
  img.style.visibility = '';
  img.src = d.img;
  img.alt = d.name;
  $('#d-name').textContent = d.name;
  $('#d-text').textContent = d.text;
  $('#d-sizes').innerHTML = d.sizes
    .map((s, i) => `
      <label class="size">
        <input type="radio" name="size" value="${s}" ${i === 0 ? 'checked' : ''}>
        <span>${sizeLabel(s)}</span>
        <b>${money(price(d, s))}</b>
      </label>`)
    .join('');
  updateDrink();
  drinkDlg.showModal();
}

function updateDrink() {
  $('#d-qty').textContent = current.qty;
  $('#d-add').textContent = 'Add to cart – ' + money(price(current.d, current.size) * current.qty);
}

$('#d-sizes').addEventListener('change', (e) => {
  current.size = Number(e.target.value);
  updateDrink();
});

$('#d-minus').addEventListener('click', () => {
  current.qty = Math.max(1, current.qty - 1);
  updateDrink();
});

$('#d-plus').addEventListener('click', () => {
  current.qty = Math.min(20, current.qty + 1);
  updateDrink();
});

$('#d-add').addEventListener('click', () => {
  const { d, size, qty } = current;
  const same = cart.find((item) => item.id === d.id && item.size === size);
  if (same) same.qty = Math.min(99, same.qty + qty);
  else cart.push({ id: d.id, size, qty });
  doneMessage = '';
  saveCart();
  renderCart();
  drinkDlg.close();
  showToast(`Added ${qty} × ${d.name} (${sizeLabel(size)})`);
});

// Cart

const cartDlg = $('#cart-dlg');

const cartTotal = () => cart.reduce((sum, item) => sum + item.qty * price(drinks[item.id], item.size), 0);

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $('#count').textContent = count;
  $('#open-cart').setAttribute('aria-label', `Open cart, ${count} items`);

  $('#cart-list').innerHTML = cart
    .map((item, k) => {
      const d = drinks[item.id];
      return `
        <li data-k="${k}">
          <div><strong>${d.name}</strong><span>${sizeLabel(item.size)} × ${money(price(d, item.size))}</span></div>
          <b>${money(price(d, item.size) * item.qty)}</b>
          <div class="qty">
            <button type="button" data-act="minus" aria-label="Decrease quantity">−</button>
            <output>${item.qty}</output>
            <button type="button" data-act="plus" aria-label="Increase quantity">+</button>
          </div>
          <button class="link" type="button" data-act="remove">Remove</button>
        </li>`;
    })
    .join('');

  $('#total').textContent = money(cartTotal());
  $('#cart-empty').hidden = cart.length > 0;
  $('#order').hidden = cart.length === 0;
  $('#empty-text').textContent = doneMessage || 'Your cart is empty. Pick a drink from the menu.';
}

$('#cart-list').addEventListener('click', (e) => {
  const button = e.target.closest('[data-act]');
  if (!button) return;
  const k = Number(button.closest('li').dataset.k);
  const item = cart[k];
  if (button.dataset.act === 'plus') item.qty = Math.min(99, item.qty + 1);
  if (button.dataset.act === 'minus') item.qty -= 1;
  if (button.dataset.act === 'remove' || item.qty < 1) cart.splice(k, 1);
  saveCart();
  renderCart();
});

$('#clear').addEventListener('click', () => {
  cart = [];
  doneMessage = '';
  saveCart();
  renderCart();
});

$('#order').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const name = new FormData(form).get('name').trim();
  doneMessage = `Thank you, ${name}! Your order for ${money(cartTotal())} is placed.`;
  cart = [];
  saveCart();
  form.reset();
  renderCart();
});

$('#open-cart').addEventListener('click', () => cartDlg.showModal());

// Dialogs close on the X button, "Browse the menu" and a click on the backdrop
$$('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
  });
});

function showToast(text) {
  const toast = $('#toast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

renderMenu();
renderCart();