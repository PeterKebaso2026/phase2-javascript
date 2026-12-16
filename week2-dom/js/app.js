// Constants & Arrow Helpers
const VAT_RATE = 0.16;

const KSH_OPTIONS = {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
};

const calculateVat = (amount, rate = VAT_RATE) => amount * rate;

const formatKsh = (amount) => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return "N/A";
  }
  return `KSh ${Number(amount).toLocaleString("en-KE", KSH_OPTIONS)}`;
};

// Order & Pricing Functions
function calculateSubtotal(price, quantity) {
  if (price <= 0 || quantity <= 0) {
    return 0;
  }
  return price * quantity;
}

function calculateDeliveryFee(distanceKm) {
  if (distanceKm <= 0) return null;
  if (distanceKm <= 2) return 0;
  if (distanceKm <= 5) return 100;
  if (distanceKm <= 10) return 200;
  return null;
}

function calculateDiscount(subtotal, isRegular) {
  if (isRegular && subtotal >= 1000) {
    return subtotal * 0.1;
  }
  return 0;
}

function buildOrderSummary(price, quantity, distanceKm, isRegular = false) {
  const subtotal = calculateSubtotal(price, quantity);
  const discount = calculateDiscount(subtotal, isRegular);
  const taxableAmount = subtotal - discount;
  const vat = calculateVat(taxableAmount);
  const rawFee = calculateDeliveryFee(distanceKm);
  const safeFee = subtotal === 0 || rawFee === null ? 0 : rawFee;
  const total = taxableAmount + vat + safeFee;

  return {
    subtotal: formatKsh(subtotal),
    discount: formatKsh(discount),
    vat: formatKsh(vat),
    deliveryFee: rawFee === null ? "Out of range" : formatKsh(safeFee),
    total: formatKsh(total),
  };
}

function renderOrderSummary(summary) {
  const container = document.getElementById("order-summary");
  if (!container) return;

  container.innerHTML = `
    <h2>Order Summary</h2>
    <p><strong>Subtotal:</strong> ${summary.subtotal}</p>
    <p><strong>Discount:</strong> ${summary.discount}</p>
    <p><strong>VAT (16%):</strong> ${summary.vat}</p>
    <p><strong>Delivery Fee:</strong> ${summary.deliveryFee}</p>
    <p><strong>Total:</strong> ${summary.total}</p>
  `;
}

// Validation & Formatting Helpers
function checkName(typed) {
  if (typed === null || typed.trim() === "") {
    return "Please enter your name.";
  }
  if (typed.trim().length < 2) {
    return "Name must be at least 2 letters.";
  }
  return "";
}

function checkPhone(typed) {
  if (typed === null || typed.trim() === "") {
    return "Please enter your phone number.";
  }
  const cleaned = typed.replace(/\s+/g, "");
  if (cleaned.length < 9 || cleaned.length > 13) {
    return "Phone number length is invalid.";
  }
  if (
    !cleaned.startsWith("0") &&
    !cleaned.startsWith("+254") &&
    !cleaned.startsWith("254")
  ) {
    return "Phone number must start with 0, 254, or +254.";
  }
  return "";
}

function formatPhone(phone) {
  if (checkPhone(phone) !== "") {
    return null;
  }
  const cleaned = phone.replace(/\s+/g, "");
  if (cleaned.startsWith("+254")) {
    return cleaned.slice(1);
  }
  if (cleaned.startsWith("254")) {
    return cleaned;
  }
  return `254${cleaned.slice(1)}`;
}

function greetCustomer(name = "Customer") {
  return `Karibu, ${name}!`;
}

function printReceipt(customer, phone, subtotal, discount, vat, fee) {
  const safeFee = fee ?? 0;
  const formattedPhone = formatPhone(phone) ?? "Invalid phone";
  const total = subtotal - discount + vat + safeFee;

  console.log(`Customer: ${customer}`);
  console.log(`Phone: ${formattedPhone}`);
  console.log(`Subtotal: ${formatKsh(subtotal)}`);
  console.log(`Discount: ${formatKsh(discount)}`);
  console.log(`VAT (16%): ${formatKsh(vat)}`);
  console.log(
    `Delivery: ${fee === null ? "Out of range" : formatKsh(safeFee)}`,
  );
  console.log(`Total: ${formatKsh(total)}`);
}

// Main Program
const subtotal = calculateSubtotal(120, 3);
const discount = calculateDiscount(subtotal, true);
const taxableAmount = subtotal - discount;
const vat = calculateVat(taxableAmount);
const fee = calculateDeliveryFee(4.5);

