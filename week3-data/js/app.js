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
  const typedStock = "  tomatoes, onions ,, sukuma ,  avocados  ";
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
    stockList.textContent = ""; // clear, then rebuild
    for (let i = 0; i < stock.length; i++) {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. ${stock[i]}`;
      stockList.append(li);
    }
    const word = stock.length === 1 ? "product" : "products";
    stockCount.textContent = `${stock.length} ${word} in stock`;
  }

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = newProductInput.value.trim();
    if (name === "" || hasProductIgnoreCase(name)) {
      return;
    }
    stock.push(name);
    newProductInput.value = "";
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
