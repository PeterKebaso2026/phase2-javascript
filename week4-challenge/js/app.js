const STORAGE_KEYS = {
  products: "duka_stock_products_v1",
  sales: "duka_stock_sales_v1",
};
const VALID_CATEGORIES = ["Food", "Drinks", "Household", "Personal care"];

function isValidProductShape(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    typeof item.id === "number" &&
    Number.isFinite(item.id) &&
    typeof item.name === "string" &&
    item.name.trim().length > 0 &&
    VALID_CATEGORIES.includes(item.category) &&
    typeof item.buyPrice === "number" &&
    item.buyPrice > 0 &&
    typeof item.sellPrice === "number" &&
    item.sellPrice >= item.buyPrice &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 0 &&
    Number.isInteger(item.reorderLevel) &&
    item.reorderLevel >= 0 &&
    typeof item.lastRestocked === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.lastRestocked)
  );
}

function isValidSaleShape(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    typeof item.productId === "number" &&
    typeof item.price === "number" &&
    item.price > 0 &&
    typeof item.soldAt === "string" &&
    !Number.isNaN(Date.parse(item.soldAt))
  );
}

function createSampleProducts() {
  return [
    {
      id: 1,
      name: "Unga (2kg)",
      category: "Food",
      buyPrice: 180,
      sellPrice: 210,
      quantity: 24,
      reorderLevel: 10,
      lastRestocked: daysAgoISO(3),
    },
    {
      id: 2,
      name: "Cooking Oil (1L)",
      category: "Food",
      buyPrice: 260,
      sellPrice: 310,
      quantity: 6,
      reorderLevel: 6,
      lastRestocked: daysAgoISO(5),
    },
    {
      id: 3,
      name: "Sugar (1kg)",
      category: "Food",
      buyPrice: 145,
      sellPrice: 170,
      quantity: 0,
      reorderLevel: 8,
      lastRestocked: daysAgoISO(9),
    },
    {
      id: 4,
      name: "Soda (500ml)",
      category: "Drinks",
      buyPrice: 45,
      sellPrice: 60,
      quantity: 30,
      reorderLevel: 12,
      lastRestocked: daysAgoISO(1),
    },
    {
      id: 5,
      name: "Washing Powder (500g)",
      category: "Household",
      buyPrice: 120,
      sellPrice: 150,
      quantity: 4,
      reorderLevel: 5,
      lastRestocked: daysAgoISO(7),
    },
    {
      id: 6,
      name: "Bathing Soap (Bar)",
      category: "Personal care",
      buyPrice: 55,
      sellPrice: 75,
      quantity: 18,
      reorderLevel: 6,
      lastRestocked: daysAgoISO(0),
    },
  ];
}

function loadProducts() {
  const raw = localStorage.getItem(STORAGE_KEYS.products);
  if (raw === null) {
    const samples = createSampleProducts();
    saveProducts(samples);
    return samples;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidProductShape) : [];
  } catch {
    return [];
  }
}

function loadSales() {
  const raw = localStorage.getItem(STORAGE_KEYS.sales);
  if (raw === null) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidSaleShape) : [];
  } catch {
    return [];
  }
}

function saveProducts(list) {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(list));
}
function saveSales(list) {
  localStorage.setItem(STORAGE_KEYS.sales, JSON.stringify(list));
}
function saveState() {
  saveProducts(state.products);
  saveSales(state.sales);
}

