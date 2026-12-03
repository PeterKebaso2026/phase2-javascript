console.log("Mama Mboga Fresh checkout is running");
// Stall details and items prices
const stallName = "Mama Mboga Fresh";
const locationName = "Kangemi";
const sukumaPrice = 20;
const tomatoesPrice = 80;
const onionsPrice = 60;

let total = 0;
let itemCount = 0;

total += sukumaPrice;
itemCount++;
total += tomatoesPrice;
itemCount++;
total += onionsPrice;
itemCount++;

console.log("Stall:", stallName);
console.log("Location:", locationName);
console.log("Sukuma wiki price:", sukumaPrice, "KES");
console.log("Tomatoes price:", tomatoesPrice, "KES");
console.log("Onions price:", onionsPrice, "KES");
console.log("Items:", itemCount, "| Running total:", total, "KES");
const totalEggs = 47;
const traySize = 30;
const leftoverEggs = totalEggs % traySize;
console.log("Leftover eggs:", leftoverEggs);
// Mama Mboga Fresh: first version of the checkout

const customerName = "Wanjiru";

// Prices in shillings
const tomatoPrice = 120; // per kilo
const onionPrice = 80; // per kilo
const potatoPrice = 90; // per kilo
const deliveryFee = 50; // flat delivery charge

total = 0;
total = total + tomatoPrice; // 1 kg tomatoes (120)
total = total + onionPrice; // 1 kg onions (200)
total = total + sukumaPrice * 3; // 3 bunches of sukuma (260)
total = total + potatoPrice * 2; // 2 kg potatoes (440)
total = total + deliveryFee; // delivery fee (490)
// Step 1a: Without Number() -> typing 3 and adding 1 gives "31"
const rawQty = prompt("How many onions (kilos/bunches)?");
console.log("Without Number() + 1:", rawQty + 1);

// Step 1b: With Number() -> typing 3 and adding 1 gives 4, then calculate cost
const onionQty = Number(prompt("Enter quantity of onions again:"));
const onionCost = onionQty * onionPrice;
console.log("With Number() + 1:", onionQty + 1);
console.log("Onion cost:", onionCost, "KSh");
console.log("Receipt from", stallName);
console.log("Customer:", customerName);
console.log("Total to pay: KSh", total);
const eggsForTrays = 95;
const trayCapacity = 30;
const fullTrays = Math.floor(eggsForTrays / trayCapacity); // 3
const looseEggs = eggsForTrays % trayCapacity; // 5
console.log(fullTrays, "full tray(s) and", looseEggs, "loose eggs");
// 2. 16% VAT and final total formatted to 2 decimal places
const vatRate = 0.16;
const vatAmount = total * vatRate;
const finalTotal = total + vatAmount;
console.log("VAT:", vatAmount.toFixed(2), "KSh");
console.log("Final total:", finalTotal.toFixed(2), "KSh");

// 3. Random receipt number from 1000 to 9999
const receiptNumber = Math.floor(Math.random() * 9000) + 1000;
console.log("Receipt #:", receiptNumber);

const qualifiesForFreeDelivery = total >= 1000;
console.log("Qualifies for free delivery:", qualifiesForFreeDelivery);
const stall = "Mama Mboga Fresh";
const customer = "Wanjiru";
const kilos = 3;
const pricePerKilo = 120;
const subtotal = kilos * pricePerKilo;
const vat = subtotal * 0.16;

const day3Receipt = `
${stall.toUpperCase()}
${customer}'s order: ${kilos} kg @ KSh ${pricePerKilo}/kg
Subtotal: KSh ${subtotal}
VAT (16%): KSh ${vat.toFixed(2)}
Asante sana!`;

console.log(day3Receipt);
const rawCustomerName = "   wAnJiRu KaMaU  ";
const headerCustomerName = rawCustomerName.trim().toUpperCase();
console.log("Receipt header name:", headerCustomerName);

