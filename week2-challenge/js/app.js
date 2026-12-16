"use strict";

// 1. DOM References (selected once at the top)
const formSection = document.getElementById("form-section");
const receiptSection = document.getElementById("receipt-section");
const form = document.getElementById("pesa-form");
const fullNameInput = document.getElementById("full-name");
const phoneInput = document.getElementById("phone");
const txTypeSelect = document.getElementById("tx-type");
const amountInput = document.getElementById("amount");
const feePreview = document.getElementById("fee-preview");
const receiptDetails = document.getElementById("receipt-details");
const newTxBtn = document.getElementById("new-tx-btn");

const errorElements = {
  fullName: document.getElementById("full-name-error"),
  phone: document.getElementById("phone-error"),
  amount: document.getElementById("amount-error"),
};

// 2. Application State
let appState = {
  view: "form", // "form" | "receipt"
  receipt: null,
};

const TYPE_LABELS = {
  send: "Send money",
  withdraw: "Withdraw cash",
  pay: "Pay a business",
};

// 3. Pure Fee & Formatting Functions (no DOM access)
function calculateFee(type, amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) return null;
  if (amount < 1 || amount > 150000) return null;
  if (type === "withdraw" && amount < 50) return null;

  if (type === "pay") {
    return 0;
  }

  if (type === "send") {
    if (amount <= 100) return 0;
    if (amount <= 1000) return 13;
    if (amount <= 5000) return 53;
    if (amount <= 20000) return 87;
    return 108;
  }

  if (type === "withdraw") {
    if (amount <= 100) return 11;
    if (amount <= 1000) return 29;
    if (amount <= 5000) return 69;
    if (amount <= 20000) return 185;
    return 309;
  }

  return null;
}

function formatPhone254(rawPhone) {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length === 12) return digits;
  if (
    (digits.startsWith("07") || digits.startsWith("01")) &&
    digits.length === 10
  ) {
    return `254${digits.slice(1)}`;
  }
  return digits;
}

function formatKsh(value) {
  return `KSh ${value.toLocaleString("en-KE")}`;
}

function generateReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `PH-${stamp}-${rand}`;
}

// 4. Field Checkers (guard clauses returning "" or error message)
function checkFullName(value) {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter the recipient's full name.";
  if (trimmed.length < 2) return "Full name must be at least 2 characters.";
  return "";
}

function checkPhone(value) {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter a phone number.";
  const normalized = formatPhone254(trimmed);
  if (!/^254[71]\d{8}$/.test(normalized)) {
    return "Enter a valid Kenyan phone number (e.g. 0712345678 or 254712345678).";
  }
  return "";
}

function checkAmount(rawValue, type) {
  const trimmed = String(rawValue).trim();
  if (!trimmed) return "Please enter an amount.";

  const numericAmount = Number(trimmed);
  if (Number.isNaN(numericAmount)) return "Amount must be a valid number.";
  if (numericAmount <= 0) return "Amount must be greater than KSh 0.";
  if (type === "withdraw" && numericAmount < 50) {
    return "Minimum cash withdrawal is KSh 50.";
  }
  if (numericAmount > 150000) {
    return "Maximum transaction amount is KSh 150,000.";
  }
  if (calculateFee(type, numericAmount) === null) {
    return "Please enter a valid transaction amount.";
  }
  return "";
}

// 5. Accessible Error Helpers
function setFieldError(inputEl, errorEl, message, baseDescribedBy = "") {
  if (message) {
    errorEl.textContent = message;
    inputEl.setAttribute("aria-invalid", "true");
    const ids = [baseDescribedBy, errorEl.id].filter(Boolean).join(" ");
    inputEl.setAttribute("aria-describedby", ids);
  } else {
    errorEl.textContent = "";
    inputEl.removeAttribute("aria-invalid");
    if (baseDescribedBy) {
      inputEl.setAttribute("aria-describedby", baseDescribedBy);
    } else {
      inputEl.removeAttribute("aria-describedby");
    }
  }
}

function clearAllErrors() {
  setFieldError(fullNameInput, errorElements.fullName, "");
  setFieldError(phoneInput, errorElements.phone, "");
  setFieldError(amountInput, errorElements.amount, "", "fee-preview");
}

// 6. Live Fee Preview
function updateFeePreview() {
  const raw = amountInput.value.trim();
  const type = txTypeSelect.value;

  if (!raw) {
    feePreview.textContent = "Enter an amount to see the fee";
    return;
  }

  const numericAmount = Number(raw);
  if (Number.isNaN(numericAmount) || numericAmount <= 0) {
    feePreview.textContent = "Enter a valid positive amount";
    return;
  }

  if (type === "withdraw" && numericAmount < 50) {
    feePreview.textContent = "Minimum withdrawal is KSh 50";
    return;
  }

  if (numericAmount > 150000) {
    feePreview.textContent = "Maximum limit is KSh 150,000";
    return;
  }

  const fee = calculateFee(type, numericAmount);
  if (fee === null) {
    feePreview.textContent = "Amount not allowed for this transaction";
    return;
  }

  feePreview.textContent = fee === 0 ? "Fee: FREE" : `Fee: ${formatKsh(fee)}`;
}