const state = {
  products: [],
  sales: [],
  currentFilter: "all",
  searchTerm: "",
  editingId: null,
  restockingId: null,
};
const el = {
  todayDate: document.getElementById("today-date"),
  liveStatus: document.getElementById("live-status"),
  metricProducts: document.getElementById("metric-products"),
  metricUnits: document.getElementById("metric-units"),
  metricValue: document.getElementById("metric-value"),
  metricProfit: document.getElementById("metric-profit"),
  metricSalesCount: document.getElementById("metric-sales-count"),
  metricSalesValue: document.getElementById("metric-sales-value"),
  form: document.getElementById("product-form"),
  inputName: document.getElementById("prod-name"),
  inputCategory: document.getElementById("prod-category"),
  inputBuy: document.getElementById("prod-buy"),
  inputSell: document.getElementById("prod-sell"),
  inputQty: document.getElementById("prod-qty"),
  inputReorder: document.getElementById("prod-reorder"),
  errName: document.getElementById("err-name"),
  errCategory: document.getElementById("err-category"),
  errBuy: document.getElementById("err-buy"),
  errSell: document.getElementById("err-sell"),
  errQty: document.getElementById("err-qty"),
  errReorder: document.getElementById("err-reorder"),
  searchInput: document.getElementById("search-input"),
  filterBar: document.querySelector(".filter-bar"),
  filterButtons: document.querySelectorAll(".filter-btn"),
  emptyState: document.getElementById("empty-state"),
  productList: document.getElementById("product-list"),
  productTemplate: document.getElementById("product-template"),
};