printReceipt("Wanjiru", "0712 345 678", subtotal, discount, vat, fee);
renderOrderSummary(buildOrderSummary(120, 3, 4, true));

setTimeout(() => {
  console.log("Your order is on its way");
}, 2000);

// Quick Tests
console.log(calculateVat(500) === 80);
console.log(calculateDeliveryFee(5) === 100);
console.log(calculateDeliveryFee(0) === null);
console.log(formatKsh(1234.567) === "KSh 1,234.57");
console.log(checkName("  ") !== "");
console.log(checkName("Amina") === "");
console.log(checkPhone("") !== "");
console.log(checkPhone("0712 345 678") === "");
console.log(greetCustomer() === "Karibu, Customer!");
// DOM references (Mama Mboga Fresh)
const headingEl = document.querySelector("#shop-name");
const statusEl = document.querySelector("#status");
const productImageEl = document.querySelector("#product-image");
const basketEl = document.querySelector("#basket");
const priceEl = document.querySelector(".price");
const totalEl = document.querySelector("#total");

// 1. Log selected elements (hover them in DevTools Console to highlight on page)
// 1. Change shop name to include today's special
if (headingEl) {
  headingEl.textContent = "Mama Mboga Fresh: Avocado Day";
}
console.log("Heading:", headingEl);
console.log("Status:", statusEl);
console.log("Price:", priceEl);
console.log("Product image:", productImageEl);

// 2. Non-existent selector returns null
const missingBasketListEl = document.querySelector("#basket-list");
console.log("Missing #basket-list:", missingBasketListEl);

// Uncomment to reproduce: TypeError: Cannot set properties of null (setting 'textContent')
// missingBasketListEl.textContent = 'Test item';
// 2. Read price, calculate 16% VAT, and show in status
if (priceEl && statusEl) {
  const basePrice = Number(priceEl.textContent);
  const vatAmount =
    typeof calculateVat === "function"
      ? calculateVat(basePrice)
      : basePrice * 0.16;
  const priceWithVat = basePrice + vatAmount;
  statusEl.textContent = `Tomatoes with 16% VAT: KSh ${priceWithVat.toFixed(2)}`;
}

// 3. Swap product to onions
const productNameEl = document.querySelector(".product-name");
if (productNameEl) {
  productNameEl.textContent = "Onions";
}
if (priceEl) {
  priceEl.textContent = "100";
}
if (productImageEl) {
  productImageEl.src = "images/onions.avif";
  productImageEl.alt = "Fresh red onions";
}
// Chapter 4: Open or closed status via classList
const OPENING_HOUR = 7;
const CLOSING_HOUR = 22;

function isOpen(hour) {
  return hour >= OPENING_HOUR && hour < CLOSING_HOUR;
}

if (statusEl) {
  const hour = new Date().getHours(); // Temporarily test closed path with: const hour = 21;

  statusEl.classList.remove("open", "closed");

  if (isOpen(hour)) {
    statusEl.textContent = "Open now";
    statusEl.classList.add("open");
  } else {
    statusEl.textContent = "Closed. We open at 7am.";
    statusEl.classList.add("closed");
  }
}
// Chapter 5: Create, fill, and attach basket line items
function formatCurrency(amount) {
  return typeof formatKsh === "function"
    ? formatKsh(amount)
    : `KSh ${amount.toFixed(2)}`;
}

function addBasketLine(name, kilos, pricePerKg) {
  const lineTotal = kilos * pricePerKg;
  const li = document.createElement("li");
  li.classList.add("basket-item");
  li.textContent = `${name}, ${kilos} kg: ${formatCurrency(lineTotal)}`;

  if (basketEl) {
    basketEl.append(li);
  }
  return lineTotal;
}
let basketTotal = 0;
basketTotal += addBasketLine("Tomatoes", 3, 120);
basketTotal += addBasketLine("Onions", 2, 80);
basketTotal += addBasketLine("Sukuma", 1, 20);

if (totalEl) {
  totalEl.textContent = formatCurrency(basketTotal);
}
// Chapter 5 Practise 2: Temporary message under heading
function showMessage(text) {
  if (!headingEl) return;

  const msgEl = document.createElement("p");
  msgEl.classList.add("status-message");
  msgEl.textContent = text;

  headingEl.after(msgEl);

  setTimeout(() => {
    msgEl.remove();
  }, 3000);
}

showMessage("Fresh stock just arrived from the market!");
const addBtn = document.querySelector("#add-btn");

