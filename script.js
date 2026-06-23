const products = [
  {
    group: "Glueless options",
    id: "2x6 HD Lace",
    image: "assets/kinky-wave.jpeg",
    category: "wig",
    badge: "Glueless",
    prices: { 14: 45, 16: 50, 18: 55, 20: 60, 22: 65 },
  },
  {
    group: "Glueless options",
    id: "5x5 HD Lace",
    image: "assets/straight-close.jpeg",
    category: "wig",
    badge: "Everyday lace",
    prices: { 14: 60, 16: 70, 18: 80, 20: 85, 22: 90 },
  },
  {
    group: "Glueless options",
    id: "6x6 HD Lace",
    image: "assets/bodywave-close.jpeg",
    category: "wig",
    badge: "More parting",
    prices: { 14: 70, 16: 80, 18: 90, 20: 100, 22: 110 },
  },
  {
    group: "Glueless options",
    id: "7x7 HD Lace",
    image: "assets/bodywave-full.jpeg",
    category: "wig",
    badge: "Fuller finish",
    prices: { 14: 95, 16: 100, 18: 110, 20: 120, 22: 130 },
  },
  {
    group: "Frontal options",
    id: "13x4 HD Lace",
    image: "assets/bodywave-alt.jpeg",
    category: "frontal",
    badge: "Frontal",
    prices: { 14: 80, 16: 90, 18: 110, 20: 120, 22: 130 },
  },
  {
    group: "Frontal options",
    id: "13x6 HD Lace",
    image: "assets/straight-full.jpeg",
    category: "frontal",
    badge: "Deep parting",
    prices: { 14: 100, 16: 110, 18: 120, 20: 130, 22: 140 },
  },
  {
    group: "Frontal options",
    id: "13x4 M-Hairline Lagos HD Lace",
    image: "assets/team.jpeg",
    category: "frontal",
    badge: "M-Hairline",
    prices: { 14: 95, 16: 105, 18: 110, 20: 120, 22: 125 },
  },
];

const bundleProducts = [
  {
    id: "Single Drawn Bundles",
    image: "assets/luxury-bundles.jpeg",
    category: "bundle",
    badge: "100g bundle",
    prices: {
      8: 30,
      10: 35,
      12: 40,
      14: 45,
      16: 50,
      18: 55,
      20: 60,
      22: 70,
      24: 85,
      26: 90,
      28: 100,
      30: 110,
      32: 120,
      34: 130,
      36: 140,
      38: 150,
      40: 170,
    },
  },
  {
    id: "Super Double Drawn Bundles",
    image: "assets/luxury-bundles.jpeg",
    category: "bundle",
    badge: "Luxury density",
    prices: {
      8: 30,
      10: 40,
      12: 50,
      14: 55,
      16: 65,
      18: 75,
      20: 105,
      22: 120,
      24: 140,
      26: 155,
      28: 180,
    },
  },
];

const textures = [
  "S - Straight",
  "BW - BodyWave",
  "KS - Kinky Straight",
  "WW - WaterWave",
  "JC - Jerry Curl",
];

const shopProducts = [...products, ...bundleProducts].map((product, index) => ({
  ...product,
  shopId: `item-${index}`,
}));

const optionSelect = document.querySelector("#optionSelect");
const lengthSelect = document.querySelector("#lengthSelect");
const textureSelect = document.querySelector("#textureSelect");
const rawSelect = document.querySelector("#rawSelect");
const quoteTotal = document.querySelector("#quoteTotal");
const quoteLink = document.querySelector("#quoteLink");
const shopGrid = document.querySelector("#shopGrid");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartDeposit = document.querySelector("#cartDeposit");
const cartCheckout = document.querySelector("#cartCheckout");
const clearCart = document.querySelector("#clearCart");

const cart = new Map();
let activeFilter = "all";

const money = (amount) => `$${amount}`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getProduct(shopId) {
  return shopProducts.find((product) => product.shopId === shopId);
}

function priceOptions(product) {
  return Object.entries(product.prices)
    .map(([length, price]) => `<option value="${length}">${length}" - ${money(price)}</option>`)
    .join("");
}

function textureOptions() {
  return textures
    .map((texture) => `<option value="${escapeHtml(texture)}">${escapeHtml(texture)}</option>`)
    .join("");
}