function formatLocalISO(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function todayISO() {
  return formatLocalISO(new Date());
}
function daysAgoISO(days) {
  const copy = new Date();
  copy.setDate(copy.getDate() - days);
  return formatLocalISO(copy);
}
function daysSince(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const now = new Date();
  return Math.max(
    0,
    Math.round(
      (new Date(now.getFullYear(), now.getMonth(), now.getDate()) -
        new Date(y, m - 1, d)) /
        86_400_000,
    ),
  );
}
function formatRestockedLabel(isoDate) {
  const d = daysSince(isoDate);
  return d === 0
    ? "Restocked today"
    : d === 1
      ? "Restocked 1 day ago"
      : `Restocked ${d} days ago`;
}
function isSoldToday(isoTimestamp) {
  return formatLocalISO(new Date(isoTimestamp)) === todayISO();
}
function formatKSh(amount) {
  return `KSh ${Number(amount).toLocaleString("en-KE", { maximumFractionDigits: 2 })}`;
}
function getStockStatus(product) {
  if (product.quantity === 0)
    return { label: "Out of stock", className: "status-out" };
  if (product.quantity <= product.reorderLevel)
    return { label: "Low stock", className: "status-low" };
  return { label: "In stock", className: "status-in" };
}
function announce(message) {
  el.liveStatus.textContent = message;
}
function getNextId() {
  return state.products.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
const FILTERS = {
  all: () => true,
  low: (p) => p.quantity <= p.reorderLevel,
  Food: (p) => p.category === "Food",
  Drinks: (p) => p.category === "Drinks",
  Household: (p) => p.category === "Household",
  "Personal care": (p) => p.category === "Personal care",
};

function validateProductFields(values, ignoreId = null) {
  const errors = {},
    name = values.name.trim(),
    buyPrice = Number(values.buyPrice),
    sellPrice = Number(values.sellPrice),
    reorderLevel = Number(values.reorderLevel);
  if (!name) errors.name = "Product name is required.";
  else if (
    state.products.some(
      (p) => p.id !== ignoreId && p.name.toLowerCase() === name.toLowerCase(),
    )
  )
    errors.name = "A product with this name already exists.";
  if (
    values.category !== undefined &&
    !VALID_CATEGORIES.includes(values.category)
  )
    errors.category = "Choose a valid category.";
  if (values.buyPrice === "" || !Number.isFinite(buyPrice) || buyPrice <= 0)
    errors.buyPrice = "Buying price must be a positive number.";
  if (values.sellPrice === "" || !Number.isFinite(sellPrice) || sellPrice <= 0)
    errors.sellPrice = "Selling price must be a positive number.";
  else if (!errors.buyPrice && sellPrice < buyPrice)
    errors.sellPrice = "Selling price cannot be below buying price.";
  if (values.quantity !== undefined) {
    const q = Number(values.quantity);
    if (values.quantity === "" || !Number.isInteger(q) || q < 0)
      errors.quantity = "Quantity must be a whole number of 0 or more.";
  }
  if (
    values.reorderLevel === "" ||
    !Number.isInteger(reorderLevel) ||
    reorderLevel < 0
  )
    errors.reorderLevel = "Reorder level must be a whole number of 0 or more.";
  return errors;
}

function clearAddFormErrors() {
  [
    [el.inputName, el.errName],
    [el.inputCategory, el.errCategory],
    [el.inputBuy, el.errBuy],
    [el.inputSell, el.errSell],
    [el.inputQty, el.errQty],
    [el.inputReorder, el.errReorder],
  ].forEach(([i, e]) => {
    i.removeAttribute("aria-invalid");
    e.textContent = "";
  });
}
function showAddFormErrors(errors) {
  let first = null;
  [
    ["name", el.inputName, el.errName],
    ["category", el.inputCategory, el.errCategory],
    ["buyPrice", el.inputBuy, el.errBuy],
    ["sellPrice", el.inputSell, el.errSell],
    ["quantity", el.inputQty, el.errQty],
    ["reorderLevel", el.inputReorder, el.errReorder],
  ].forEach(([k, i, e]) => {
    if (errors[k]) {
      i.setAttribute("aria-invalid", "true");
      e.textContent = errors[k];
      if (!first) first = i;
    }
  });
  if (first) first.focus();
}

function addProduct(data) {
  const product = {
    id: getNextId(),
    name: data.name.trim(),
    category: data.category,
    buyPrice: Number(data.buyPrice),
    sellPrice: Number(data.sellPrice),
    quantity: Number(data.quantity),
    reorderLevel: Number(data.reorderLevel),
    lastRestocked: todayISO(),
  };
  state.products.unshift(product);
  saveState();
  render();
  announce(`Added ${product.name}.`);
}
function sellOne(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product || product.quantity === 0) return;
  product.quantity -= 1;
  state.sales.push({
    productId: product.id,
    price: product.sellPrice,
    soldAt: new Date().toISOString(),
  });
  saveState();
  render();
  announce(`Sold 1 ${product.name}. ${product.quantity} left.`);
}
function restockProduct(productId, units) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;
  product.quantity += units;
  product.lastRestocked = todayISO();
  state.restockingId = null;
  saveState();
  render();
  announce(`Restocked ${product.name} with ${units} units.`);
}
function updateProduct(productId, patch) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;
  product.name = patch.name.trim();
  product.buyPrice = Number(patch.buyPrice);
  product.sellPrice = Number(patch.sellPrice);
  product.reorderLevel = Number(patch.reorderLevel);
  state.editingId = null;
  saveState();
  render();
  announce(`Updated ${product.name}.`);
}
function deleteProduct(productId) {
  const idx = state.products.findIndex((p) => p.id === productId);
  if (idx === -1) return;
  const removed = state.products[idx];
  state.products.splice(idx, 1);
  if (state.editingId === productId) state.editingId = null;
  if (state.restockingId === productId) state.restockingId = null;
  saveState();
  render();
  announce(`Deleted ${removed.name}.`);
}

function renderSummary() {
  const todaysSales = state.sales.filter((s) => isSoldToday(s.soldAt));
  el.metricProducts.textContent = String(state.products.length);
  el.metricUnits.textContent = String(
    state.products.reduce((s, p) => s + p.quantity, 0),
  );
  el.metricValue.textContent = formatKSh(
    state.products.reduce((s, p) => s + p.buyPrice * p.quantity, 0),
  );
  el.metricProfit.textContent = formatKSh(
    state.products.reduce(
      (s, p) => s + (p.sellPrice - p.buyPrice) * p.quantity,
      0,
    ),
  );
  el.metricSalesCount.textContent = String(todaysSales.length);
  el.metricSalesValue.textContent = formatKSh(
    todaysSales.reduce((s, x) => s + x.price, 0),
  );
}