const itemName = productNameEl ? productNameEl.textContent : "Tomatoes";
const pricePerKg = priceEl ? Number(priceEl.textContent) : 120;
function handleAddClick() {
  const lineTotal = 1 * pricePerKg;

  if (basketEl) {
    const li = document.createElement("li");
    li.textContent = `${itemName} - 1 kg - KSh ${lineTotal.toFixed(2)}`;
    basketEl.append(li);
  }

  basketTotal += lineTotal;
  if (totalEl) {
    totalEl.textContent = `KSh ${basketTotal.toFixed(2)}`;
  }

  if (statusEl) {
    statusEl.textContent = `Added 1 kg of ${itemName} to basket.`;
    statusEl.classList.remove("closed");
    statusEl.classList.add("updated");
  }
}

if (addBtn) {
  addBtn.addEventListener("click", handleAddClick);
}
if (addBtn) {
  addBtn.addEventListener("click", (event) => {
    console.log("event.type:", event.type);
    console.log("event.target:", event.target);
    console.log("event.currentTarget:", event.currentTarget);
  });
}
const kilosInput = document.querySelector("#kilos");
const costEl = document.querySelector("#cost");
const productSelect = document.querySelector("#product-select");
let activePricePerKg = 120;

function updateLiveCost() {
  if (!kilosInput || !costEl) return;
  const rawValue = kilosInput.value.trim();
  if (rawValue === "") {
    costEl.textContent = "Enter kilos";
    return;
  }
  const kilos = Number(rawValue);
  if (Number.isNaN(kilos) || kilos < 0) {
    costEl.textContent = "Enter a valid amount";
    return;
  }
  const totalCost = kilos * activePricePerKg;
  costEl.textContent =
    typeof formatCurrency === "function"
      ? formatCurrency(totalCost)
      : `KSh ${totalCost.toFixed(2)}`;
}

if (kilosInput) {
  kilosInput.addEventListener("input", updateLiveCost);
  kilosInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      console.log("Add", kilosInput.value, "kg");
    }
  });
}

if (productSelect) {
  productSelect.addEventListener("change", () => {
    activePricePerKg = Number(productSelect.value);
    console.log("Price per kg is now", activePricePerKg);
    updateLiveCost();
  });
}
document.addEventListener("keydown", (event) => {
  console.log("Key pressed:", event.key);

  if (event.key === "Escape") {
    console.log("Escape pressed");
  }
});
const clearBtn = document.querySelector("#clear-btn");
const deliveryMsgEl = document.querySelector("#delivery-msg");
const FREE_DELIVERY_THRESHOLD = 1000;

let cardQuantity = 0;
let cardBasketTotal = 0;

function formatKshAmount(amount) {
  return typeof formatCurrency === "function"
    ? formatCurrency(amount)
    : `KSh ${amount.toFixed(2)}`;
}

function getSelectedProduceLabel() {
  if (!productSelect || !productSelect.selectedOptions.length) {
    return "Produce";
  }
  const fullText = productSelect.selectedOptions[0].textContent || "Produce";
  return fullText.split(" (")[0].trim();
}
const qtyEl = document.querySelector("#qty");
function renderCard() {
  if (qtyEl) qtyEl.textContent = String(cardQuantity);
  if (costEl)
    costEl.textContent = formatKshAmount(cardQuantity * activePricePerKg);
  if (minusBtn) minusBtn.disabled = cardQuantity === 0;
  if (addBtn) addBtn.disabled = cardQuantity === 0;
  if (totalEl) totalEl.textContent = formatKshAmount(cardBasketTotal);

  if (deliveryMsgEl) {
    const remaining = FREE_DELIVERY_THRESHOLD - cardBasketTotal;
    deliveryMsgEl.textContent =
      remaining <= 0
        ? "You qualify for free delivery!"
        : `Add ${formatKshAmount(remaining)} more for free delivery`;
  }
}

function handleCardAdd() {
  if (cardQuantity <= 0) return;

  const lineTotal = cardQuantity * activePricePerKg;
  if (basketEl) {
    const li = document.createElement("li");
    li.textContent = `${getSelectedProduceLabel()}, ${cardQuantity} kg: ${formatKshAmount(lineTotal)}`;
    basketEl.append(li);
  }

  cardBasketTotal += lineTotal;
  cardQuantity = 0;
  renderCard();
}
const plusBtn = document.querySelector("#plus-btn");
if (plusBtn) {
  plusBtn.addEventListener("click", () => {
    cardQuantity += 1;
    renderCard();
  });
}
const minusBtn = document.querySelector("#minus-btn");
if (minusBtn) {
  minusBtn.addEventListener("click", () => {
    if (cardQuantity > 0) {
      cardQuantity -= 1;
    }

    renderCard();
  });
}
if (addBtn) {
  addBtn.addEventListener("click", handleCardAdd);
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    cardBasketTotal = 0;
    if (basketEl) {
      basketEl.innerHTML = "";
    }
    renderCard();
  });
}

