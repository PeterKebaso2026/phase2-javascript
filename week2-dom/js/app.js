// Uses return: hands back a value so callers can store, reuse, or format it
function calculateDeliveryFee(distanceKm) {
  if (distanceKm <= 2) {
    return 50;
  }
  return 50 + (distanceKm - 2) * 20;
}

// Uses console.log(): prints to the console, but returns undefined
function logDeliveryFee(distanceKm) {
  const fee = calculateDeliveryFee(distanceKm);
  console.log(`Delivery fee for ${distanceKm} km: KES ${fee}`);
}

const feeFor4Km = calculateDeliveryFee(4); // 90 (usable value!)
const totalOrder = 250 + feeFor4Km; // 340
console.log("Total order:", totalOrder);

logDeliveryFee(4); // Logs message, but returns undefined
const brokenTotal = 250 + logDeliveryFee(4); // 250 + undefined = NaN
logDeliveryFee(6);
console.log("Fee for 2 km:", calculateDeliveryFee(2));
function calculateSubtotal(price, quantity) {
  return price * quantity;
}

const produceSubtotal = calculateSubtotal(120, 3); // 360
const grandTotal = produceSubtotal + calculateDeliveryFee(4); // 360 + 90 = 450
console.log("Produce subtotal:", produceSubtotal);
console.log("Grand total (with 4 km delivery):", grandTotal);
function formatCurrency(amount) {
  return `KES ${amount}`;
}

console.log("Formatted grand total:", formatCurrency(grandTotal));
function buildOrderSummary(price, quantity, distanceKm) {
  const subtotal = calculateSubtotal(price, quantity);
  const deliveryFee = calculateDeliveryFee(distanceKm);
  const total = subtotal + deliveryFee;

  return {
    subtotal: formatCurrency(subtotal),
    deliveryFee: formatCurrency(deliveryFee),
    total: formatCurrency(total),
  };
}

console.log("Order summary:", buildOrderSummary(120, 3, 4));
function renderOrderSummary(summary) {
  const container = document.getElementById("order-summary");
  container.innerHTML = `
    <h2>Order Summary</h2>
    <p><strong>Subtotal:</strong> ${summary.subtotal}</p>
    <p><strong>Delivery Fee:</strong> ${summary.deliveryFee}</p>
    <p><strong>Total:</strong> ${summary.total}</p>
  `;
}

renderOrderSummary(buildOrderSummary(120, 3, 4));
function calculateSubtotal(price, quantity) {
  if (price <= 0 || quantity <= 0) {
    return 0;
  }
  return price * quantity;
}

function calculateDeliveryFee(distanceKm) {
  if (distanceKm <= 0) {
    return 0;
  }
  // Keeps your existing distance pricing behavior for positive distances
  return 50 + (distanceKm - 2) * 20;
}

function buildOrderSummary(price, quantity, distanceKm) {
  const subtotal = calculateSubtotal(price, quantity);
  const deliveryFee = subtotal === 0 ? 0 : calculateDeliveryFee(distanceKm);
  const total = subtotal + deliveryFee;

  return {
    subtotal: formatCurrency(subtotal),
    deliveryFee: formatCurrency(deliveryFee),
    total: formatCurrency(total),
  };
}
function calculateDeliveryFee(distanceKm) {
  if (distanceKm <= 0) {
    return null;
  }
  if (distanceKm <= 2) {
    return 0;
  } else if (distanceKm <= 5) {
    return 100;
  } else if (distanceKm <= 10) {
    return 200;
  }
  return null;
}

function calculateDiscount(subtotal, isRegular) {
  if (isRegular && subtotal >= 1000) {
    return subtotal * 0.1;
  }
  return 0;
}

function calculateVat(amount, vatRate = 0.16) {
  return amount * vatRate;
}

function isValidPhone(phone) {
  const digits = String(phone).replace(/\D/g, "");
  return (
    (digits.length === 10 &&
      (digits.startsWith("07") || digits.startsWith("01"))) ||
    (digits.length === 12 && digits.startsWith("254"))
  );
}

function formatPhone(phone) {
  if (!isValidPhone(phone)) {
    return null;
  }
  const digits = String(phone).replace(/\D/g, "");
  if (digits.startsWith("254")) {
    return digits;
  }
  return `254${digits.slice(1)}`;
}

function formatKsh(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return "N/A";
  }
  const options = {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };
  return `KSh ${Number(amount).toLocaleString("en-KE", options)}`;
}

function printReceipt(customer, phone, subtotal, discount, vat, fee) {
  const safeFee = fee ?? 0;
  const formattedPhone = formatPhone(phone) ?? "Invalid phone";
  const total = subtotal - discount + vat + safeFee;

  console.log(`Customer: ${customer}`);
  console.log(`Phone:    ${formattedPhone}`);
  console.log(`Subtotal: ${formatKsh(subtotal)}`);
  console.log(`Discount: -${formatKsh(discount)}`);
  console.log(`VAT (16%): ${formatKsh(vat)}`);
  console.log(
    `Delivery: ${fee === null ? "Out of range" : formatKsh(safeFee)}`,
  );
  console.log(`Total:    ${formatKsh(total)}`);
}

// Main program
const subtotal = 3 * 120 + 2 * 80; // 520
const discount = calculateDiscount(subtotal, true); // 0 (subtotal < 1000)
const taxableAmount = subtotal - discount;
const vat = calculateVat(taxableAmount);
const fee = calculateDeliveryFee(4.5); // 100

printReceipt("Wanjiru", "0712 345 678", subtotal, discount, vat, fee);