function renderFilterCounts() {
  el.filterButtons.forEach((btn) => {
    const key = btn.dataset.filter;
    btn.setAttribute("aria-pressed", String(key === state.currentFilter));
    const count = state.products.filter(FILTERS[key] || FILTERS.all).length;
    const countEl = btn.querySelector(".filter-count");
    if (countEl) countEl.textContent = String(count);
  });
}

function getEmptyMessage(visibleCount) {
  if (visibleCount > 0) return "";
  if (state.products.length === 0)
    return "No products yet. Add your first item using the form above.";
  const term = state.searchTerm.trim();
  if (term && state.currentFilter !== "all")
    return `No products match "${term}" in ${state.currentFilter === "low" ? "Low stock" : state.currentFilter}.`;
  if (term) return `No products match "${term}".`;
  if (state.currentFilter === "low")
    return "Great news — no products are low or out of stock right now.";
  return `No products found in ${state.currentFilter}.`;
}

function renderProducts() {
  const predicate = FILTERS[state.currentFilter] || FILTERS.all,
    query = state.searchTerm.trim().toLowerCase();
  const visible = state.products.filter(
    (p) => predicate(p) && p.name.toLowerCase().includes(query),
  );
  el.productList.textContent = "";
  const emptyMessage = getEmptyMessage(visible.length);
  if (emptyMessage) {
    el.emptyState.textContent = emptyMessage;
    el.emptyState.hidden = false;
    return;
  }
  el.emptyState.hidden = true;
  const fragment = document.createDocumentFragment();
  visible.forEach((product) => {
    const clone = el.productTemplate.content.cloneNode(true),
      card = clone.querySelector(".product-card");
    card.dataset.id = String(product.id);
    clone.querySelector(".product-name").textContent = product.name;
    clone.querySelector(".category-pill").textContent = product.category;
    clone.querySelector(".restocked-text").textContent = formatRestockedLabel(
      product.lastRestocked,
    );
    const status = getStockStatus(product),
      badge = clone.querySelector(".status-badge");
    badge.textContent = status.label;
    badge.classList.add(status.className);
    clone.querySelector(".stat-sell").textContent = formatKSh(
      product.sellPrice,
    );
    clone.querySelector(".stat-buy").textContent = formatKSh(product.buyPrice);
    clone.querySelector(".stat-qty").textContent = `${product.quantity} units`;
    clone.querySelector(".stat-reorder").textContent =
      `${product.reorderLevel} units`;
    const sellBtn = clone.querySelector('[data-action="sell"]');
    sellBtn.disabled = product.quantity === 0;
    sellBtn.setAttribute("aria-label", `Sell 1 ${product.name}`);
    clone
      .querySelector('[data-action="restock"]')
      .setAttribute("aria-label", `Restock ${product.name}`);
    clone
      .querySelector('[data-action="edit"]')
      .setAttribute("aria-label", `Edit ${product.name}`);
    clone
      .querySelector('[data-action="delete"]')
      .setAttribute("aria-label", `Delete ${product.name}`);
    const editForm = clone.querySelector(".edit-form");
    if (state.editingId === product.id) {
      editForm.hidden = false;
      editForm.elements.name.value = product.name;
      editForm.elements.buyPrice.value = String(product.buyPrice);
      editForm.elements.sellPrice.value = String(product.sellPrice);
      editForm.elements.reorderLevel.value = String(product.reorderLevel);
    }
    const restockForm = clone.querySelector(".restock-form");
    if (state.restockingId === product.id) restockForm.hidden = false;
    fragment.appendChild(clone);
  });
  el.productList.appendChild(fragment);
}

function render() {
  renderSummary();
  renderFilterCounts();
  renderProducts();
}

