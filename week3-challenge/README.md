# Umoja Chama Tracker (Week 3 Weekend Challenge)

Savings group tracker for Umoja Chama in Githurai (`week3-challenge/`).

## How to Use

1. Open `index.html` in a browser (or serve the folder with a static server).
2. Search by member name or phone number, filter by status (`All`, `Owes`, `Up to date`, `Ahead`), or sort by name or balance.
3. Record a new contribution (`50` to `100,000` KSh, whole number) to update member totals, summary stats, and the table.

## Console Test Results (Starter Data)

- `totalPaid(members[3])` (Mutua Musyoka) -> `0`
- `balance(members[3])` (Mutua Musyoka) -> `-3000`
- `status(members[3])` (Mutua Musyoka) -> `'Owes'`
- `totalPaid(members[2])` (Akinyi Achieng) -> `3200`
- `balance(members[2])` (Akinyi Achieng) -> `200`
- `status(members[2])` (Akinyi Achieng) -> `'Ahead'`
- `groupTotal(members)` -> `15400`
- `computeSummary(members).totalOwed` -> `9300`

## Screenshot

![Umoja Chama Tracker screenshot](screenshot.png)
