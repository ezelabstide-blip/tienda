const PRODUCTS = [
  {
    id: "tom-ford-ombre-leather",
    name: "Tom Ford Ombre Leather",
    price: 180,
    image: "assets/img/tomfor1.jpg",
    description:
      "Fragancia intensa y sofisticada con cuero negro, especias y notas ambaradas. Ideal para quienes buscan presencia elegante y duradera."
  },
  {
    id: "valentino-born-in-roma-uomo",
    name: "Valentino Born in Roma Uomo",
    price: 80,
    image: "assets/img/valentino1.jpg",
    description:
      "Aroma moderno y urbano con notas amaderadas, salvia y un toque mineral fresco. Perfecto para uso diario con estilo refinado."
  },
  {
    id: "givenchy-gentleman-society",
    name: "Givenchy Gentleman Society",
    price: 120,
    image: "assets/img/gentleman1.jpg",
    description:
      "Perfume elegante y masculino con vetiver, maderas nobles y un fondo cálido ligeramente avainillado. Distinción contemporánea."
  }
];

const CART_KEY = "noirEssenceCart";
const LAST_ORDER_KEY = "noirEssenceLastOrder";
const EMAIL_STATUS_KEY = "noirEssenceEmailStatus";
const PLACEHOLDER_IMAGE = "assets/img/placeholder.svg";