function renderShopProducts() {
  const visibleProducts = shopProducts.filter((product) => activeFilter === "all" || product.category === activeFilter);

  shopGrid.innerHTML = visibleProducts
    .map((product) => {
      const isBundle = product.category === "bundle";
      const startingPrice = Math.min(...Object.values(product.prices));
      const rawControl = isBundle
        ? ""
        : `<label>
            Raw hair
            <select data-role="raw">
              <option value="0">Standard</option>
              <option value="30">Raw +$30</option>
              <option value="40">Raw +$40</option>
              <option value="50">Raw +$50</option>
            </select>
          </label>`;

      return `
        <article class="shop-card reveal-card" data-product-id="${product.shopId}" data-category="${product.category}">
          <figure class="shop-card-media">
            <img src="${product.image}" alt="${escapeHtml(product.id)} style preview">
            <span>${escapeHtml(product.badge)}</span>
          </figure>
          <div class="shop-card-body">
            <div class="shop-card-title">
              <h3>${escapeHtml(product.id)}</h3>
              <strong>From ${money(startingPrice)}</strong>
            </div>
            <p>${isBundle ? "One 100g bundle. Add two or more for a full head." : "HD lace finish with texture and raw hair options."}</p>
            <div class="shop-options">
              <label>
                Length
                <select data-role="length">${priceOptions(product)}</select>
              </label>
              <label>
                Texture
                <select data-role="texture">${textureOptions()}</select>
              </label>
              ${rawControl}
            </div>
            <button class="button primary wide add-to-cart" type="button" data-action="add">
              <span aria-hidden="true">+</span>
              Add to bag
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  observeRevealCards();
}

function renderPriceCard(product) {
  const rows = Object.entries(product.prices)
    .map(([length, price]) => `<dt>${length}"</dt><dd>${money(price)}</dd>`)
    .join("");

  return `
    <article class="price-card">
      <h4>${product.id}</h4>
      <dl>${rows}</dl>
    </article>
  `;
}

function renderBundleCard(product) {
  const rows = Object.entries(product.prices)
    .map(([length, price]) => `<dt>${length}"</dt><dd>${money(price)}</dd>`)
    .join("");

  return `
    <article class="bundle-card">
      <h3>${product.id}</h3>
      <dl>${rows}</dl>
    </article>
  `;
}

function renderPricing() {
  document.querySelector("#gluelessGrid").innerHTML = products
    .filter((product) => product.group === "Glueless options")
    .map(renderPriceCard)
    .join("");

  document.querySelector("#frontalGrid").innerHTML = products
    .filter((product) => product.group === "Frontal options")
    .map(renderPriceCard)
    .join("");

  document.querySelector("#bundleGrid").innerHTML = bundleProducts
    .map(renderBundleCard)
    .join("");
}

function createCartKey(item) {
  return [item.shopId, item.length, item.texture, item.rawAmount].join("|");
}

function addToCart(card) {
  const shopId = card.dataset.productId;
  const product = getProduct(shopId);
  const length = card.querySelector('[data-role="length"]').value;
  const texture = card.querySelector('[data-role="texture"]').value;
  const rawSelectNode = card.querySelector('[data-role="raw"]');
  const rawAmount = rawSelectNode ? Number(rawSelectNode.value) : 0;
  const basePrice = product.prices[length];
  const price = basePrice + rawAmount;
  const item = {
    shopId,
    name: product.id,
    length,
    texture,
    rawAmount,
    price,
    category: product.category,
  };
  const key = createCartKey(item);
  const existing = cart.get(key);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.set(key, { ...item, key, quantity: 1 });
  }

  card.classList.add("just-added");
  window.setTimeout(() => card.classList.remove("just-added"), 420);
  renderCart();
}

function updateCartItem(key, change) {
  const item = cart.get(key);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart.delete(key);
  }

  renderCart();
}

function removeCartItem(key) {
  cart.delete(key);
  renderCart();
}

function cartTotals() {
  const items = [...cart.values()];
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { count, subtotal, deposit: Math.ceil(subtotal / 2) };
}

