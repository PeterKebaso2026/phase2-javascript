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
