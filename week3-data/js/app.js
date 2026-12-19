"use strict";

function formatKsh(value) {
  return `KSh ${Number(value).toLocaleString("en-KE")}`;
}

const priceTable = document.getElementById("price-table");
const outputList = document.getElementById("output");

// Example: 1 kg to 10 kg tomatoes at KSh 120/kg
for (let kilos = 1; kilos <= 10; kilos++) {
  console.log(`${kilos} kg: ${formatKsh(kilos * 120)}`);
}
function renderTomatoPriceTable(tableEl, pricePerKg = 120, maxKilos = 10) {
  tableEl.textContent = "";

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  for (const label of ["Weight", "Tomato Price"]) {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = label;
    headerRow.appendChild(th);
  }

  thead.appendChild(headerRow);
  tableEl.appendChild(thead);

  const tbody = document.createElement("tbody");

  for (let kilos = 1; kilos <= maxKilos; kilos++) {
    const tr = document.createElement("tr");

    const weightTd = document.createElement("td");
    weightTd.textContent = `${kilos} kg`;

    const priceTd = document.createElement("td");
    priceTd.textContent = formatKsh(kilos * pricePerKg);

    tr.append(weightTd, priceTd);
    tbody.appendChild(tr);
  }

  tableEl.appendChild(tbody);
}

renderTomatoPriceTable(priceTable);
function renderScaleSavingsSummary(listEl, target = 5000, dailySaving = 350) {
  let saved = 0;
  let days = 0;

  while (saved < target) {
    saved += dailySaving;
    days++;
  }

  const li = document.createElement("li");
  li.textContent = `Weighing scale target (${formatKsh(target)}): reached in ${days} days (${formatKsh(saved)} saved at ${formatKsh(dailySaving)}/day).`;
  listEl.appendChild(li);
}

renderScaleSavingsSummary(outputList);
for (let n = 5; n <= 100; n++) {
  if (n % 5 !== 0) {
    continue;
  }
  console.log(n);
}
for (let n = 5; n <= 100; n += 5) {
  console.log(n);
}
let remainingKg = 37;
const orderSizeKg = 4;
let fullOrders = 0;

while (remainingKg >= orderSizeKg) {
  remainingKg -= orderSizeKg;
  fullOrders++;
}

console.log(`Full orders: ${fullOrders}, leftover: ${remainingKg} kg`); // 9 full orders, 1 kg left
{
  const totalKg = 37;
  const orderSizeKg = 4;
  const fullOrders = Math.floor(totalKg / orderSizeKg); // 9
  const leftoverKg = totalKg % orderSizeKg; // 1
  console.log(`Math check: ${fullOrders} full orders, ${leftoverKg} kg left`);
}

function renderOrderCapacitySummary(listEl, totalKg = 37, orderSizeKg = 4) {
  let remainingKg = totalKg;
  let fullOrders = 0;

  while (remainingKg >= orderSizeKg) {
    remainingKg -= orderSizeKg;
    fullOrders++;
  }

  const leftoverKg = totalKg % orderSizeKg;
  const li = document.createElement("li");
  li.textContent = `Stock check (${totalKg} kg at ${orderSizeKg} kg/order): ${fullOrders} full orders, ${leftoverKg} kg left.`;
  listEl.appendChild(li);
}

renderOrderCapacitySummary(outputList);
// Chapter 4 Experiment 1: Count non-space characters in a Kenyan phone number
{
  const phone = "0712 345 678";
  let digits = 0;

  for (let i = 0; i < phone.length; i++) {
    if (phone[i] === " ") {
      continue;
    }
    digits++;
  }

  console.log(`Digits in "${phone}": ${digits}`); // 10
}