function checkoutMessage(items, subtotal, deposit) {
  const lines = items.map((item) => {
    const raw = item.rawAmount ? `, raw hair +${money(item.rawAmount)}` : "";
    const bundleNote = item.category === "bundle" ? " 100g" : "";
    return `${item.quantity} x ${item.name}${bundleNote}, ${item.length} inch, ${item.texture}${raw} - ${money(item.price * item.quantity)}`;
  });

  return [
    "Hi Mushongavudzi, I would like to place this order:",
    ...lines,
    `Subtotal: ${money(subtotal)}`,
    `50% deposit: ${money(deposit)}`,
  ].join("\n");
}

function renderCart() {
  const items = [...cart.values()];
  const { count, subtotal, deposit } = cartTotals();

  cartCount.textContent = count;
  cartSubtotal.textContent = money(subtotal);
  cartDeposit.textContent = money(deposit);

  if (!items.length) {
    cartItems.innerHTML = `<p class="empty-cart">Your cart is waiting for the perfect lace.</p>`;
    cartCheckout.classList.add("disabled");
    cartCheckout.setAttribute("aria-disabled", "true");
    cartCheckout.href = "https://wa.me/263776680897";
    return;
  }

  cartItems.innerHTML = items
    .map((item) => {
      const raw = item.rawAmount ? `Raw +${money(item.rawAmount)}` : item.category === "bundle" ? "100g bundle" : "Standard";
      return `
        <article class="cart-item" data-key="${escapeHtml(item.key)}">
          <div>
            <h4>${escapeHtml(item.name)}</h4>
            <p>${item.length}" / ${escapeHtml(item.texture)} / ${raw}</p>
            <strong>${money(item.price * item.quantity)}</strong>
          </div>
          <div class="cart-actions">
            <button type="button" data-action="decrease" aria-label="Remove one ${escapeHtml(item.name)}">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" aria-label="Add one ${escapeHtml(item.name)}">+</button>
            <button type="button" data-action="remove" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
          </div>
        </article>
      `;
    })
    .join("");

  cartCheckout.classList.remove("disabled");
  cartCheckout.removeAttribute("aria-disabled");
  cartCheckout.href = `https://wa.me/263776680897?text=${encodeURIComponent(checkoutMessage(items, subtotal, deposit))}`;
}

function populateBuilder() {
  optionSelect.innerHTML = products
    .map((product, index) => `<option value="${index}">${product.id}</option>`)
    .join("");

  updateLengths();
}

function updateLengths() {
  const product = products[Number(optionSelect.value)];
  lengthSelect.innerHTML = Object.keys(product.prices)
    .map((length) => `<option value="${length}">${length}"</option>`)
    .join("");
  updateQuote();
}

function updateQuote() {
  const product = products[Number(optionSelect.value)];
  const length = lengthSelect.value;
  const texture = textureSelect.value;
  const rawAmount = Number(rawSelect.value);
  const basePrice = product.prices[length];
  const total = basePrice + rawAmount;
  const rawText = rawAmount ? ` with raw hair add-on (${money(rawAmount)})` : "";
  const message = `Hi Mushongavudzi, I would like to order ${product.id}, ${length} inch, ${texture}${rawText}. Estimated total: ${money(total)}.`;

  quoteTotal.textContent = money(total);
  quoteLink.href = `https://wa.me/263776680897?text=${encodeURIComponent(message)}`;
}

function observeRevealCards() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal, .reveal-card").forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal:not(.is-visible), .reveal-card:not(.is-visible)").forEach((element) => observer.observe(element));
}

renderPricing();
renderShopProducts();
populateBuilder();
renderCart();
observeRevealCards();

optionSelect.addEventListener("change", updateLengths);
lengthSelect.addEventListener("change", updateQuote);
textureSelect.addEventListener("change", updateQuote);
rawSelect.addEventListener("change", updateQuote);

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filter) => filter.classList.toggle("active", filter === button));
    renderShopProducts();
  });
});

shopGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action='add']");
  if (!button) return;
  addToCart(button.closest(".shop-card"));
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const item = button.closest(".cart-item");
  const key = item?.dataset.key;
  if (!key) return;

  if (button.dataset.action === "increase") updateCartItem(key, 1);
  if (button.dataset.action === "decrease") updateCartItem(key, -1);
  if (button.dataset.action === "remove") removeCartItem(key);
});

clearCart.addEventListener("click", () => {
  cart.clear();
  renderCart();
});
