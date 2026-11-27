# Design implementation checklist

This is the implementation gate for the phone-first sample-data MVP. A screen is not complete until its rendered 412 × 917 view and interaction states have been checked against the referenced Figma frame and the written product/engineering requirements.

## Source precedence

1. The latest explicit user direction for a specific detail.
2. The named Figma frame for that screen and state.
3. The PRD and engineering specification for behavior and data rules.
4. `docs/current-state.md` is an implementation note only; it is not a design source.

## Screen map

| Screen/state | Reference | Visual contract | Interaction contract | QA status |
| --- | --- | --- | --- | --- |
| Home | Figma `67:520`; latest user-provided month-strip image | Poppins; white canvas; five equal-width month cards visible together, each with four weekly bars; latest month first and selected; month total and change; daily chart; Figma category colors; full-width unboxed bottom navigation | Select month; open trends; drill into category | In progress; five-card weekly strip and daily chart adjusted; Coolicons mapped to Home, Upload, and Profile intent; screenshot comparison pending |
| Review, unassigned | Figma `95:125` | Warm paper; title and progress pill on one row; 3px progress track; receipt; swipe guidance; other details; white outlined category choices with Coolicons; add category | Assign category; previous/next/swipe; continue with no selection to leave it unassigned; create category | In progress; swipe gestures now drive animated receipt transitions; receipt contents explicitly left-aligned; runtime visual/gesture comparison pending |
| Review, selected category | Figma `93:1208` / `98:1526` | Warm paper; selected category state and inline category grid | Change category; create and assign category | In progress; selection updates receipt and canvas state; visual compare pending |
| Transactions | Figma `25:53` | White canvas; compact filter controls; date groups; merchant, amount, and compact category tags | Filter; open transaction details | In progress; at 412px, back button y=32, filters y=84, date heading y=155, first row y=189; screenshot comparison pending |
| Receipt/category assignment | Figma `98:1526` (unassigned) and `93:1208` (selected category) | Unassigned state uses slate canvas/options; assigned state uses warm paper/options; 36px back control; layered left-aligned receipt card; category chip and transaction rows in the same card; two-column category grid with Coolicons | Assign/change category; create and assign a custom category; return to list | In progress; later exploration implemented; visual compare pending |
| Category picker | Figma `98:1526` / `93:1208` | Inline two-column category grid; selected option has a white surface; New category occupies the first cell | Select or create a category; selection updates the receipt and state styling | In progress |
| New category | Figma `84:145` | Warm bottom sheet; name field; Create & assign and Cancel | Validate, create, assign, cancel | In progress |
| Profile | Figma `23:718` | White canvas; account summary; two recent transaction groups separated by a date; account options; bottom navigation | Open transaction/all transactions | In progress; measured 412px coordinates match key reference bounds; screenshot comparison pending |
| Insights | Figma `89:948` | White canvas; four charts for All expenses, Food & drinks, Groceries, and Entertainment; five monthly bars each; average and tap-to-reveal values | Tap chart bar to reveal amount | In progress; chart sections now match the reference; live screenshot comparison pending |

## Recorded conflicts and decisions

- **Month strip:** Figma `67:520` is an older six-block treatment. The user's later image shows five larger cards with four weekly bars and the selected card first. The implementation now puts the latest month first, selects November in the seed view, and uses one common weekly-spend scale across cards.
- **Category names:** Home `67:520` uses shorter labels for Food, Commute, Utilities, Healthcare, and Uncategorised; review/detail use the longer category names. The home screen uses the short Figma labels as display aliases only; transaction/category selection keeps the full category name. Home summary must keep totals accurate and make categories beyond the first six reachable.
- **Category icons:** Frame `95:125` uses colored dots; later frames `93:1208`/`98:1526` use two Coolicons across the category choices. In the latest mapping, Food & drink uses Finance / receipt and Finance uses Food / utensils; the other category mappings follow their exact Figma layers. The category-picker add action is a text button in the latest frame.
- **Review header and category actions:** Frame `95:125` has no back button; its title and bordered progress pill share one row. The progress track sits directly below. A separate “Leave unassigned” button is not part of the frame or chosen swipe flow; continue without a category to leave the transaction unassigned.
- **Transaction-detail exploration:** `84:210` is the earlier centered receipt plus bottom sheet. The later `98:1526`/`93:1208` frames show the replacement direction: a layered left-aligned receipt card, inline transaction information, and inline two-column category assignment grid. Implement and compare against the later frames.
- **Sample data:** The previous generator split large expenses into repeated ₹4,500 rows, which made the list unrealistic and inflated review counts. It now generates one transaction per sample merchant and retains monthly totals.
- **Sample chart distribution:** Synthetic transactions are spread across all four weeks using a deterministic amount-balancing pass, keeping each month’s exact total while avoiding a repeated first-week spike. The unusually large single investment sample was reduced to ₹20,000 so the home chart reads as ordinary spending rather than one extreme outlier.
- **Profile sample:** November keeps Corner Café and Electricity bill on 22 Nov, then Movie tickets and Monthly bus pass on 21 Nov, preserving the exact grouping shown in Profile `23:718`. Profile-only labels use Utilities and Transport as in the frame.
- **Insights categories:** Figma `89:948` contains All expenses, Food & drinks, Groceries, and Entertainment. Groceries are derived from fictional food transactions with grocery merchants.
- **Review sample:** The upload demo uses the first 18 distinct sample transactions and starts each one as Unassigned, matching the 18-item receipt review reference. Historical home months keep their seeded category assignments for the spending overview.
- **Persistence scope:** The repository preview is sample-only/in-memory. The PRD and engineering spec require account-backed persistence for a real MVP; do not imply the preview has sign-in, cloud restore, or real statement import.

## Change and verification gate

For every UI change, record the relevant Figma node, implement only the traced difference, inspect the source diff, render at 412 × 917, and compare the screenshot and key interaction state against the reference. Check console/runtime rendering before sharing. If the frame and later user direction conflict, record which source takes precedence. Do not append corrective CSS overrides; edit the owning rule/component so each component has one effective style definition. Do not call the work design-complete while any screen/state remains unchecked.

## Current QA note — 2026-11-27

- Live browser accessibility states, interactions, and 412px element bounds have been checked for Home, the 18-item review entry, the newer receipt/category-assignment screen, Transactions, Profile, and Insights.
- Live preview screenshots are now available. Comparison against Figma `67:520` showed the bottom navigation had an unapproved bordered pill; it now follows the frame’s full-width, unboxed 45px layout. The Home screenshot comparison and remaining Upload, category-selection, and review states are still open.
- 2026-11-27: mapped bottom-nav icons to Home/Upload/Profile semantics; revised the five-card weekly strip and daily chart sizing; added pointer-based receipt swiping and animated transitions; replaced plus/check/close text glyphs with Coolicons. JavaScript syntax and whitespace checks pass. Visual screenshot comparison and in-browser swipe verification remain open because Chromium is unavailable in this workspace.