// Chapter 4 Experiment 2: Nested loop multiplication grid & iteration count
{
  const maxRows = 3;
  const maxCols = 5;
  let iterations = 0;

  for (let row = 1; row <= maxRows; row++) {
    let line = "";
    for (let col = 1; col <= maxCols; col++) {
      iterations++;
      line += String(row * col).padStart(4);
    }
    console.log(line);
  }

  console.log(
    `Total inner iterations for ${maxRows}x${maxCols}: ${iterations}`,
  ); // 15
}
{
  const outputEl = document.querySelector("#output");
  const FREEZER_PRICE = 18000;
  const WEEKLY_SAVING = 2500;

  let saved = 0;
  let week = 0;

  while (saved < FREEZER_PRICE) {
    week++;
    saved += WEEKLY_SAVING;

    const li = document.createElement("li");
    li.textContent = `Week ${week}: ${formatKsh(saved)}`;
    if (saved >= FREEZER_PRICE) {
      li.classList.add("goal");
      li.textContent += " (goal reached!)";
    }
    outputEl.append(li);
  }
}
{
  const tableEl = document.querySelector("#price-table");
  const PRICE_PER_KG = 120;
  const VAT_RATE = 0.16;

  // Replace existing rows if re-rendering on the same table
  tableEl.querySelectorAll("tbody").forEach((tb) => tb.remove());
  const tbody = document.createElement("tbody");

  for (let halfKilos = 1; halfKilos <= 10; halfKilos++) {
    const kilos = halfKilos * 0.5;
    const basePrice = kilos * PRICE_PER_KG;
    const withVat = basePrice * (1 + VAT_RATE);

    const tr = document.createElement("tr");

    const weightTd = document.createElement("td");
    weightTd.textContent = `${kilos} kg`;

    const baseTd = document.createElement("td");
    baseTd.textContent = formatKsh(basePrice);

    const vatTd = document.createElement("td");
    vatTd.textContent = formatKsh(withVat);

    tr.append(weightTd, baseTd, vatTd);
    tbody.append(tr);
  }

  tableEl.append(tbody);
}
{
  const text = "Mama Mboga Fresh, Kangemi Market";
  let countA = 0;

  for (let i = 0; i < text.length; i++) {
    if (text[i].toLowerCase() === "a") {
      countA++;
    }
  }

  console.log(`Count of "a" (case-insensitive) in "${text}": ${countA}`); // 4
}
// Chapter 2 Experiment: Basket & queue operations (push, pop, indexOf, splice)
{
  const basket = [];

  // push() adds to the end and returns the new length
  const lenAfterPush = basket.push("Tomatoes", "Onions", "Sukuma", "Avocados");
  console.log("After push:", basket, "Length:", lenAfterPush);

  // pop() removes and returns the last item
  const poppedItem = basket.pop();
  console.log("Popped item:", poppedItem, "Basket now:", basket);

  // Safe remove by value using indexOf() + splice()
  const itemToRemove = "Onions";
  const removeIndex = basket.indexOf(itemToRemove);
  if (removeIndex !== -1) {
    const removed = basket.splice(removeIndex, 1); // returns an array of removed item(s)
    console.log("Removed:", removed, "Basket after splice:", basket);
  }

  // Safe check when an item is NOT in the array (-1 trap)
  const missingIndex = basket.indexOf("Mangoes");
  console.log("Mangoes index:", missingIndex);
  if (missingIndex !== -1) {
    basket.splice(missingIndex, 1);
  } else {
    console.log("Mangoes not in basket; skipped splice(-1, 1).");
  }
}
// Chapter 3 Worked Example: Daily sales summary & parallel stock check
{
  const sales = [450, 1200, 300, 980, 75];

  // 1. Total sales (for...of)
  let totalSales = 0;
  for (const sale of sales) {
    totalSales += sale;
  }

  // 2. Largest single sale
  let largestSale = sales[0];
  for (const sale of sales) {
    if (sale > largestSale) {
      largestSale = sale;
    }
  }

  // 3. Count high-value sales (>= KSh 1,000)
  let bigSalesCount = 0;
  for (const sale of sales) {
    if (sale >= 1000) {
      bigSalesCount++;
    }
  }

  // 4. Build a new list without mutating `sales`
  const salesWithVat = [];
  for (const sale of sales) {
    salesWithVat.push(Math.round(sale * 1.16));
  }

  console.log("Total:", formatKsh(totalSales));
  console.log("Largest:", formatKsh(largestSale));
  console.log("Sales >= KSh 1,000:", bigSalesCount);
  console.log("With 16% VAT:", salesWithVat);

  // 5. Parallel arrays with index-based `for` loop
  const products = ["Tomatoes", "Onions", "Sukuma"];
  const prices = [120, 80, 20];

  for (let i = 0; i < products.length; i++) {
    console.log(`${i + 1}. ${products[i]} — ${formatKsh(prices[i])}/kg`);
  }
}
// Chapter 4 Worked Example: split, join, copying & combining stock lists
{
  // 1. Clean a messy comma-separated string using split() + trim() + join()
  const typedStock =
    "  tomatoes, onions ,, sukuma ,  avocados , carrots , potatoes , bananas , ";
  const cleanStock = [];

  for (const part of typedStock.split(",")) {
    const item = part.trim();
    if (item !== "") {
      cleanStock.push(item);
    }
  }

  console.log("Clean array:", cleanStock); // ['tomatoes', 'onions', 'sukuma', 'avocados']
  console.log("Display text:", cleanStock.join(", ")); // 'tomatoes, onions, sukuma, avocados'

  // 2. Reference alias vs. safe copy with slice()
  const alias = cleanStock;
  const copy = cleanStock.slice();

  copy.push("mangoes"); // only modifies `copy`
  console.log("Original length:", cleanStock.length); // 4
  console.log("Alias length:", alias.length); // 4 (points to the same array as cleanStock)
  console.log("Copy length:", copy.length); // 5

  // 3. Combine arrays without mutating the originals using concat()
  const morningDeliveries = ["Carrots", "Cabbage"];
  const allProducts = cleanStock.concat(morningDeliveries);
  console.log("Combined:", allProducts);

  // 4. Verify with Array.isArray() & remember === checks identity, not contents
  console.log("Is array?", Array.isArray(allProducts)); // true
  console.log("Same reference? cleanStock === alias:", cleanStock === alias); // true
  console.log(
    "Same contents, different array? ['a'] === ['a']:",
    ["a"] === ["a"],
  ); // false
}
// Chapter 5: Stock list on the page (state-and-render + practice features)
{
  const stock = ["Tomatoes", "Onions", "Sukuma"]; // state

  const addForm = document.querySelector("#add-form");
  const newProductInput = document.querySelector("#new-product");
  const removeLastBtn = document.querySelector("#remove-last");
  const bulkAddForm = document.querySelector("#bulk-add-form");
  const bulkProductsInput = document.querySelector("#bulk-products");
  const stockList = document.querySelector("#stock-list");
  const stockCount = document.querySelector("#stock-count");

  function hasProductIgnoreCase(candidateName) {
    const target = candidateName.toLowerCase();
    for (const item of stock) {
      if (item.toLowerCase() === target) {
        return true;
      }
    }
    return false;
  }

  function renderStock() {
    stockList.textContent = "";
    for (let i = 0; i < stock.length; i++) {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. ${stock[i]}`;
      stockList.append(li);
    }
    const word = stock.length === 1 ? "product" : "products";
    if (stockCount) {
      stockCount.textContent = `${stock.length} ${word} in stock`;
    }
  }

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = newProductInput.value.trim();
    if (name === "" || hasProductIgnoreCase(name)) {
      return;
    }
    stock.push(name);
    newProductInput.value = "";

    if (stockCount) {
      stockCount.textContent = `${stock.length} items in stock`;
    }
    renderStock();
  });

  removeLastBtn.addEventListener("click", () => {
    if (stock.length === 0) {
      return;
    }
    stock.pop();
    renderStock();
  });

  bulkAddForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const rawText = bulkProductsInput.value;
    for (const part of rawText.split(",")) {
      const name = part.trim();
      if (name !== "" && !hasProductIgnoreCase(name)) {
        stock.push(name);
      }
    }
    bulkProductsInput.value = "";
    renderStock();
  });

  renderStock();
}
const products = ["Tomatoes", "Onions", "Sukuma", "Avocados"];

products.forEach((product) => {
  console.log(product);
});

for (const product of products) {
  console.log(product);
}
products.forEach((product, index) => {
  console.log(`${index + 1}. ${product}`);
});
// 1. Tomatoes
// 2. Onions ...
function shout(product) {
  console.log(product.toUpperCase());
}

products.forEach(shout); // pass the function itself

// Wrong: calls shout once, passes its result
// products.forEach(shout());
const prices = [120, 80, 20, 30];
let total = 0;

prices.forEach((price) => {
  total += price;
});

console.log(total); // 250

const withVat = prices.map((price) => price * 1.16);

console.log(withVat); // [139.2, 92.8, 23.2, 34.8]
console.log(prices); // [120, 80, 20, 30]  (unchanged)
const a = prices.map((price) => price * 2); // [240, 160, 40, 60]
const b = prices.map((price) => {
  price * 2;
}); // [undefined x 4]
const c = prices.map((price) => {
  return price * 2;
}); // [240, 160, 40, 60]
const labels = prices.map(formatKsh);
console.log(labels);
// ['KSh 120.00', 'KSh 80.00', 'KSh 20.00', 'KSh 30.00']

const shortNames = products.map((name) => name.slice(0, 3).toUpperCase());
console.log(shortNames); // ['TOM', 'ONI', 'SUK', 'AVO']
const lines = products.map((name, i) => `${name}: ${formatKsh(prices[i])}`);
console.log(lines.join("\n"));
// Tomatoes: KSh 120.00
// Onions: KSh 80.00 ...
{
  const prices = [120, 80, 20, 30, 250];

  const cheap = prices.filter((price) => price < 100);
  console.log(cheap); // [80, 20, 30]
  console.log(prices); // [120, 80, 20, 30, 250] (unchanged)
}
{
  const products = ["Tomatoes", "Onions", "Sukuma", "Spinach", "Avocados"];

  const startsWithS = products.filter((name) => name.startsWith("S"));
  console.log(startsWithS); // ['Sukuma', 'Spinach']

  const longNames = products.filter((name) => name.length > 6);
  console.log(longNames); // ['Tomatoes', 'Spinach', 'Avocados']
}
{
  const products = ["Tomatoes", "Onions", "Sukuma", "Spinach", "Avocados"];

  function search(list, term) {
    const wanted = term.trim().toLowerCase();
    return list.filter((name) => name.toLowerCase().includes(wanted));
  }

  console.log(search(products, "ON")); // ['Onions']
  console.log(search(products, "a")); // ['Tomatoes', 'Sukuma', 'Spinach', 'Avocados']
  console.log(search(products, "kale")); // []
}
{
  const sales = [450, 1200, 80, 3000, 950];
  const midSized = sales.filter((amount) => amount >= 100 && amount <= 1000);
  console.log(midSized); // [450, 950]
}
{
  const names = ["Tomatoes", "Onions", "Sukuma", "Avocados"];
  const costs = [120, 80, 20, 30];

  const cheapNames = names.filter((name, i) => costs[i] < 100);
  console.log(cheapNames); // ['Onions', 'Sukuma', 'Avocados']
}
{
  const sales = [450, 1200, 80, 3000, 950];

  const firstBig = sales.find((amount) => amount > 1000);
  console.log(firstBig); // 1200

  const huge = sales.find((amount) => amount > 10000);
  console.log(huge); // undefined

  if (huge === undefined) {
    console.log("No sale over KSh 10,000 today");
  }
}

{
  const products = ["Tomatoes", "Onions", "Sukuma"];
  const i = products.findIndex((name) => name.toLowerCase() === "onions");
  console.log(i); // 1

  if (i !== -1) {
    products.splice(i, 1);
  }
  console.log(products); // ['Tomatoes', 'Sukuma']
}

{
  const stockKg = [12, 0, 5, 30];

  const anySoldOut = stockKg.some((kg) => kg === 0);
  const allInStock = stockKg.every((kg) => kg > 0);
  const allPositive = stockKg.every((kg) => kg >= 0);

  console.log({ anySoldOut, allInStock, allPositive });
  // { anySoldOut: true, allInStock: false, allPositive: true }

  const fields = ["Amina", "0712345678", ""];
  if (fields.some((value) => value.trim() === "")) {
    console.log("Please fill in every field");
  }
}
{
  const names = ["Tomatoes", "Onions", "Sukuma", "Spinach", "Avocados"];
  const costs = [120, 80, 20, 40, 30];

  const searchInput = document.querySelector("#search");
  const under100 = document.querySelector("#under-100");
  const results = document.querySelector("#results");
  const resultsCount = document.querySelector("#results-count");

  function matchingIndexes() {
    const term = searchInput.value.trim().toLowerCase();
    return names
      .map((name, i) => i) // [0, 1, 2, 3, 4]
      .filter((i) => names[i].toLowerCase().includes(term))
      .filter((i) => !under100.checked || costs[i] < 100);
  }

  function renderResults() {
    const found = matchingIndexes();
    results.textContent = "";
    found.forEach((i) => {
      const li = document.createElement("li");
      li.textContent = `${names[i]}: ${formatKsh(costs[i])}`;
      results.append(li);
    });
    resultsCount.textContent =
      found.length === 0
        ? "No products match"
        : `${found.length} of ${names.length} products`;
  }

  searchInput.addEventListener("input", renderResults);
  under100.addEventListener("change", renderResults);
  renderResults();
}
const sales = [450, 1200, 80, 3000, 950];

function summarizeSales(amounts) {
  if (!Array.isArray(amounts) || amounts.length === 0) {
    return { total: 0, biggest: null, over1000Count: 0, average: 0 };
  }

  const total = amounts.reduce((sum, amount) => sum + amount, 0);
  const biggest = amounts.reduce(
    (max, amount) => (amount > max ? amount : max),
    amounts[0],
  );
  const over1000Count = amounts.reduce(
    (count, amount) => (amount > 1000 ? count + 1 : count),
    0,
  );
  const average = total / amounts.length;

  return { total, biggest, over1000Count, average };
}
function getSortedStockNames(stock) {
  return stock
    .slice()
    .sort((a, b) =>
      String(a).localeCompare(String(b), undefined, { sensitivity: "base" }),
    );
}
function renderStockList(stock) {
  const listEl = document.getElementById("stock-list");
  if (!listEl) return;

  const sorted = getSortedStockNames(stock);
  listEl.innerHTML = sorted
    .map((item, idx) => `<li>${idx + 1}. ${item}</li>`)
    .join("");
}
function getSortedNumbers(values, direction = "asc") {
  const copy = values.slice();
  return direction === "desc"
    ? copy.sort((a, b) => b - a)
    : copy.sort((a, b) => a - b);
}
function getTopSalesPipeline(sales, minAmount = 0, limit = 3) {
  return sales
    .filter((amount) => amount >= minAmount)
    .slice()
    .sort((a, b) => b - a)
    .slice(0, limit);
}
function summarizeTopSales(sales, minAmount = 0, limit = 3) {
  const topSales = getTopSalesPipeline(sales, minAmount, limit);
  const total = topSales.reduce((sum, amount) => sum + amount, 0);
  const formattedList = topSales.map((amount) => formatKsh(amount));

  return {
    items: topSales,
    formattedList,
    total,
    formattedTotal: formatKsh(total),
  };
}

function renderTopSalesPipeline(sales, minAmount = 0, limit = 3) {
  const target = document.getElementById("top-sales-pipeline");
  if (!target) return;

  const summary = summarizeTopSales(sales, minAmount, limit);
  if (summary.items.length === 0) {
    target.textContent = "Top sales: none in range.";
    return;
  }

  target.textContent =
    `Top ${summary.items.length} sales: ${summary.formattedList.join(", ")} ` +
    `(Subtotal: ${summary.formattedTotal})`;
}
const saleForm = document.querySelector("#sale-form");
const saleAmount = document.querySelector("#sale-amount");
const clearDayBtn = document.querySelector("#clear-day-btn");
const summary = document.querySelector("#summary");
const topSales = document.querySelector("#top-sales");

function addRow(term, value) {
  if (!summary) return;
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = term;
  dd.textContent = value;
  summary.append(dt, dd);
}

function getSmallestSale(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  return values.reduce(
    (min, amount) => (amount < min ? amount : min),
    values[0],
  );
}

function getUnder500Total(values) {
  if (!Array.isArray(values)) return 0;
  return values
    .filter((amount) => amount < 500)
    .reduce((sum, amount) => sum + amount, 0);
}

function renderReport() {
  const salesSummaryText = document.querySelector("#sales-summary-text");
  const total = sales.reduce((sum, amount) => sum + amount, 0);
  const average = sales.length === 0 ? 0 : total / sales.length;
  const bigCount = sales.filter((amount) => amount >= 1000).length;
  const smallest = getSmallestSale(sales);
  const under500Total = getUnder500Total(sales);
  if (!summary || !topSales) return;
  if (salesSummaryText) {
    salesSummaryText.textContent =
      sales.length === 0
        ? "No sales recorded yet."
        : `${sales.length} sales recorded today (Total: ${formatKsh(total)}).`;
  }

  summary.textContent = "";
  addRow("Number of sales", sales.length);
  addRow("Total", formatKsh(total));
  addRow("Average sale", formatKsh(Math.round(average)));
  addRow("Smallest sale", smallest === null ? "—" : formatKsh(smallest));
  addRow("Sales of KSh 1,000 or more", bigCount);
  addRow("Total under KSh 500", formatKsh(under500Total));

  topSales.textContent = "";
  sales
    .slice()
    .sort((a, b) => b - a)
    .slice(0, 3)
    .forEach((amount) => {
      const li = document.createElement("li");
      li.textContent = formatKsh(amount);
      topSales.append(li);
    });

  if (typeof renderTopSalesPipeline === "function") {
    renderTopSalesPipeline(sales, 100, 3);
  }
}

saleForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number(saleAmount?.value);
  if (!Number.isFinite(amount) || amount <= 0) {
    return;
  }
  sales.push(amount);
  if (saleAmount) saleAmount.value = "";
  renderReport();
});

clearDayBtn?.addEventListener("click", () => {
  sales.length = 0;
  renderReport();
});

renderReport();
const catalogProducts = [
  {
    id: "sukuma",
    name: "Sukuma Wiki",
    price: 20,
    unit: "bunch",
    inStock: true,
  },
  { id: "tomatoes", name: "Tomatoes", price: 100, unit: "kg", inStock: true },
  { id: "onions", name: "Red Onions", price: 120, unit: "kg", inStock: false },
];
const copy = Object.assign({}, catalogProducts[0]);
copy.price = 99;
console.log(catalogProducts[0].price, copy.price); // 20, 99
const feeTable = { Kangemi: 0, Westlands: 100, Kawangware: 50, Kisii: 0 };
const area = "Westlands";
console.log(Object.hasOwn(feeTable, area) ? feeTable[area] : "No delivery");

const totalCatalogPrice = catalogProducts.reduce(
  (sum, item) => sum + item.price,
  0,
);
console.log(totalCatalogPrice);
const onions = catalogProducts.find((p) => p.id === "onions");
const inStockLabels = catalogProducts
  .filter((p) => p.inStock)
  .map((p) => `${p.name}: KSh ${p.price}/${p.unit}`);
const withoutOnions = catalogProducts.filter((p) => p.id !== "onions");

console.log({ onions, inStockLabels, remainingCount: withoutOnions.length });
// --- Chapter 5: Stall Search Practice ---
{
  const products = [
    { id: 1, name: "Tomatoes", price: 120, stockKg: 12 },
    { id: 2, name: "Onions", price: 80, stockKg: 0 },
    { id: 3, name: "Sukuma", price: 20, stockKg: 30 },
    { id: 4, name: "Spinach", price: 40, stockKg: 8 },
    { id: 5, name: "Avocados", price: 30, stockKg: 5 },
  ];

  const searchInput = document.querySelector("#search");
  const under100 = document.querySelector("#under-100");
  const sortSelect = document.querySelector("#sort-by");
  const results = document.querySelector("#results");
  const resultsCount = document.querySelector("#results-count");
  const stockValueEl = document.querySelector("#results-stock-value");

  const areaInput = document.querySelector("#delivery-area");
  const deliveryFeeEl = document.querySelector("#delivery-fee");

  const deliveryFees = {
    Kisii: 0,
    Mwembe: 50,
    Daraja: 100,
  };

  const comparators = {
    name: (a, b) => a.name.localeCompare(b.name),
    price: (a, b) => a.price - b.price,
  };

  const money = (value) =>
    typeof formatKsh === "function" ? formatKsh(value) : `KSh ${value}`;

  function matchingProducts() {
    const term = (searchInput?.value ?? "").trim().toLowerCase();
    const sortKey = Object.hasOwn(comparators, sortSelect?.value ?? "")
      ? sortSelect.value
      : "name";

    return products
      .filter((p) => p.name.toLowerCase().includes(term))
      .filter((p) => !under100?.checked || p.price < 100)
      .slice()
      .sort(comparators[sortKey]);
  }

  function renderResults() {
    if (!results || !resultsCount) return;

    const found = matchingProducts();
    results.textContent = "";

    found.forEach((p) => {
      const li = document.createElement("li");
      const status = p.stockKg === 0 ? " (sold out)" : "";
      li.textContent = `${p.name}: ${money(p.price)}${status}`;
      results.append(li);
    });

    resultsCount.textContent =
      found.length === 0
        ? "No products match"
        : `${found.length} of ${products.length} products`;

    if (stockValueEl) {
      const totalStockValue = found.reduce(
        (sum, p) => sum + p.price * p.stockKg,
        0,
      );
      stockValueEl.textContent = `Shown stock value: ${money(totalStockValue)}`;
    }
  }

  function restock(id, kg) {
    if (!Number.isFinite(kg) || kg <= 0) return;
    const item = products.find((p) => p.id === id);
    if (!item) return;
    item.stockKg += kg;
    renderResults();
  }

  function renderDeliveryFee() {
    if (!areaInput || !deliveryFeeEl) return;
    const area = areaInput.value.trim();
    if (!area) {
      deliveryFeeEl.textContent = "";
      return;
    }
    deliveryFeeEl.textContent = Object.hasOwn(deliveryFees, area)
      ? `Delivery fee (${area}): ${money(deliveryFees[area])}`
      : `Sorry, we do not deliver to ${area}`;
  }

  searchInput?.addEventListener("input", renderResults);
  under100?.addEventListener("change", renderResults);
  sortSelect?.addEventListener("change", renderResults);
  areaInput?.addEventListener("input", renderDeliveryFee);

  renderResults();
  renderDeliveryFee();

  // Optional: expose only while testing restock(id, kg) from DevTools console
  window.stallRestock = restock;
}