if (productSelect) {
  productSelect.addEventListener("change", () => {
    activePricePerKg = Number(productSelect.value);
    renderCard();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    cardQuantity = 0;
    renderCard();
  }
});

renderCard();
const form = document.querySelector("#order-form");
const nameInput = document.querySelector("#name");
const phoneInput = document.querySelector("#phone");
const distanceInput = document.querySelector("#distance");
const regularBox = document.querySelector("#regular");

function readOrderForm() {
  return {
    name: nameInput.value.trim(),
    phone: phoneInput.value.trim(),
    delivery: form.querySelector('[name="delivery"]:checked').value,
    distance: Number(distanceInput.value),
    isRegular: regularBox.checked,
  };
}
function checkName(name) {
  if (name === "") return "Please enter your name.";
  if (name.length < 2) return "Name must be at least 2 letters.";
  return "";
}

function checkPhone(phone) {
  const clean = phone.replaceAll(" ", "");
  if (clean === "") return "Please enter your phone number.";
  if (clean.length !== 10) return "Phone number must have 10 digits.";
  if (!clean.startsWith("07") && !clean.startsWith("01")) {
    return "Phone number must start with 07 or 01.";
  }
  return "";
}

function showFieldError(input, message) {
  const errorEl = document.querySelector(`#${input.id}-error`);
  errorEl.textContent = message;
  if (message) {
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", errorEl.id);
  } else {
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
  }
}

nameInput.addEventListener("input", () => {
  if (nameInput.hasAttribute("aria-invalid")) {
    showFieldError(nameInput, checkName(nameInput.value.trim()));
  }
});

phoneInput.addEventListener("input", () => {
  if (phoneInput.hasAttribute("aria-invalid")) {
    showFieldError(phoneInput, checkPhone(phoneInput.value.trim()));
  }
});

  const nameError = checkName(order.name);
  const phoneError = checkPhone(order.phone);
  showFieldError(nameInput, nameError);
  showFieldError(phoneInput, phoneError);

  if (nameError) {
    nameInput.focus();
    return;
  }
  if (phoneError) {
    phoneInput.focus();
    return;
  }

  console.log("Valid order", order);
});

const confirmationEl = document.querySelector("#confirmation");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  confirmationEl.hidden = true;
  showFieldError(distanceInput, "");
  const order = readOrderForm();
  const nameError = checkName(order.name);
  const phoneError = checkPhone(order.phone);
  showFieldError(nameInput, nameError);
  showFieldError(phoneInput, phoneError);
  if (nameError) {
    nameInput.focus();
    return;
  }
  if (phoneError) {
    phoneInput.focus();
    return;
  }

  if (basketTotal === 0) {
    alert("Your basket is empty. Add some vegetables first.");
    return;
  }

  const isPickup = order.delivery === "pickup";
  if (!isPickup && order.distance <= 0) {
    showFieldError(distanceInput, "Enter the distance in km.");
    distanceInput.focus();
    return;
  }
  const fee = isPickup ? 0 : calculateDeliveryFee(order.distance);
  if (fee === null) {
    showFieldError(distanceInput, "We only deliver within 10 km.");
    distanceInput.focus();
    return;
  }
  const discount = calculateDiscount(basketTotal, order.isRegular);
  const total = basketTotal - discount + fee;

  const when = isPickup ? "ready" : "on the way";
  confirmationEl.textContent =
    `Asante ${order.name}! Your order of ${formatKsh(total)} ` +
    `is confirmed. We will call ${order.phone} when it is ${when}.`;
  confirmationEl.hidden = false;
  form.reset();
});
const deliveryRadios = form.querySelectorAll('[name="delivery"]');

function syncDistanceField() {
  const isPickup = form.querySelector('[name="delivery"]:checked')?.value === "pickup";
  distanceInput.disabled = isPickup;
  if (isPickup) {
    distanceInput.value = "0";
    showFieldError(distanceInput, "");
  }
}

deliveryRadios.forEach((radio) => {
  radio.addEventListener("change", syncDistanceField);
});

syncDistanceField();