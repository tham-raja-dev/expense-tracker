# Expense tracker — current implementation state

## Product and scope

- **Job:** Make periodic bank and card statement review easier; help people understand category contributions without maintaining a daily ledger.
- **Stage:** Phone-first web MVP for trying the Figma flow with fictional sample data.
- **Included:** Home, Upload, Profile, receipt-by-receipt categorisation, custom categories, transaction list and details, and Insights.
- **Deferred:** Real statement selection, Google sign-in, cloud persistence, multi-device restore, server-side parsing, and account deletion.
- **Data boundary:** Only fictional transactions are included. All state resets on refresh. Do not enter real financial data.

## Source of truth

- Figma file: `o3QVG2cpmasn38y9oH1viH`, page `14:2`.
- Home reference: node `67:520` (412 × 917): monthly spending strip, selected month, total and change, daily columns, category breakdown, Home / Upload / Profile navigation.
- Review reference: node `95:125`; category selected and unselected references: nodes `93:1208` and `98:1526`.
- Transactions reference: node `25:53`.
- Profile reference: node `23:718`.
- Insights reference: node `89:948`.
- Receipt detail reference: node `84:210`; category picker: `84:61`; add-category sheet: `84:145`.
- Receipt category selected/unassigned states: nodes `93:1208` and `98:1526`. Card review default state: `95:125`. Transaction-row icon examples: node `25:53`.
- The statement flow starts in Upload and opens directly into receipt review; there is no list-first review step.

## Screen contracts

| Screen | Main content | Primary interaction |
| --- | --- | --- |
| Home | Month tiles, total and monthly change, daily chart, category bar and rows | Select a month; open Insights; drill into a category |
| Upload | Disabled real-file entry plus fictional sample statement | Start sample review |
| Review | Receipt card, details, category grid, progress | Select a category, swipe or use previous/next, skip, add category |
| Transactions | Date-grouped list and category/month/bank/card filters | Open a transaction and inspect details |
| Insights | Monthly total and category mini charts with averages | Compare periods and reveal values on bars |
| Profile | Account placeholder, recent transactions, account options | Open all transactions |

## Visual direction

- 412px mobile canvas, white Home / list / profile screens, warm-paper receipt review and transaction details.
- Poppins, rounded receipt and category cards, muted category colors, pale blue chart bars, pink change badge.
- Gradients are confined to chart bars; no decorative page background.
- Mobile browser shell follows the Figma screen width; desktop keeps the same phone-first composition centered in the viewport.

## Implementation checks for design changes

- The month strip contains four weekly spend bars per month, using transactions dated in days 1–7, 8–14, 15–21, and 22 onward. Every bar uses the same scale across visible months; tapping a tile changes the selected month and its total below. Do not evenly redistribute sample transactions by day, since that makes the overview bars look like static decoration.
- Transaction category assignment follows the later `98:1526` and `93:1208` explorations: a layered, left-aligned receipt card contains the merchant, category chip, and four transaction-information rows. The unassigned state uses the slate canvas/options; after assignment the state switches to warm paper and the selected category option gets a white surface. Category choices are inline and use the two Coolicons shown in Figma; New category opens the `84:145` create-and-assign sheet. The earlier centered `84:210` receipt and `84:61` bottom sheet are superseded for this flow.
- Keep Figma Coolicons local in `assets/coolicons/`. Category choice icons use explicit per-category mappings; transaction rows use icons only where the reference shows them. The add-note and create-category plus are typographic pluses in their referenced frames.
- Before marking a screen complete, inspect it at the Figma 412px viewport and compare the screenshot against its exact node reference. Check interaction states too: month selection, category selection and change, custom-category assignment, and screen navigation. Record any intentional deviation in this document.
- If a screen reference or interaction contract is not found, record the exact open question instead of filling the gap with a generic pattern.

The screen-by-screen implementation gate and known design conflicts are recorded in [`design-implementation-checklist.md`](design-implementation-checklist.md).

## Next steps

Before any real statement data is accepted, add sign-in, cloud persistence, secure server-side parsing, retention limits, and account deletion. Then test with fictional statements and a small set of consenting users.
