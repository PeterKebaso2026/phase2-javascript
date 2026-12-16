# Pesa Haraka Web App (Week 2 Weekend Challenge)

A responsive, accessible one-page web application for calculating Pesa Haraka mobile money fees, validating transaction details, and generating a confirmation receipt.

## Screenshot

![Pesa Haraka Web App Screenshot](screenshot.png)

## Features

- **Live Fee Preview:** Updates immediately as the user types an amount or changes the transaction type (`Send money`, `Withdraw cash`, `Pay a business`).
- **Accessible Validation:** Inline error messages wired with `aria-invalid`, `aria-describedby`, and automatic focus management to the first invalid input.
- **Safe DOM Receipt:** Builds the confirmed receipt using `document.createElement()` and `textContent` with `254` phone formatting, thousands separators, a reference code, and `new Date().toLocaleString('en-KE')`.

## Test Results

| Test Case                       | Input / Action                                                 | Expected Result                        | Status |
| :------------------------------ | :------------------------------------------------------------- | :------------------------------------- | :----- |
| Valid send money                | `Send money`, `2,500`                                          | Fee `KSh 53`, Total `KSh 2,553`        | Pass   |
| Valid withdraw cash             | `Withdraw cash`, `50`                                          | Fee `KSh 11`, Total `KSh 61`           | Pass   |
| Valid pay a business            | `Pay a business`, `10,000`                                     | `Fee: FREE`, Total `KSh 10,000`        | Pass   |
| Withdrawal below minimum        | `Withdraw cash`, `49`                                          | Blocked with minimum KSh 50 error      | Pass   |
| Empty name                      | `""`                                                           | Blocked with full name error & focus   | Pass   |
| 5-digit phone                   | `"07123"`                                                      | Blocked with Kenyan phone format error | Pass   |
| Non-numeric / zero / over-limit | `"abc"`, `0`, `200000`                                         | Blocked with clear amount error        | Pass   |
| Band boundaries                 | `100`, `101`, `1000`, `1001`, `5000`, `5001`, `20000`, `20001` | Exact fee tier shown in live preview   | Pass   |