function formatCurrency(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function getProduct(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch (error) {
    console.warn("No se pudo leer el carrito:", error);
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

function cartEntries() {
  const cart = getCart();
  return Object.entries(cart)
    .map(([id, quantity]) => {
      const product = getProduct(id);
      return product ? { ...product, quantity: Number(quantity) || 1 } : null;
    })
    .filter(Boolean);
}

function cartTotals() {
  const entries = cartEntries();
  const itemCount = entries.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = entries.reduce((total, item) => total + item.price * item.quantity, 0);
  return { entries, itemCount, totalPrice };
}

function updateCartCount() {
  const { itemCount } = cartTotals();
  document.querySelectorAll("#cart-count").forEach((count) => {
    count.textContent = itemCount;
  });
}

function addToCart(productId) {
  const cart = getCart();
  cart[productId] = (Number(cart[productId]) || 0) + 1;
  saveCart(cart);
  const product = getProduct(productId);
  showToast(`${product?.name || "Producto"} añadido al carrito.`);
}

function setQuantity(productId, quantity) {
  const cart = getCart();
  const nextQuantity = Math.max(1, Number(quantity) || 1);
  cart[productId] = nextQuantity;
  saveCart(cart);
  renderCartPage();
}

function removeFromCart(productId) {
  const cart = getCart();
  delete cart[productId];
  saveCart(cart);
  renderCartPage();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function createProductCard(product, index) {
  const article = document.createElement("article");
  article.className = `product-card reveal delay-${Math.min(index + 1, 4)}`;
  article.innerHTML = `
    <div class="product-image-wrap">
      <img src="${product.image}" alt="Perfume ${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGE}';" />
      <div class="product-overlay">
        <button class="btn btn-primary add-cart-btn" type="button" data-product-id="${product.id}">Añadir al carrito</button>
      </div>
    </div>
    <div class="product-content">
      <div class="product-title-row">
        <h2>${product.name}</h2>
        <span class="price">${formatCurrency(product.price)}</span>
      </div>
      <p class="product-description">${product.description}</p>
    </div>
  `;
  return article;
}

function renderCatalog() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = "";
  PRODUCTS.forEach((product, index) => {
    grid.appendChild(createProductCard(product, index));
  });

  grid.addEventListener("click", (event) => {
    const button = event.target.closest(".add-cart-btn");
    if (!button) return;
    addToCart(button.dataset.productId);
  });
}

function renderCartPage() {
  const container = document.getElementById("cart-container");
  const summaryItems = document.getElementById("summary-items");
  const summaryTotal = document.getElementById("summary-total");
  const checkoutLink = document.getElementById("checkout-link");

  if (!container) return;

  const { entries, itemCount, totalPrice } = cartTotals();

  if (summaryItems) summaryItems.textContent = itemCount;
  if (summaryTotal) summaryTotal.textContent = formatCurrency(totalPrice);

  if (checkoutLink) {
    if (entries.length === 0) {
      checkoutLink.classList.add("disabled");
      checkoutLink.setAttribute("aria-disabled", "true");
      checkoutLink.addEventListener("click", preventEmptyCheckout);
    } else {
      checkoutLink.classList.remove("disabled");
      checkoutLink.removeAttribute("aria-disabled");
      checkoutLink.removeEventListener("click", preventEmptyCheckout);
    }
  }

  if (entries.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <h2>Tu carrito está vacío</h2>
        <p class="empty-text">Agrega un perfume desde el catálogo para iniciar tu compra.</p>
        <a class="btn btn-primary" href="catalogo.html">Ver catálogo</a>
      </div>
    `;
    return;
  }

  container.innerHTML = entries
    .map(
      (item) => `
        <article class="cart-item" data-product-id="${item.id}">
          <img class="cart-thumb" src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGE}';" />
          <div>
            <h2>${item.name}</h2>
            <p class="cart-meta">Precio unitario: ${formatCurrency(item.price)}</p>
            <p class="cart-line-total">Subtotal: ${formatCurrency(item.price * item.quantity)}</p>
          </div>
          <div class="cart-controls">
            <div class="quantity-control" aria-label="Cantidad para ${item.name}">
              <button type="button" data-action="decrease" aria-label="Disminuir cantidad">−</button>
              <input type="number" min="1" value="${item.quantity}" data-action="quantity" aria-label="Cantidad" />
              <button type="button" data-action="increase" aria-label="Aumentar cantidad">+</button>
            </div>
            <button class="btn btn-danger" type="button" data-action="remove">Eliminar</button>
          </div>
        </article>
      `
    )
    .join("");
}

function preventEmptyCheckout(event) {
  event.preventDefault();
}

function bindCartEvents() {
  const container = document.getElementById("cart-container");
  if (!container) return;

  container.addEventListener("click", (event) => {
    const item = event.target.closest(".cart-item");
    if (!item) return;

    const productId = item.dataset.productId;
    const currentQuantity = Number(getCart()[productId]) || 1;
    const action = event.target.dataset.action;

    if (action === "increase") setQuantity(productId, currentQuantity + 1);
    if (action === "decrease") setQuantity(productId, Math.max(1, currentQuantity - 1));
    if (action === "remove") removeFromCart(productId);
  });

  container.addEventListener("change", (event) => {
    if (event.target.dataset.action !== "quantity") return;
    const item = event.target.closest(".cart-item");
    if (!item) return;
    setQuantity(item.dataset.productId, event.target.value);
  });
}

function renderCheckout() {
  const itemsContainer = document.getElementById("checkout-items");
  const totalContainer = document.getElementById("checkout-total");
  const form = document.getElementById("checkout-form");
  if (!itemsContainer || !totalContainer || !form) return;

  const { entries, totalPrice } = cartTotals();

  if (entries.length === 0) {
    itemsContainer.innerHTML = `<p class="empty-text">No tienes productos en el carrito.</p>`;
    totalContainer.textContent = formatCurrency(0);
    form.querySelector("button[type='submit']").disabled = true;
    return;
  }

  itemsContainer.innerHTML = entries
    .map(
      (item) => `
        <div class="checkout-mini-item">
          <span>${item.name} × ${item.quantity}</span>
          <strong>${formatCurrency(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");
  totalContainer.textContent = formatCurrency(totalPrice);
}

function orderProductsText(order) {
  return order.items
    .map((item) => `${item.quantity} × ${item.name} — ${formatCurrency(item.subtotal)}`)
    .join("\n");
}

function getEmailConfig() {
  return window.NOIR_EMAIL_CONFIG || {};
}

function isPlaceholder(value) {
  return !value || String(value).includes("PON_AQUI");
}

function isEmailJsConfigured(config) {
  return Boolean(
    config &&
    !isPlaceholder(config.publicKey) &&
    !isPlaceholder(config.serviceId) &&
    !isPlaceholder(config.adminTemplateId) &&
    !isPlaceholder(config.customerTemplateId)
  );
}

function buildEmailParams(order) {
  const adminEmail = getEmailConfig().adminEmail || "ezelabstide@gmail.com";

  return {
    admin_email: adminEmail,
    to_email: order.customer.email,
    customer_email: order.customer.email,
    customer_phone: order.customer.phone,
    customer_address: order.customer.address,
    order_id: order.id,
    created_at: new Date(order.createdAt).toLocaleString("es-CO"),
    products: order.productsText,
    item_count: order.itemCount,
    total: formatCurrency(order.total),
    payment_message: "Un agente se pondrá en contacto con el cliente para confirmar el pago.",
    store_name: "Noir Essence"
  };
}

async function sendOrderWithEmailJS(order) {
  const config = getEmailConfig();

  if (!isEmailJsConfigured(config)) {
    return {
      ok: false,
      emailSent: false,
      adminEmailSent: false,
      message: "Falta configurar EmailJS en assets/js/email-config.js."
    };
  }

  if (!window.emailjs) {
    return {
      ok: false,
      emailSent: false,
      adminEmailSent: false,
      message: "No se pudo cargar EmailJS. Revisa tu conexión a internet o el script CDN."
    };
  }

  const params = buildEmailParams(order);

  try {
    window.emailjs.init({ publicKey: config.publicKey });

    const [adminResult, customerResult] = await Promise.allSettled([
      window.emailjs.send(config.serviceId, config.adminTemplateId, params),
      window.emailjs.send(config.serviceId, config.customerTemplateId, params)
    ]);

    const adminEmailSent = adminResult.status === "fulfilled";
    const emailSent = customerResult.status === "fulfilled";

    if (!adminEmailSent) console.error("No se envió el correo a la tienda:", adminResult.reason);
    if (!emailSent) console.error("No se envió el correo al cliente:", customerResult.reason);

    if (!adminEmailSent || !emailSent) {
      return {
        ok: false,
        emailSent,
        adminEmailSent,
        message: "EmailJS respondió, pero uno de los correos no se pudo enviar. Revisa los templates y los campos to_email/admin_email."
      };
    }

    return {
      ok: true,
      provider: "EmailJS",
      emailSent: true,
      adminEmailSent: true,
      message: "Correos enviados correctamente con EmailJS."
    };
  } catch (error) {
    console.warn("No se pudo enviar el pedido con EmailJS:", error);
    return {
      ok: false,
      emailSent: false,
      adminEmailSent: false,
      message: error?.text || error?.message || "No se pudieron enviar los correos con EmailJS."
    };
  }
}

function bindCheckoutForm() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const { entries, itemCount, totalPrice } = cartTotals();
    const message = document.getElementById("checkout-message");
    const submitButton = document.getElementById("place-order-btn");

    if (entries.length === 0) {
      if (message) message.textContent = "Tu carrito está vacío. Agrega productos antes de comprar.";
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const order = {
      id: `NE-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer: {
        email: String(formData.get("email") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        address: String(formData.get("address") || "").trim()
      },
      items: entries.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity
      })),
      itemCount,
      productsText: "",
      total: totalPrice
    };

    order.productsText = orderProductsText(order);

    if (message) message.textContent = "Enviando pedido y correos automáticos...";
    if (submitButton) submitButton.disabled = true;

    localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));

    const emailStatus = await sendOrderWithEmailJS(order);
    localStorage.setItem(EMAIL_STATUS_KEY, JSON.stringify(emailStatus));

    if (!emailStatus.ok) {
      if (message) message.textContent = emailStatus.message;
      if (submitButton) submitButton.disabled = false;
      return;
    }

    clearCart();
    window.location.href = "pedido.html";
  });
}

function renderSuccessPage() {
  const countdown = document.getElementById("countdown");
  const summary = document.getElementById("last-order-summary");
  const statusText = document.getElementById("order-status-text");
  if (!countdown) return;

  let order = null;
  let emailStatus = null;

  try {
    order = JSON.parse(localStorage.getItem(LAST_ORDER_KEY));
    emailStatus = JSON.parse(localStorage.getItem(EMAIL_STATUS_KEY));
  } catch (error) {
    console.warn("No se pudo leer el último pedido:", error);
  }

  if (summary && order) {
    summary.innerHTML = `
      <p><strong>Número de pedido:</strong> ${order.id}</p>
      <p><strong>Correo:</strong> ${order.customer.email}</p>
      <p><strong>Celular:</strong> ${order.customer.phone}</p>
      <p><strong>Dirección:</strong> ${order.customer.address}</p>
      <p><strong>Total:</strong> ${formatCurrency(order.total)}</p>
    `;
  }

  if (statusText && emailStatus) {
    statusText.textContent = emailStatus.emailSent
      ? "Tu pedido fue registrado correctamente. Recibirás un correo de confirmación y un agente se pondrá en contacto contigo para confirmar el pago."
      : "Tu pedido fue registrado. Recibirás un correo de confirmación y un agente se pondrá en contacto contigo para confirmar el pago.";
  }

  if (order) clearCart();

  let seconds = 5;
  countdown.textContent = seconds;
  const interval = window.setInterval(() => {
    seconds -= 1;
    countdown.textContent = seconds;
    if (seconds <= 0) {
      window.clearInterval(interval);
      window.location.href = "index.html";
    }
  }, 1000);
}

function setFooterYear() {
  document.querySelectorAll("#year").forEach((year) => {
    year.textContent = new Date().getFullYear();
  });
}

function boot() {
  setFooterYear();
  updateCartCount();
  renderCatalog();
  renderCartPage();
  bindCartEvents();
  renderCheckout();
  bindCheckoutForm();
  renderSuccessPage();
}

document.addEventListener("DOMContentLoaded", boot);