console.log("Stall first char:", stall[0]);
console.log("Stall last char:", stall.at(-1));
console.log("Stall length:", stall.length);
const orderNote = "URGENT: pack 5 kg sukuma wiki and 2 kg onions";
const mentionsUrgent = orderNote.toLowerCase().includes("urgent");
console.log("Mentions urgent:", mentionsUrgent);

const customerEmail = "wanjiru.kamau@example.co.ke";
console.log("Ends with .ke:", customerEmail.toLowerCase().endsWith(".ke"));
console.log("Position of @:", customerEmail.indexOf("@"));
const rawPhoneInput = " 0712 345 678 ";
const cleanPhone = rawPhoneInput.trim().replaceAll(" ", "");
const intlPhone = "254" + cleanPhone.slice(1);
console.log("International phone:", intlPhone);

const formattedOrderNo = String(7).padStart(4, "0");
console.log(`Order #${formattedOrderNo}`);
console.log("Tomatoes".padEnd(12, ".") + String(subtotal).padStart(6));
console.log("Sukuma".padEnd(12, ".") + "60".padStart(6));
console.log("-".repeat(18));
console.log("Sample large total:", (1250000).toLocaleString("en-KE"));
const receiptStallName = "Mama Mboga Fresh";
const receiptCustomerInput = "  wanjiru kamau ";
const receiptPhoneInput = "0712 345 678";

const receiptCustomer = receiptCustomerInput.trim().toUpperCase();
const receiptPhone = "254" + receiptPhoneInput.replaceAll(" ", "").slice(1);

// First name extraction using indexOf(' ') and slice
const spaceIndex = receiptCustomer.indexOf(" ");
const firstName =
  spaceIndex === -1 ? receiptCustomer : receiptCustomer.slice(0, spaceIndex);
console.log("First name:", firstName);

// Line items (12 kg tomatoes to trigger thousands formatting)
const tomatoesCost = 12 * 120; // 1440
const onionsCost = 2 * 80; // 160
const sukumaCost = 3 * 20; // 60
const avocadosCost = 4 * 30; // 120 (4th item)

const receiptSubtotal = tomatoesCost + onionsCost + sukumaCost + avocadosCost; // 1780
const receiptVat = receiptSubtotal * 0.16; // 284.8
const receiptTotal = receiptSubtotal + receiptVat; // 2064.8
const receiptNo = String(Math.floor(Math.random() * 9000) + 1000);

