console.log("Mama Mboga Fresh checkout is running");
// Stall details and items prices
const stallName = "Mama Mboga Fresh";
const locationName = "Kangemi";
const sukumaPrice = 20;
const tomatoesPrice = 80;
const onionsPrice = 60;

let total = 0;
total = total + sukumaPrice;
total = total + tomatoesPrice;
total = total + onionsPrice;

console.log("Stall:", stallName);
console.log("Location:", locationName);
console.log("Sukuma wiki price:", sukumaPrice, "KES");
console.log("Tomatoes price:", tomatoesPrice, "KES");
console.log("Onions price:", onionsPrice, "KES");
console.log("Running total:", total, "KES");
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

console.log("Receipt from", stallName);
console.log("Customer:", customerName);
console.log("Total to pay: KSh", total);