function bindListeners() {
  el.form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAddFormErrors();
    const v = {
      name: el.inputName.value,
      category: el.inputCategory.value,
      buyPrice: el.inputBuy.value,
      sellPrice: el.inputSell.value,
      quantity: el.inputQty.value,
      reorderLevel: el.inputReorder.value,
    };
    const errs = validateProductFields(v);
    if (Object.keys(errs).length) return showAddFormErrors(errs);
    addProduct(v);
    el.form.reset();
    el.inputName.focus();
  });
  el.form.addEventListener("reset", clearAddFormErrors);
  el.filterBar.addEventListener("click", (e) => {
    const b = e.target.closest(".filter-btn");
    if (!b) return;
    state.currentFilter = b.dataset.filter;
    render();
  });
  el.searchInput.addEventListener("input", (e) => {
    state.searchTerm = e.target.value;
    renderProducts();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/") return;
    const t = document.activeElement?.tagName;
    if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT") return;
    e.preventDefault();
    el.searchInput.focus();
  });
  el.productList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");
    if (!b) return;
    const card = b.closest(".product-card");
    if (!card) return;
    const id = Number(card.dataset.id),
      a = b.dataset.action;
    if (a === "sell") return sellOne(id);
    if (a === "restock") {
      state.restockingId = state.restockingId === id ? null : id;
      state.editingId = null;
      renderProducts();
      el.productList
        .querySelector(
          `.product-card[data-id="${id}"] .restock-form input[name="units"]`,
        )
        ?.focus();
      return;
    }
    if (a === "edit") {
      state.editingId = state.editingId === id ? null : id;
      state.restockingId = null;
      renderProducts();
      el.productList
        .querySelector(
          `.product-card[data-id="${id}"] .edit-form input[name="name"]`,
        )
        ?.focus();
      return;
    }
    if (a === "cancel-edit") {
      state.editingId = null;
      return renderProducts();
    }
    if (a === "cancel-restock") {
      state.restockingId = null;
      return renderProducts();
    }
    if (a === "delete") {
      const p = state.products.find((x) => x.id === id);
      if (!p || !window.confirm(`Delete "${p.name}" from stock?`)) return;
      const next = card.nextElementSibling || card.previousElementSibling,
        focusId = next ? next.dataset.id : null;
      deleteProduct(id);
      (focusId
        ? el.productList.querySelector(
            `.product-card[data-id="${focusId}"] [data-action="edit"]`,
          )
        : el.searchInput
      )?.focus();
    }
  });
  el.productList.addEventListener("submit", (e) => {
    const card = e.target.closest(".product-card");
    if (!card) return;
    const id = Number(card.dataset.id);
    if (e.target.classList.contains("edit-form")) {
      e.preventDefault();
      const f = e.target,
        err = f.querySelector(".edit-error");
      const v = {
        name: f.elements.name.value,
        buyPrice: f.elements.buyPrice.value,
        sellPrice: f.elements.sellPrice.value,
        reorderLevel: f.elements.reorderLevel.value,
      };
      const errs = validateProductFields(v, id),
        msgs = Object.values(errs);
      if (msgs.length) {
        err.textContent = msgs[0];
        return;
      }
      err.textContent = "";
      updateProduct(id, v);
    }
    if (e.target.classList.contains("restock-form")) {
      e.preventDefault();
      const f = e.target,
        err = f.querySelector(".restock-error"),
        units = Number(f.elements.units.value);
      if (
        f.elements.units.value === "" ||
        !Number.isInteger(units) ||
        units <= 0
      ) {
        err.textContent = "Enter a whole number greater than 0.";
        f.elements.units.focus();
        return;
      }
      err.textContent = "";
      restockProduct(id, units);
    }
  });
}

function start() {
  el.todayDate.textContent = new Date().toLocaleDateString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  state.products = loadProducts();
  state.sales = loadSales();
  bindListeners();
  render();
}
start();