const formattedTotal = receiptTotal.toLocaleString("en-KE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const receiptLine = "-".repeat(26);
console.log(`${receiptStallName.toUpperCase()}
Receipt #${receiptNo}
Customer: ${receiptCustomer}
Phone:    ${receiptPhone}
${receiptLine}
${"Tomatoes 12kg".padEnd(16)}${String(tomatoesCost).padStart(10)}
${"Onions 2kg".padEnd(16)}${String(onionsCost).padStart(10)}
${"Sukuma x3".padEnd(16)}${String(sukumaCost).padStart(10)}
${"Avocados x4".padEnd(16)}${String(avocadosCost).padStart(10)}
${receiptLine}
${"Subtotal".padEnd(16)}${receiptSubtotal.toFixed(2).padStart(10)}
${"VAT 16%".padEnd(16)}${receiptVat.toFixed(2).padStart(10)}
${"TOTAL KSh".padEnd(16)}${formattedTotal.padStart(10)}
${receiptLine}
Asante sana, karibu tena!`);
const orderTotal = 1260;
let deliveryNote = "Standard delivery applies.";

if (orderTotal >= 1000) {
  deliveryNote = "You qualify for free delivery!";
  console.log(deliveryNote);
}

console.log(deliveryNote);
console.log("Thank you for shopping with us.");
const testDistances = [1, 2, 4.5, 5, 9, 12];

for (const distanceKm of testDistances) {
  let deliveryFee;

  if (distanceKm <= 2) {
    deliveryFee = 0;
  } else if (distanceKm <= 5) {
    deliveryFee = 100;
  } else if (distanceKm <= 10) {
    deliveryFee = 200;
  } else {
    deliveryFee = null;
  }

  const feeSummary =
    deliveryFee === null
      ? "Outside delivery range (no delivery)"
      : `KSh ${deliveryFee}`;

  console.log(`Distance: ${distanceKm} km -> ${feeSummary}`);
}
function getKenyanGrade(score) {
  let grade;

  if (score >= 80) {
    grade = "A";
  } else if (score >= 70) {
    grade = "B";
  } else if (score >= 60) {
    grade = "C";
  } else if (score >= 50) {
    grade = "D";
  } else {
    grade = "E";
  }

  return grade;
}

const edgeScores = [49, 50, 59, 60, 69, 70, 79, 80, 100];
for (const score of edgeScores) {
  console.log(`Score ${score} -> Grade ${getKenyanGrade(score)}`);
}
const loyaltyOrderTotal = 1500;
const isRegularCustomer = true;
let discountAmount = 0;

if (loyaltyOrderTotal >= 1000 && isRegularCustomer) {
  discountAmount = loyaltyOrderTotal * 0.1;
  console.log(`10% loyalty discount applied: KSh ${discountAmount}`);
} else {
  console.log("No loyalty discount applied.");
}
const testAges = [17, 18, 65, 66];

for (const candidateAge of testAges) {
  const isValidAge = candidateAge >= 18 && candidateAge <= 65;
  console.log(`Age ${candidateAge} -> valid (18-65): ${isValidAge}`);
}
const deliveryTown = "Kiambu";

// Wrong: if (deliveryTown === 'Nairobi' || 'Kiambu') -> 'Kiambu' is always truthy!
// Right: repeat the full comparison on both sides
if (deliveryTown === "Nairobi" || deliveryTown === "Kiambu") {
  console.log(`Local metro delivery available for ${deliveryTown}.`);
}
if ("0") {
  console.log("truthy");
} else {
  console.log("falsy");
}
const onionPricePerKg = 90;
const rawOnionInput = prompt("How many kilos of onions?");
const onionKilos = Number(rawOnionInput);

if (rawOnionInput === null || rawOnionInput.trim() === "") {
  console.log("No onion quantity entered.");
} else if (Number.isNaN(onionKilos)) {
  console.log(`"${rawOnionInput}" is not a valid number of kilos.`);
} else if (onionKilos <= 0) {
  console.log("Onion quantity must be greater than zero.");
} else {
  console.log(`Onions (${onionKilos} kg): KSh ${onionKilos * onionPricePerKg}`);
}
(() => {
  const customer = prompt("Customer name?");
  const kilosInput = prompt("Kilos of tomatoes (KSh 120 per kg)?");
  const distanceInput = prompt("Delivery distance in km?");
  const regularInput = prompt("Regular customer? (yes or no)");

  const kilos = Number(kilosInput);
  const distanceKm = Number(distanceInput);
  const isRegular =
    regularInput !== null && regularInput.trim().toLowerCase() === "yes";

  if (!customer || !customer.trim()) {
    console.log("Please enter a customer name.");
  } else if (Number.isNaN(kilos) || kilos <= 0) {
    console.log("Please enter a quantity above zero.");
  } else if (distanceInput === null || distanceInput.trim() === "") {
    console.log("Please enter the delivery distance.");
  } else if (Number.isNaN(distanceKm) || distanceKm <= 0) {
    console.log("Please enter a distance above zero.");
  } else {
    const subtotal = kilos * 120;

    if (subtotal < 200) {
      console.log("Minimum order is KSh 200.");
    } else {
      let discount = 0;
      if (isRegular && subtotal >= 1000) {
        discount = subtotal * 0.1;
      }

      let fee;
      if (distanceKm > 10) {
        fee = null;
      } else if (subtotal >= 1000 || distanceKm <= 2) {
        fee = 0;
      } else if (distanceKm <= 5) {
        fee = 100;
      } else {
        fee = 200;
      }

      const name = customer.trim();
      if (fee === null) {
        console.log(`Sorry ${name}, we only deliver within 10 km.`);
      } else {
        const total = subtotal - discount + fee;
        console.log(`Customer: ${name}
Tomatoes: KSh ${subtotal}
Discount: KSh ${discount}
Delivery: KSh ${fee}
Total:    KSh ${total.toFixed(2)}`);
        const rawPayment = prompt("Payment method (mpesa / cash / card):");
        const paymentMethod = rawPayment ? rawPayment.trim().toLowerCase() : "";

        let paymentStatus;
        let paymentNote;

        switch (paymentMethod) {
          case "mpesa":
            paymentStatus = "pending_prompt";
            paymentNote = "Send M-Pesa STK push or pay via Till.";
            break;
          case "cash":
          case "pay on delivery":
            paymentStatus = "cash_on_delivery";
            paymentNote = "Collect cash upon order fulfillment.";
            break;
          case "card":
            paymentStatus = "card_terminal";
            paymentNote = "Process via card terminal.";
            break;
          default:
            paymentStatus = "invalid_method";
            paymentNote = "Unsupported payment method selected.";
        }

        console.log({ paymentMethod, paymentStatus, paymentNote });
      }
    }
  }
})();
(() => {
  const basketItems = 1;
  const basketTotal = 850;
  const isOrderPaid = false;

  const itemLabel = basketItems === 1 ? "item" : "items";
  const paymentBadge = isOrderPaid ? "PAID" : "UNPAID";
  const deliveryLabel =
    basketTotal >= 1000 ? "Free delivery" : `Delivery: KSh 100`;
  console.log(
    `${basketItems} ${itemLabel} | ${paymentBadge} | ${deliveryLabel}`,
  );
})();
(() => {
  const typedName = "";
  const displayName = typedName.trim() || "Guest";
  console.log(displayName); // "Guest"
  let rawDistance; // undefined (or null)
  const deliveryKm = rawDistance ?? 1;
  console.log(deliveryKm); // 1

  // Why || would be wrong if distance is 0:
  const zeroKm = 0;
  console.log(zeroKm || 1); // 1 -> wrongly overrides a valid 0 km distance!
  console.log(zeroKm ?? 1); // 0 -> preserves a valid 0 km distance
})();
(() => {
  const isOpen = true;
  const stockKg = 20;
  const kilos = 3;
  const isRegular = true;
  const total = 1200;

  if (!isOpen) {
    console.log("Sorry, we are closed");
  } else if (stockKg < kilos) {
    console.log("Not enough stock");
  } else {
    console.log("Order accepted");
  }

  const isReturningCustomer = isRegular;
  const meetsSpendThreshold = total >= 1000;
  const qualifiesForLoyaltyDiscount =
    isReturningCustomer && meetsSpendThreshold;

  const discount = qualifiesForLoyaltyDiscount ? total * 0.1 : 0;
  console.log(`Loyalty discount: KSh ${discount}`);
})();
(() => {
  const rawChoice = prompt(
    "Choose payment method:\n1 - Cash\n2 - M-Pesa\n3 - Card",
  );
  const choice = Number(rawChoice);
  const itemCount = 2;
  let deliveryNote; // undefined (missing note)

  console.log(
    "rawChoice:",
    rawChoice,
    "| typeof:",
    typeof rawChoice,
    "| choice:",
    choice,
  );

  let paymentInstructions;
  switch (choice) {
    case 1:
      paymentInstructions = "Pay cash upon delivery at the gate.";
      break;
    case 2:
      paymentInstructions =
        "Send via M-Pesa Till/Paybill and enter the confirmation code.";
      break;
    case 3:
      paymentInstructions = "Tap or insert your card on the POS terminal.";
      break;
    default:
      paymentInstructions =
        "Invalid selection. Please choose 1 (Cash), 2 (M-Pesa), or 3 (Card).";
  }

  const itemSummary = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  const noteText = deliveryNote ?? "No delivery note";

  console.log(`${itemSummary} | ${paymentInstructions} | Note: ${noteText}`);
})();
