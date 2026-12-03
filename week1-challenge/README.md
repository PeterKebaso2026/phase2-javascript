# Week 1 Checkout Simulator

A procedural JavaScript checkout and transaction fee simulator built with `prompt()`, `alert()`, `console.log()`, and `if / else` / `switch` control flow.

## Features

- **Customer & Phone Validation:** Trims and validates required customer names and checks for 10-digit phone numbers starting with `07` or `01`, formatting them with `+254`.
- **Transaction Type Selection:** Supports `1. Send money`, `2. Withdraw cash`, and `3. Pay a business` via `Number()` and `switch`.
- **Amount & Limit Guards:** Checks sequentially for empty/cancelled input, `NaN`, zero or negative values, amounts above `MAX_AMOUNT` (`150000`), and a minimum withdrawal of `50` for cash withdrawals.
- **Tiered Fee Lookup & Receipt:** Calculates transaction fees across brackets (`<= 100`, `<= 1000`, `<= 5000`, `<= 20000`, and above) and prints a formatted receipt to both `console.log()` and `alert()`.
