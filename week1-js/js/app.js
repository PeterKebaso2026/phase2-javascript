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
