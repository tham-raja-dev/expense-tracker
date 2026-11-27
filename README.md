# Expense tracker web MVP

A phone-first, sample-data MVP that follows the supplied Figma screens and the agreed import → review → understand-spending flow.

## Run locally

From this folder:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Included

- Figma-shaped Home screen with monthly selector, total and change, daily bars, and category breakdown.
- Home / Upload / Profile navigation.
- Sample statement flow that opens directly into one-receipt-at-a-time category review.
- Previous, next, swipe, leave-unassigned, selected-category, and create-category interactions.
- All transactions, transaction details, and Insights screens based on the supplied frames.
- Fictional monthly data that reconciles to each displayed total.

## Data boundaries

Only fictional sample transactions are included. Real statement upload, Google sign-in, server parsing, cloud sync, and account deletion are not implemented. The app uses in-memory state; edits reset on refresh. Do not enter real bank data.