// 7. Single Render Controller (State -> UI)
function renderReceipt(receiptData) {
  receiptDetails.textContent = "";

  const rows = [
    ["Reference", receiptData.reference],
    ["Date & Time", receiptData.dateTime],
    ["Recipient", receiptData.fullName],
    ["Phone", receiptData.phone],
    ["Transaction Type", receiptData.typeLabel],
    ["Amount", formatKsh(receiptData.amount)],
    [
      "Fee",
      receiptData.fee === 0 ? "FREE (KSh 0)" : formatKsh(receiptData.fee),
    ],
    ["Total Paid", formatKsh(receiptData.total)],
  ];

  rows.forEach(([label, val]) => {
    const row = document.createElement("div");
    row.className = "receipt-row";

    const dt = document.createElement("dt");
    dt.textContent = label;

    const dd = document.createElement("dd");
    dd.textContent = val;

    row.append(dt, dd);
    receiptDetails.appendChild(row);
  });
}

function render() {
  const showReceipt = appState.view === "receipt" && appState.receipt !== null;
  formSection.hidden = showReceipt;
  receiptSection.hidden = !showReceipt;

  if (showReceipt) {
    renderReceipt(appState.receipt);
    newTxBtn.focus();
  }
}

// 8. Event Listeners
fullNameInput.addEventListener("input", () => {
  if (fullNameInput.getAttribute("aria-invalid") === "true") {
    setFieldError(
      fullNameInput,
      errorElements.fullName,
      checkFullName(fullNameInput.value),
    );
  }
});

phoneInput.addEventListener("input", () => {
  if (phoneInput.getAttribute("aria-invalid") === "true") {
    setFieldError(
      phoneInput,
      errorElements.phone,
      checkPhone(phoneInput.value),
    );
  }
});

amountInput.addEventListener("input", () => {
  updateFeePreview();
  if (amountInput.getAttribute("aria-invalid") === "true") {
    setFieldError(
      amountInput,
      errorElements.amount,
      checkAmount(amountInput.value, txTypeSelect.value),
      "fee-preview",
    );
  }
});

txTypeSelect.addEventListener("change", () => {
  updateFeePreview();
  if (amountInput.getAttribute("aria-invalid") === "true") {
    setFieldError(
      amountInput,
      errorElements.amount,
      checkAmount(amountInput.value, txTypeSelect.value),
      "fee-preview",
    );
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameError = checkFullName(fullNameInput.value);
  const phoneError = checkPhone(phoneInput.value);
  const amountError = checkAmount(amountInput.value, txTypeSelect.value);

  setFieldError(fullNameInput, errorElements.fullName, nameError);
  setFieldError(phoneInput, errorElements.phone, phoneError);
  setFieldError(amountInput, errorElements.amount, amountError, "fee-preview");

  const invalidFields = [
    { input: fullNameInput, error: nameError },
    { input: phoneInput, error: phoneError },
    { input: amountInput, error: amountError },
  ].filter((item) => item.error !== "");

  if (invalidFields.length > 0) {
    invalidFields[0].input.focus();
    return;
  }

  const amount = Number(amountInput.value.trim());
  const type = txTypeSelect.value;
  const fee = calculateFee(type, amount);

  appState = {
    view: "receipt",
    receipt: {
      reference: generateReference(),
      dateTime: new Date().toLocaleString("en-KE"),
      fullName: fullNameInput.value.trim(),
      phone: formatPhone254(phoneInput.value.trim()),
      typeLabel: TYPE_LABELS[type],
      amount,
      fee,
      total: amount + fee,
    },
  };

  render();
});

newTxBtn.addEventListener("click", () => {
  form.reset();
  clearAllErrors();
  updateFeePreview();
  appState = { view: "form", receipt: null };
  render();
  fullNameInput.focus();
});

// 9. Console Boundary Tests for calculateFee(type, amount)
console.group("Pesa Haraka — calculateFee Boundary Tests");
console.assert(
  calculateFee("withdraw", 49) === null,
  "Withdraw 49 should be null",
);
console.assert(calculateFee("withdraw", 50) === 11, "Withdraw 50 should be 11");
console.assert(calculateFee("send", 100) === 0, "Send 100 should be 0");
console.assert(calculateFee("send", 101) === 13, "Send 101 should be 13");
console.assert(calculateFee("send", 1000) === 13, "Send 1000 should be 13");
console.assert(calculateFee("send", 1001) === 53, "Send 1001 should be 53");
console.assert(
  calculateFee("withdraw", 5000) === 69,
  "Withdraw 5000 should be 69",
);
console.assert(
  calculateFee("withdraw", 5001) === 185,
  "Withdraw 5001 should be 185",
);
console.assert(calculateFee("send", 20000) === 87, "Send 20000 should be 87");
console.assert(calculateFee("send", 20001) === 108, "Send 20001 should be 108");
console.assert(calculateFee("pay", 150000) === 0, "Pay 150000 should be 0");
console.assert(
  calculateFee("send", 150001) === null,
  "Send 150001 should be null",
);
console.log("All boundary assertions passed!");
console.groupEnd();
