# Buyer Payable Page — Test Cases

Module: **buyer-payable** (the Payables page of the Buyer: summary tiles, invoice grid, reject / download actions, the Tax Invoice preview, the Pay with Card page, 3-D Secure results and the bulk payment upload)
Criticality: **Critical** (the page the Buyer pays from). **Real changes were approved on 2026-10-23** (before that nothing was changed): ONE fresh invoice raised and paid with the Geidea test card, six Pending invoices rejected (one per reason), payment files with invented invoice numbers uploaded, and TEN fresh 10 AED invoices raised from the supplier side only for the bulk payment checks (BP-S12: eight of them paid by bulk files, one of them wrongly, see KI-BP-013). The scripts that change data run only when asked (BP_PAY_INVOICE, BP_REAL_REJECT=yes, BP_REAL_UPLOAD=yes, BP_BULK_PREFIX); everything else is read-only or answered locally.
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Buyer Payable Page" (84 manual cases, all traced in the table at the end), live UAT screens captured 2026-10-22 (locator map: `locator-maps/Buyer-Payable-Page-Elements.md`), and a page-level gap review (2026-10-22).
**Structure: one script per case** in `source/web/chrome/specs/Buyer Payable Page/`. **No duplicates (owner decision):** 10 manual cases that the Buyer Dashboard module already covers (summary tiles, search, page size, paging, columns, upload page checks) point to the existing BD-PAY / BD-CAL / BD-UPL scripts instead of being repeated here.

Current state of the module (2026-10-22): **262 scripts**: 252 run, **10 are NOT EXECUTED** (`Not Executed/`). Latest result of the 252 that run: **193 pass, 21 ran once for real (the payment, BP-S8-PAY-20: approved on 2026-10-23, rerunnable only with a new invoice), 38 fail and every one of those is an `@known-defect` script** (KI-BP-001..023).
Run: `npm run test -- --product=chrome --module="Buyer Payable Page"` with `WORKERS=4` (about 5 minutes; with four workers a tile script can time out once: run it alone). Account: Buyer from `.env` (OTP 000000).

Regression set: BP-S1-TILE-02, BP-S1-TILE-05, BP-S2-REJ-04, BP-S2-REJ-06, BP-S2-DL-01, BP-S3-TAX-02, BP-S3-TAX-03, BP-S4-UPL-02, BP-S4-UPL-05.

## Summary by area
| Area | Scripts | Pass | Known defect | Not executed |
|---|---|---|---|---|
| S1 Summary tiles and grid | 21 | 16 | 5 | 0 |
| S2 Selection, reject, download | 19 | 17 | 2 | 0 |
| S3 Tax Invoice preview | 6 | 5 | 1 | 0 |
| S4 Bulk upload page | 10 | 7 | 3 | 0 |
| S5 Invoice Tracker | 7 | 6 | 1 | 0 |
| S7 End to end | 3 | 3 | 0 | 0 |
| S6 Not executed (pay, 3-D Secure, bulk processing) | 9 | 1 | 0 | 8 |

## Scripts

### TC-S1-COLS-01-SAME-COLUMNS-FOR-EVERY-TILE — The grid keeps the same 18 columns for every tile (the manual expects status-specific columns)
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-COLS-01-SAME-COLUMNS-FOR-EVERY-TILE.spec.ts`
- Notes: Manual: TC_PAY_012.

### TC-S1-GRID-01-SUPPLIER-NAME-OPENS-A-QUICK-VIEW-OF-THAT-INVOICE — Clicking the supplier name opens a Quick View with the invoice number, amounts, dates and status of that row
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-GRID-01-SUPPLIER-NAME-OPENS-A-QUICK-VIEW-OF-THAT-INVOICE.spec.ts`
- Notes: Manual: extra.

### TC-S1-GRID-02-QUICK-VIEW-CLOSES-WITH-ITS-CLOSE-BUTTON — The Quick View closes with its Close button and the grid is unchanged behind it
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-GRID-02-QUICK-VIEW-CLOSES-WITH-ITS-CLOSE-BUTTON.spec.ts`
- Notes: Manual: extra.

### TC-S1-GRID-03-QUICK-VIEW-CLOSES-WITH-ESC-OR-A-CLICK-OUTSIDE — The Quick View closes with Esc and with a click outside it @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-GRID-03-QUICK-VIEW-CLOSES-WITH-ESC-OR-A-CLICK-OUTSIDE.spec.ts`
- Notes: Manual: extra. Known defect: The Quick View stays open after Esc and after a click outside it; only its Close button closes it (live 2026-10-22).

### TC-S1-SRCH-01-CASE-DOES-NOT-MATTER-IN-THE-SEARCH — Searching "invoicee_0025" in lower case finds the invoice Invoicee_0025
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-SRCH-01-CASE-DOES-NOT-MATTER-IN-THE-SEARCH.spec.ts`
- Notes: Manual: extra.

### TC-S1-SRCH-02-SEARCH-BY-STATUS-WORD-LISTS-ONLY-THAT-STATUS — Searching the word PARTIALLY lists only PARTIALLY PAID invoices
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-SRCH-02-SEARCH-BY-STATUS-WORD-LISTS-ONLY-THAT-STATUS.spec.ts`
- Notes: Manual: TC_PAY_015.

### TC-S1-SRCH-03-WHITESPACE-ONLY-SEARCH-DOES-NOT-BREAK-THE-GRID — Searching only spaces shows the grid without an error (all rows or none) and the Buyer can clear the box to get every invoice back
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-SRCH-03-WHITESPACE-ONLY-SEARCH-DOES-NOT-BREAK-THE-GRID.spec.ts`
- Notes: Manual: extra.

### TC-S1-SRCH-04-VERY-LONG-SEARCH-TEXT-GIVES-AN-EMPTY-GRID — A 500-character search text shows an empty grid or no match without a page error, and clearing it restores the list
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-SRCH-04-VERY-LONG-SEARCH-TEXT-GIVES-AN-EMPTY-GRID.spec.ts`
- Notes: Manual: extra.

### TC-S1-TILE-01-DEFAULT-VIEW-LISTS-EVERY-INVOICE-OF-THE-ENTITY — Before any tile is chosen the grid lists every invoice of the entity and "Showing x to y of z" equals the number of invoices the service returned
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-01-DEFAULT-VIEW-LISTS-EVERY-INVOICE-OF-THE-ENTITY.spec.ts`
- Notes: Manual: TC_PAY_002.

### TC-S1-TILE-02-COUNT-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO — The number on the Settled tile equals the number of rows the grid shows after the tile is clicked @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-02-COUNT-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`
- Notes: Manual: TC_PAY_003. Known defect: The tile number and the filtered list disagree (live 2026-10-22: Settled 1066 vs 1093 rows, Partially Settled 3 vs 2, Outstanding 85 vs 80, Overdue 85 vs 82; only Offline Settled agrees: 27).

### TC-S1-TILE-02-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS — Clicking the Settled tile filters the grid so every row shown has the status PAID or PAID OFFLINE
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-02-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS.spec.ts`
- Notes: Manual: TC_PAY_003.

### TC-S1-TILE-03-COUNT-PARTIALLY-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO — The number on the Partially Settled tile equals the number of rows the grid shows after the tile is clicked @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-03-COUNT-PARTIALLY-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`
- Notes: Manual: TC_PAY_004. Known defect: The tile number and the filtered list disagree (live 2026-10-22: Settled 1066 vs 1093 rows, Partially Settled 3 vs 2, Outstanding 85 vs 80, Overdue 85 vs 82; only Offline Settled agrees: 27).

### TC-S1-TILE-03-PARTIALLY-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS — Clicking the Partially Settled tile filters the grid so every row shown has the status PARTIALLY PAID
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-03-PARTIALLY-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS.spec.ts`
- Notes: Manual: TC_PAY_004.

### TC-S1-TILE-04-COUNT-OFFLINE-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO — The number on the Offline Settled tile equals the number of rows the grid shows after the tile is clicked @known-defect
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-04-COUNT-OFFLINE-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`
- Notes: Manual: TC_PAY_005.

### TC-S1-TILE-04-OFFLINE-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS — Clicking the Offline Settled tile filters the grid so every row shown has the status PAID OFFLINE
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-04-OFFLINE-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS.spec.ts`
- Notes: Manual: TC_PAY_005.

### TC-S1-TILE-05-COUNT-OUTSTANDING-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO — The number on the Outstanding Invoices tile equals the number of rows the grid shows after the tile is clicked @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-05-COUNT-OUTSTANDING-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`
- Notes: Manual: TC_PAY_006. Known defect: The tile number and the filtered list disagree (live 2026-10-22: Settled 1066 vs 1093 rows, Partially Settled 3 vs 2, Outstanding 85 vs 80, Overdue 85 vs 82; only Offline Settled agrees: 27).

### TC-S1-TILE-05-OUTSTANDING-TILE-FILTERS-THE-GRID-TO-ITS-STATUS — Clicking the Outstanding Invoices tile filters the grid so every row shown has the status PENDING
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-05-OUTSTANDING-TILE-FILTERS-THE-GRID-TO-ITS-STATUS.spec.ts`
- Notes: Manual: TC_PAY_006.

### TC-S1-TILE-06-OVERDUE-TILE-FILTERS-TO-INVOICES-PAST-THEIR-DUE-DATE — Clicking the Overdue Invoices tile shows only invoices that are not settled and whose Invoice Due Date is before today
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-06-OVERDUE-TILE-FILTERS-TO-INVOICES-PAST-THEIR-DUE-DATE.spec.ts`
- Notes: Manual: TC_PAY_007.

### TC-S1-TILE-07-COUNT-OVERDUE-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO — The number on the Overdue Invoices tile equals the number of rows the grid shows after the tile is clicked @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-07-COUNT-OVERDUE-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`
- Notes: Manual: TC_PAY_007. Known defect: Overdue tile 85 but the list has 82 rows (live 2026-10-22).

### TC-S1-TILE-08-CLICKING-A-TILE-AGAIN-OR-ANOTHER-TILE-CHANGES-THE-FILTER — Clicking a second tile replaces the first filter (Settled then Outstanding shows only PENDING rows)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-08-CLICKING-A-TILE-AGAIN-OR-ANOTHER-TILE-CHANGES-THE-FILTER.spec.ts`
- Notes: Manual: extra.

### TC-S1-TILE-09-AMOUNT-TILES-DO-NOT-CHANGE-THE-GRID — Clicking the Amount Received or Pending Amount tile leaves the grid and the "Showing" label as they are (they are not filters)
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S1-TILE-09-AMOUNT-TILES-DO-NOT-CHANGE-THE-GRID.spec.ts`
- Notes: Manual: extra.

### TC-S10-BULK-01-INVENTED-INVOICES-ARE-REJECTED-UP-FRONT-WITH-A-REASON — Generating a payment file whose invoices do not exist pays nothing: 0 successful, 0 failed payments, all rows "Rejected before processing" with "Invoice not found in DB"
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-01-INVENTED-INVOICES-ARE-REJECTED-UP-FRONT-WITH-A-REASON.spec.ts`
- Notes: Manual: TC_PAY_070, TC_PAY_077.

### TC-S10-BULK-02-DOWNLOAD-CSV-HOLDS-THE-REJECTED-ROWS — Download CSV on the result screen gives a CSV with the rejected invoice numbers and the reason
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-02-DOWNLOAD-CSV-HOLDS-THE-REJECTED-ROWS.spec.ts`
- Notes: Manual: TC_PAY_078.

### TC-S10-BULK-03-UPLOAD-ANOTHER-FILE-STARTS-OVER-AND-ACCEPTS-A-CORRECTED-FILE — Upload Another File returns to an empty upload box with Generate disabled and accepts a new CSV (scanned "File is safe.")
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-03-UPLOAD-ANOTHER-FILE-STARTS-OVER-AND-ACCEPTS-A-CORRECTED-FILE.spec.ts`
- Notes: Manual: TC_PAY_079.

### TC-S10-BULK-04-GO-TO-PAYABLES-RETURNS-TO-THE-GRID — Go to Payables on the result screen returns to the Payables grid with its tiles
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-04-GO-TO-PAYABLES-RETURNS-TO-THE-GRID.spec.ts`
- Notes: Manual: TC_PAY_075.

### TC-S10-BULK-05-FILE-WITHOUT-THE-INVOICE-NUMBER-COLUMN-IS-REFUSED-CLEARLY — A CSV without the mandatory Invoice Number column is refused with a clear message and nothing is processed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-05-FILE-WITHOUT-THE-INVOICE-NUMBER-COLUMN-IS-REFUSED-CLEARLY.spec.ts`
- Notes: Manual: TC_PAY_082.

### TC-S10-BULK-06-BAD-AMOUNT-AND-DATE-FORMATS-GIVE-ROW-LEVEL-REASONS — Rows with an amount of "abc" and a date of "31/31/2026" are rejected with a reason per row and nothing is processed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-06-BAD-AMOUNT-AND-DATE-FORMATS-GIVE-ROW-LEVEL-REASONS.spec.ts`
- Notes: Manual: TC_PAY_083.

### TC-S10-BULK-07-HEADER-ONLY-FILE-IS-HANDLED-WITH-A-MESSAGE — A CSV with only the header row, once generated, gives a clear "no records" style message and nothing is processed
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-07-HEADER-ONLY-FILE-IS-HANDLED-WITH-A-MESSAGE.spec.ts`
- Notes: Manual: TC_PAY_081.

### TC-S10-BULK-08-INVENTED-INVOICES-LEAVE-EVERY-REAL-INVOICE-UNCHANGED — After the uploads of invented invoices the Payables tiles and the invoice count are exactly as before (nothing was created or paid)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S10-BULK-08-INVENTED-INVOICES-LEAVE-EVERY-REAL-INVOICE-UNCHANGED.spec.ts`
- Notes: Manual: extra.

### TC-S11-FILT-01-SEARCH-DOES-NOT-MATCH-DATES — Typing a due date exactly as shown ("22-Aug-2026") finds nothing: the search box covers supplier, invoice number and status only
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-FILT-01-SEARCH-DOES-NOT-MATCH-DATES.spec.ts`
- Notes: Manual: TC_PAY_015.

### TC-S11-FILT-02-SEARCH-DOES-NOT-MATCH-AMOUNTS — Typing an amount as shown ("10,000") finds nothing: amounts are not searched
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-FILT-02-SEARCH-DOES-NOT-MATCH-AMOUNTS.spec.ts`
- Notes: Manual: TC_PAY_015.

### TC-S11-FILT-03-SEARCH-IS-CLEARED-OR-KEPT-WHEN-A-TILE-IS-CLICKED — After searching, clicking a tile gives a grid that is consistent: every row matches the tile and the "Showing" total equals the rows of that tile
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-FILT-03-SEARCH-IS-CLEARED-OR-KEPT-WHEN-A-TILE-IS-CLICKED.spec.ts`
- Notes: Manual: extra.

### TC-S11-NAV-01-CLICKING-A-PAGE-NUMBER-JUMPS-TO-THAT-PAGE — Clicking page number 3 shows rows 21 to 30 and marks 3 as the active page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-01-CLICKING-A-PAGE-NUMBER-JUMPS-TO-THAT-PAGE.spec.ts`
- Notes: Manual: TC_PAY_019.

### TC-S11-NAV-02-LAST-PAGE-DISABLES-NEXT-AND-LAST — On the last page the next and last buttons are disabled, the previous and first buttons work, and "Showing" ends at the total
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-02-LAST-PAGE-DISABLES-NEXT-AND-LAST.spec.ts`
- Notes: Manual: TC_PAY_020.

### TC-S11-NAV-03-FIRST-PAGE-DISABLES-FIRST-AND-PREVIOUS — On the first page the first and previous buttons are disabled and next / last work
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-03-FIRST-PAGE-DISABLES-FIRST-AND-PREVIOUS.spec.ts`
- Notes: Manual: TC_PAY_020.

### TC-S11-NAV-04-CHANGING-THE-PAGE-SIZE-RETURNS-TO-THE-FIRST-PAGE — After going to page 3, choosing another page size shows the first page of that size
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-04-CHANGING-THE-PAGE-SIZE-RETURNS-TO-THE-FIRST-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-S11-NAV-05-TILE-FILTER-IS-KEPT-WHEN-THE-PAGE-CHANGES — With the Outstanding tile chosen, moving to page 2 and back keeps the Pending-only filter and the total
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-05-TILE-FILTER-IS-KEPT-WHEN-THE-PAGE-CHANGES.spec.ts`
- Notes: Manual: extra.

### TC-S11-NAV-06-LAST-PAGE-OF-A-TILE-ENDS-AT-ITS-TOTAL — The last page of the Outstanding tile ends exactly at its total and holds only Pending rows
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-06-LAST-PAGE-OF-A-TILE-ENDS-AT-ITS-TOTAL.spec.ts`
- Notes: Manual: extra.

### TC-S11-NAV-07-PAGING-INSIDE-A-SEARCH-STAYS-INSIDE-THE-SEARCH — A search that matches more than ten invoices (INVOICEE_00) can be paged: page 2 shows rows 11 to 20 that all still match, and the total follows the search
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-NAV-07-PAGING-INSIDE-A-SEARCH-STAYS-INSIDE-THE-SEARCH.spec.ts`
- Notes: Manual: extra.

### TC-S11-SIZE-010-PAGE-SIZE-10-SHOWS-THAT-MANY-ROWS — Choosing 10 rows per page shows "Showing 1 to 10" and really draws 10 rows
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SIZE-010-PAGE-SIZE-10-SHOWS-THAT-MANY-ROWS.spec.ts`
- Notes: Manual: TC_PAY_018.

### TC-S11-SIZE-020-PAGE-SIZE-20-SHOWS-THAT-MANY-ROWS — Choosing 20 rows per page shows "Showing 1 to 20" and really draws 20 rows @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SIZE-020-PAGE-SIZE-20-SHOWS-THAT-MANY-ROWS.spec.ts`
- Notes: Manual: TC_PAY_018. Known defect: The label says "Showing 1 to 20" but the grid keeps drawing 10 rows (live 2026-10-23, same as KI-BD-010).

### TC-S11-SIZE-050-PAGE-SIZE-50-SHOWS-THAT-MANY-ROWS — Choosing 50 rows per page shows "Showing 1 to 50" and really draws 50 rows @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SIZE-050-PAGE-SIZE-50-SHOWS-THAT-MANY-ROWS.spec.ts`
- Notes: Manual: TC_PAY_018. Known defect: The label says "Showing 1 to 50" but the grid keeps drawing 10 rows (live 2026-10-23, same as KI-BD-010).

### TC-S11-SIZE-100-PAGE-SIZE-100-SHOWS-THAT-MANY-ROWS — Choosing 100 rows per page shows "Showing 1 to 100" and really draws 100 rows @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SIZE-100-PAGE-SIZE-100-SHOWS-THAT-MANY-ROWS.spec.ts`
- Notes: Manual: TC_PAY_018. Known defect: The label says "Showing 1 to 100" but the grid keeps drawing 10 rows (live 2026-10-23, same as KI-BD-010).

### TC-S11-SORT-01-INVOICE-NUMBER — Clicking the Invoice Number heading changes the order of the rows and a second click gives yet another order @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-01-INVOICE-NUMBER.spec.ts`
- Notes: Manual: extra. Known defect: The Invoice Number heading shows a sort icon and a pointer but clicking it leaves the rows exactly as they were (live 2026-10-23); only Invoice Amount sorts.

### TC-S11-SORT-02-DUE-DATE — Clicking the Invoice Due Date heading changes the order of the rows and a second click gives yet another order @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-02-DUE-DATE.spec.ts`
- Notes: Manual: extra. Known defect: The Invoice Due Date heading shows a sort icon and a pointer but clicking it leaves the rows exactly as they were (live 2026-10-23); only Invoice Amount sorts.

### TC-S11-SORT-03-PAYMENT-STATUS — Clicking the Payment Status heading changes the order of the rows and a second click gives yet another order @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-03-PAYMENT-STATUS.spec.ts`
- Notes: Manual: extra. Known defect: The Payment Status heading shows a sort icon and a pointer but clicking it leaves the rows exactly as they were (live 2026-10-23); only Invoice Amount sorts.

### TC-S11-SORT-04-BUSINESS-NAME — Clicking the Business Name heading changes the order of the rows and a second click gives yet another order @known-defect
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-04-BUSINESS-NAME.spec.ts`
- Notes: Manual: extra. Known defect: The Business Name heading shows a sort icon and a pointer but clicking it leaves the rows exactly as they were (live 2026-10-23); only Invoice Amount sorts.

### TC-S11-SORT-05-INVOICE-AMOUNT-FIRST-CLICK-SORTS-ASCENDING — Clicking the Invoice Amount heading orders the shown rows from the smallest amount to the largest
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-05-INVOICE-AMOUNT-FIRST-CLICK-SORTS-ASCENDING.spec.ts`
- Notes: Manual: extra.

### TC-S11-SORT-06-INVOICE-AMOUNT-SECOND-CLICK-SORTS-DESCENDING — A second click on the Invoice Amount heading shows the largest invoice amount of all invoices first (descending) @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-06-INVOICE-AMOUNT-SECOND-CLICK-SORTS-DESCENDING.spec.ts`
- Notes: Manual: extra. Known defect: A second click on Invoice Amount does not give a descending order: the grid goes back to its default order, and the largest invoice of the list is not first (live 2026-10-23).

### TC-S11-SORT-07-AMOUNT-SORT-COVERS-EVERY-INVOICE-NOT-ONLY-THE-VISIBLE-PAGE — After sorting by Invoice Amount ascending, the first row on page 1 holds the smallest amount of ALL invoices (not only of the ten rows that were on screen) @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S11-SORT-07-AMOUNT-SORT-COVERS-EVERY-INVOICE-NOT-ONLY-THE-VISIBLE-PAGE.spec.ts`
- Notes: Manual: extra. Known defect: Sorting by Invoice Amount only reorders the ten rows already on screen: the smallest invoice of the whole list is not on page 1 after an ascending sort (live 2026-10-23).

### TC-S12-BULK-14-INVOICE-PAST-ITS-THRESHOLD-DATE-IS-NOT-PAID-BY-A-BULK-FILE — A bulk file naming an invoice that is past its threshold (counted from Invoice Raised on FCP) does not pay it and reports it as failed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-14-INVOICE-PAST-ITS-THRESHOLD-DATE-IS-NOT-PAID-BY-A-BULK-FILE.spec.ts`
- Notes: Manual: extra: owner rule 2026-11-03 (a past-threshold invoice is not paid by single or bulk payment); needs BP_BULK_PAST=yes; refused upfront: Bulk Payment Summary REJECTED UPFRONT 1, nothing paid.

### TC-S12-BULK-15-PAYMENT-AMOUNT-ABOVE-THE-INVOICE-AMOUNT-IS-NOT-ACCEPTED-AND-NOTHING-IS — Payment amount above the invoice amount is not accepted and nothing is paid
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-15-PAYMENT-AMOUNT-ABOVE-THE-INVOICE-AMOUNT-IS-NOT-ACCEPTED-AND-NOTHING-IS.spec.ts`
- Notes: Manual: extra (over-amount row).

### TC-S12-BULK-16-WRONG-SUPPLIER-NAME-IN-THE-FILE-IS-NOT-PAID — Wrong supplier name in the file is not paid
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-16-WRONG-SUPPLIER-NAME-IN-THE-FILE-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (wrong supplier name).

### TC-S12-BULK-17-WRONG-BUYER-UNIQUE-ID-IN-THE-FILE-IS-NOT-PAID — Wrong Buyer Unique ID in the file is not paid
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-17-WRONG-BUYER-UNIQUE-ID-IN-THE-FILE-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (wrong Buyer Unique ID).

### TC-S12-BULK-18-WRONG-PAYMENT-CURRENCY-IN-THE-FILE-IS-NOT-PAID — Wrong payment currency in the file is not paid
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-18-WRONG-PAYMENT-CURRENCY-IN-THE-FILE-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (wrong currency).

### TC-S12-BULK-19-WRONG-INVOICE-DATE-IN-THE-FILE-IS-NOT-PAID — Wrong invoice date in the file is not paid
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-19-WRONG-INVOICE-DATE-IN-THE-FILE-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (wrong invoice date).

### TC-S12-BULK-20-PAYMENT-AMOUNT-OF-ZERO-IS-NOT-PAID — Payment amount of zero is not paid
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-20-PAYMENT-AMOUNT-OF-ZERO-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (zero amount).

### TC-S12-BULK-21-NON-NUMERIC-PAYMENT-AMOUNT-IS-NOT-PAID — Non numeric payment amount is not paid
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-21-NON-NUMERIC-PAYMENT-AMOUNT-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (text in the amount).

### TC-S12-BULK-22-NEGATIVE-PAYMENT-AMOUNT-IS-NOT-PAID — Negative payment amount is not paid
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-22-NEGATIVE-PAYMENT-AMOUNT-IS-NOT-PAID.spec.ts`
- Notes: Manual: extra (negative amount).

### TC-S12-BULK-23-TWO-INVOICES-IN-ONE-FILE-WITH-A-BOM-AND-WINDOWS-LINE-ENDINGS-ARE-BOTH- — Two invoices in one file with a BOM and Windows line endings are both paid
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-23-TWO-INVOICES-IN-ONE-FILE-WITH-A-BOM-AND-WINDOWS-LINE-ENDINGS-ARE-BOTH-.spec.ts`
- Notes: Manual: TC_PAY_074, TC_PAY_080, TC_PAY_072, TC_PAY_073; replaces NE BP-S10-BULK-09 and BULK-11.

### TC-S12-BULK-24-PARTIAL-PAYMENT-OF-5-ON-A-10-AED-INVOICE-LEAVES-THE-INVOICE-PARTLY-PAI — Partial payment of 5 on a 10 AED invoice leaves the invoice partly paid with 5 outstanding
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-24-PARTIAL-PAYMENT-OF-5-ON-A-10-AED-INVOICE-LEAVES-THE-INVOICE-PARTLY-PAI.spec.ts`
- Notes: Manual: extra (partial payment through the file).

### TC-S12-BULK-25-PAYING-THE-REMAINING-5-OF-A-PARTLY-PAID-INVOICE-COMPLETES-IT — Paying the remaining 5 of a partly paid invoice completes it
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-25-PAYING-THE-REMAINING-5-OF-A-PARTLY-PAID-INVOICE-COMPLETES-IT.spec.ts`
- Notes: Manual: extra (settle the rest of a partial payment).

### TC-S12-BULK-26-THE-SAME-INVOICE-TWICE-IN-ONE-FILE-IS-PAID-ONCE-ONLY — The same invoice twice in one file is paid once only
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-26-THE-SAME-INVOICE-TWICE-IN-ONE-FILE-IS-PAID-ONCE-ONLY.spec.ts`
- Notes: Manual: extra (duplicate row).

### TC-S12-BULK-27-A-FILE-WITH-A-VALID-INVOICE-AN-INVENTED-INVOICE-AND-AN-OVER-AMOUNT-ROW — A file with a valid invoice, an invented invoice and an over-amount row pays only the valid one
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-27-A-FILE-WITH-A-VALID-INVOICE-AN-INVENTED-INVOICE-AND-AN-OVER-AMOUNT-ROW.spec.ts`
- Notes: Manual: TC_PAY_084; replaces NE BP-S10-BULK-12.

### TC-S12-BULK-28-AN-INVOICE-THAT-IS-ALREADY-PAID-IS-NOT-PAID-AGAIN-BY-A-SECOND-FILE — An invoice that is already paid is not paid again by a second file
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-28-AN-INVOICE-THAT-IS-ALREADY-PAID-IS-NOT-PAID-AGAIN-BY-A-SECOND-FILE.spec.ts`
- Notes: Manual: TC_PAY_076; replaces NE BP-S10-BULK-13.

### TC-S12-BULK-29-END-TO-END-PAYABLES-PAY-INVOICES-IN-BULK-UPLOAD-GENERATE-PROCESSING-SU — End to end: Payables, Pay Invoices in Bulk, upload, generate, processing, summary, back to Payables and the invoice is Paid
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-29-END-TO-END-PAYABLES-PAY-INVOICES-IN-BULK-UPLOAD-GENERATE-PROCESSING-SU.spec.ts`
- Notes: Manual: end to end: TC_PAY_070..074, TC_PAY_080.

### TC-S12-BULK-30-WITHOUT-A-SAVED-CARD-THE-BULK-UPLOAD-PAGE-ASKS-FOR-A-CARD-FIRST — Without a saved card the bulk payment page shows "No Saved Card Found" with Add Card and Cancel; Add Card leads to Payment Methods and nothing can be uploaded
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S12-BULK-30-WITHOUT-A-SAVED-CARD-THE-BULK-UPLOAD-PAGE-ASKS-FOR-A-CARD-FIRST.spec.ts`
- Notes: Manual: extra (bulk payment failure case: no card).

### TC-S13-AFTERPAY-01-BULK-PAID-INVOICE-ROW-AND-TRACKER — After a payment by bulk file the grid row shows PAID with the full settled amount, nothing due, and the tracker lists the payment
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-AFTERPAY-01-BULK-PAID-INVOICE-ROW-AND-TRACKER.spec.ts`
- Notes: Manual: extra (grid and tracker after a bulk payment).

### TC-S13-AFTERPAY-01-CARD-PAID-INVOICE-ROW-AND-TRACKER — After a payment by card (PDF button) the grid row shows PAID with the full settled amount, nothing due, and the tracker lists the payment
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-AFTERPAY-01-CARD-PAID-INVOICE-ROW-AND-TRACKER.spec.ts`
- Notes: Manual: extra (grid and tracker after a card payment).

### TC-S13-AFTERPAY-01-TWO-PAID-INVOICE-ROW-AND-TRACKER — After a payment by bulk file in two parts (5 + 5) the grid row shows PAID with the full settled amount, nothing due, and the tracker lists the payments
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-AFTERPAY-01-TWO-PAID-INVOICE-ROW-AND-TRACKER.spec.ts`
- Notes: Manual: extra (grid and tracker after 5 + 5 payments).

### TC-S13-AFTERPAY-02-SETTLED-DATE-IS-FILLED-FOR-INVOICES-PAID-IN-THE-APP — The Invoice Settled Date of an invoice paid in the app (card or bulk file) shows the payment date instead of "-" @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-AFTERPAY-02-SETTLED-DATE-IS-FILLED-FOR-INVOICES-PAID-IN-THE-APP.spec.ts`
- Notes: Manual: extra (Invoice Settled Date). Known defect: Only 5 of 1076 PAID invoices have a settled date; the three invoices paid in the app on 2026-10-23 (card via the PDF button, pay link, bulk files) show "-" in Invoice Settled Date although the service holds a payment date.

### TC-S13-PDFPAY-01-OPEN-THE-INVOICE-PDF-CLICK-HERE-TO-PAY-AND-PAY-WITH-THE-TEST-CARD — Opening the invoice of a Pending invoice within its threshold shows the PDF with "Click here to PAY"; its link opens the Geidea card page and the test card payment makes the invoice PAID
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-PDFPAY-01-OPEN-THE-INVOICE-PDF-CLICK-HERE-TO-PAY-AND-PAY-WITH-THE-TEST-CARD.spec.ts`
- Notes: Manual: TC_PAY_030, TC_PAY_048..051 (owner scenario: open invoice PDF, Click here to PAY, Geidea, pay).

### TC-S13-PDFPAY-02-PDF-OF-A-PAID-INVOICE-HAS-NO-PAY-BUTTON — The invoice PDF of a PAID invoice shows the invoice details without "Click here to PAY" and without a pay link
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-PDFPAY-02-PDF-OF-A-PAID-INVOICE-HAS-NO-PAY-BUTTON.spec.ts`
- Notes: Manual: extra (PDF of a paid invoice).

### TC-S13-PDFPAY-03-PDF-OF-A-REJECTED-INVOICE-HAS-NO-PAY-BUTTON — The invoice PDF of a REJECTED invoice shows the invoice and carries no pay button or link
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-PDFPAY-03-PDF-OF-A-REJECTED-INVOICE-HAS-NO-PAY-BUTTON.spec.ts`
- Notes: Manual: extra (PDF of a rejected invoice).

### TC-S13-PDFPAY-04-PDF-MATCHES-THE-INVOICE-DATA — The invoice PDF shows the invoice number, supplier, buyer, item, amounts and the pay-by date of the invoice the row belongs to
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S13-PDFPAY-04-PDF-MATCHES-THE-INVOICE-DATA.spec.ts`
- Notes: Manual: TC_PAY_030 (PDF content equals the service data).

### TC-S14-MAKEPAY-01-MAKE-PAYMENT-ASKS-FOR-CONFIRMATION-THAT-THE-SAVED-CARD-WILL-BE-CHARGED — Make Payment asks for confirmation that the saved card will be charged and Cancel and the close icon pay nothing
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-01-MAKE-PAYMENT-ASKS-FOR-CONFIRMATION-THAT-THE-SAVED-CARD-WILL-BE-CHARGED.spec.ts`
- Notes: Manual: extra.

### TC-S14-MAKEPAY-02-AFTER-PROCEED-THE-SELECT-AMOUNT-TO-PAY-DIALOG-SHOWS-THE-INVOICE-NUMBER — After Proceed the Select Amount to Pay dialog shows the invoice number and the total, discounted and due amounts of that invoice with Pay full amount (the default) and Partial Amount
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-02-AFTER-PROCEED-THE-SELECT-AMOUNT-TO-PAY-DIALOG-SHOWS-THE-INVOICE-NUMBER.spec.ts`
- Notes: Manual: extra.

### TC-S14-MAKEPAY-03-CHOOSING-PAY-FULL-AMOUNT-ENABLES-MAKE-PAYMENT-AND-ASKS-FOR-NO-AMOUNT-O — Choosing Pay full amount enables Make Payment and asks for no amount or reason; choosing Partial Amount shows the amount and reason fields
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-03-CHOOSING-PAY-FULL-AMOUNT-ENABLES-MAKE-PAYMENT-AND-ASKS-FOR-NO-AMOUNT-O.spec.ts`
- Notes: Manual: extra.

### TC-S14-MAKEPAY-04-MAKE-PAYMENT-PROCEED-PAYS-THE-INVOICE-WITH-THE-SAVED-CARD — Make Payment from the three-dot menu of a Pending invoice within its threshold, Proceed, Pay full amount: the saved card is charged (payableAmount 10, 3-D Secure skipped) and the invoice becomes PAID
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-04-MAKE-PAYMENT-PROCEED-PAYS-THE-INVOICE-WITH-THE-SAVED-CARD.spec.ts`
- Notes: Manual: extra (Action column > Make Payment, full payment).

### TC-S14-MAKEPAY-05-MAKE-PAYMENT-PROCEED-PARTIAL-AMOUNT-5-WITH-A-REASON-PAYS-5-OF-THE-10-A — Make Payment > Proceed > Partial Amount 5 with a reason pays 5 of the 10 AED invoice: it becomes PARTIALLY PAID with 5 paid, 5 due, and the Partially Settled tile goes up by one
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-05-MAKE-PAYMENT-PROCEED-PARTIAL-AMOUNT-5-WITH-A-REASON-PAYS-5-OF-THE-10-A.spec.ts`
- Notes: Manual: extra.

### TC-S14-MAKEPAY-06-MAKE-PAYMENT-PAY-FULL-AMOUNT-ON-A-PARTIALLY-PAID-INVOICE-PAYS-THE-REMA — Make Payment > Pay full amount on a Partially Paid invoice pays the remaining 5: it becomes PAID, the Partially Settled tile goes down by one and Invoices Settled up by one
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-06-MAKE-PAYMENT-PAY-FULL-AMOUNT-ON-A-PARTIALLY-PAID-INVOICE-PAYS-THE-REMA.spec.ts`
- Notes: Manual: extra.

### TC-S14-MAKEPAY-07-MAKE-PAYMENT-ON-AN-INVOICE-PAST-ITS-THRESHOLD-IS-REFUSED-AND-THE-INVOI — Make Payment on a Pending invoice past its threshold is refused with "You have crossed the threshold dates" and nothing is charged
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-07-MAKE-PAYMENT-ON-AN-INVOICE-PAST-ITS-THRESHOLD-IS-REFUSED-AND-THE-INVOI.spec.ts`
- Notes: Manual: owner rule: no payment after the threshold days (corrected 2026-10-31).

### TC-S14-MAKEPAY-08-WITHOUT-A-SAVED-CARD-MAKE-PAYMENT-OPENS-THE-CARD-PAGE-AND-A-DENIED-CARD-PAYS-NOTHING — Without a saved card Make Payment > Proceed > Pay full amount opens the card payment page of that invoice in a new tab; a card refused at 3-D Secure pays nothing and the invoice stays Pending
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-08-WITHOUT-A-SAVED-CARD-MAKE-PAYMENT-OPENS-THE-CARD-PAGE-AND-A-DENIED-CARD-PAYS-NOTHING.spec.ts`
- Notes: Manual: extra (Make Payment without a saved card, failure).

### TC-S14-MAKEPAY-09-WITHOUT-A-SAVED-CARD-PAY-WITH-THE-TEST-CARD-ON-THE-CARD-PAGE-MAKES-THE-INVOICE-PAID — Without a saved card Make Payment > Proceed opens the card page; the test card with 3-D Secure (Y) approves the payment and the invoice becomes PAID
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MAKEPAY-09-WITHOUT-A-SAVED-CARD-PAY-WITH-THE-TEST-CARD-ON-THE-CARD-PAGE-MAKES-THE-INVOICE-PAID.spec.ts`
- Notes: Manual: extra (Make Payment without a saved card, success).

### TC-S14-MENU-01-THE-THREE-DOT-MENU-OF-A-PENDING-INVOICE-WITHIN-ITS-THRESHOLD-OFFERS-MA — The three-dot menu of a Pending invoice within its threshold offers Make Payment, Download and Reject Invoice
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MENU-01-THE-THREE-DOT-MENU-OF-A-PENDING-INVOICE-WITHIN-ITS-THRESHOLD-OFFERS-MA.spec.ts`
- Notes: Manual: extra.

### TC-S14-MENU-02-THE-THREE-DOT-MENU-OF-A-PARTIALLY-PAID-INVOICE-OFFERS-MAKE-PAYMENT-AND — The three-dot menu of a Partially Paid invoice offers Make Payment and Download but not Reject Invoice
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MENU-02-THE-THREE-DOT-MENU-OF-A-PARTIALLY-PAID-INVOICE-OFFERS-MAKE-PAYMENT-AND.spec.ts`
- Notes: Manual: extra.

### TC-S14-MENU-03-THE-THREE-DOT-MENU-OF-A-PAID-REJECTED-DISPUTED-WITHDRAWN-PAID-OFFLINE- — The three-dot menu of a Paid, Rejected, Disputed, Withdrawn, Paid Offline or Credit Note invoice offers Download only
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MENU-03-THE-THREE-DOT-MENU-OF-A-PAID-REJECTED-DISPUTED-WITHDRAWN-PAID-OFFLINE-.spec.ts`
- Notes: Manual: extra.

### TC-S14-MENU-04-A-PENDING-INVOICE-PAST-ITS-THRESHOLD-OFFERS-THE-SAME-MENU-AS-ONE-WITHIN-IT — A Pending invoice past its threshold still offers Make Payment and Reject Invoice in its three-dot menu (the same two items as on Beyond Threshold; Download is only the button of the Action column)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MENU-04-A-PENDING-INVOICE-PAST-ITS-THRESHOLD-OFFERS-THE-SAME-MENU-AS-ONE-WITHIN-IT.spec.ts`
- Notes: Manual: owner rule: no payment after the threshold days.

### TC-S14-MENU-05-THE-THREE-DOT-MENU-CLOSES-WHEN-THE-DOTS-ARE-CLICKED-AGAIN — The three-dot menu closes when the dots are clicked again
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MENU-05-THE-THREE-DOT-MENU-CLOSES-WHEN-THE-DOTS-ARE-CLICKED-AGAIN.spec.ts`
- Notes: Manual: extra.

### TC-S14-MENU-06-THE-DOWNLOAD-BUTTON-OF-THE-ACTION-COLUMN-AND-THE-DOWNLOAD-ITEM-OF-THE- — The Download button of the Action column and the Download item of the menu ask for the same invoice file
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-MENU-06-THE-DOWNLOAD-BUTTON-OF-THE-ACTION-COLUMN-AND-THE-DOWNLOAD-ITEM-OF-THE-.spec.ts`
- Notes: Manual: TC_PAY_025.

### TC-S14-PARTIAL-01-PARTIAL-AMOUNTS-0-A-NEGATIVE-MORE-THAN-THE-DUE-AMOUNT-10-5-AND-0-01-AR — Partial amounts: 0, a negative, more than the due amount, 10.5 and 0.01 are refused (Make Payment stays disabled); 5 and the whole due amount are accepted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-PARTIAL-01-PARTIAL-AMOUNTS-0-A-NEGATIVE-MORE-THAN-THE-DUE-AMOUNT-10-5-AND-0-01-AR.spec.ts`
- Notes: Manual: extra.

### TC-S14-PARTIAL-02-PARTIAL-PAYMENT-NEEDS-A-REASON-OF-AT-LEAST-15-CHARACTERS-EMPTY-SHOWS-R — Partial payment needs a reason of at least 15 characters: empty shows "Reason is required." and a short one "Reason must be at least 15 characters long."
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-PARTIAL-02-PARTIAL-PAYMENT-NEEDS-A-REASON-OF-AT-LEAST-15-CHARACTERS-EMPTY-SHOWS-R.spec.ts`
- Notes: Manual: extra.

### TC-S14-PARTIAL-03-A-PARTIAL-AMOUNT-WITH-THREE-DECIMALS-5-555-IS-REFUSED-BECAUSE-AN-AMOUN — @known-defect A partial amount with three decimals (5.555) is refused because an amount has two decimals
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-PARTIAL-03-A-PARTIAL-AMOUNT-WITH-THREE-DECIMALS-5-555-IS-REFUSED-BECAUSE-AN-AMOUN.spec.ts`
- Notes: Manual: extra. Known defect: The Select Amount to Pay dialog accepts 5.555 AED (Make Payment becomes enabled); 10.5 is refused, so the check is not about decimals but about the amount.

### TC-S14-REJECT-01-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-THE-REASON-DIALOG-CAN-BE-CANCEL — Reject Invoice from the three-dot menu: the reason dialog can be cancelled without change, and rejecting with a reason makes the invoice REJECTED
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S14-REJECT-01-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-THE-REASON-DIALOG-CAN-BE-CANCEL.spec.ts`
- Notes: Manual: TC_PAY_020..024 (menu route).

### TC-S15-EXP-01-EXPORT-TO-EXCEL-DOWNLOADS-INVOICES-XLSX-WITH-THE-24-INVOICE-COLUMNS-AN — Export to Excel downloads Invoices.xlsx with the 24 invoice columns and one row for every invoice the service returned
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-01-EXPORT-TO-EXCEL-DOWNLOADS-INVOICES-XLSX-WITH-THE-24-INVOICE-COLUMNS-AN.spec.ts`
- Notes: Manual: TC_PAY_027.

### TC-S15-EXP-02-EXPORT-TO-EXCEL-FOLLOWS-THE-SEARCH-BOX-ONLY-THE-INVOICES-THE-GRID-LIST — Export to Excel follows the search box: only the invoices the grid lists are exported
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-02-EXPORT-TO-EXCEL-FOLLOWS-THE-SEARCH-BOX-ONLY-THE-INVOICES-THE-GRID-LIST.spec.ts`
- Notes: Manual: extra.

### TC-S15-EXP-03-EXPORT-TO-EXCEL-GIVES-THE-SAME-VALUES-AS-THE-SERVICE-FOR-AN-INVOICE-NU — Export to Excel gives the same values as the service for an invoice: number, supplier, amounts, currency, status and dates
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-03-EXPORT-TO-EXCEL-GIVES-THE-SAME-VALUES-AS-THE-SERVICE-FOR-AN-INVOICE-NU.spec.ts`
- Notes: Manual: extra.

### TC-S15-EXP-04-IN-THE-EXCEL-FILE-THE-AMOUNT-COLUMNS-OFFLINE-SETTLED-ONLINE-PAID-RECON — @known-defect In the Excel file the amount columns Offline Settled, Online Paid, Reconciled and Pending Reconciliation hold amounts, not the date 01-Jan-2000
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-04-IN-THE-EXCEL-FILE-THE-AMOUNT-COLUMNS-OFFLINE-SETTLED-ONLINE-PAID-RECON.spec.ts`
- Notes: Manual: extra. Known defect: All 1219 rows of Invoices.xlsx hold the date 01-Jan-2000 in the columns Offline Settled Amount, Online Paid Amount, Reconciled Amount and Pending Reconciliation Amount (run 2026-10-26).

### TC-S15-EXP-05-EXPORT-TO-EXCEL-WITH-A-TILE-CHOSEN-EXPORTS-THE-ROWS-OF-THAT-TILE-PARTI — Export to Excel with a tile chosen exports the rows of that tile (Partially Settled)
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-05-EXPORT-TO-EXCEL-WITH-A-TILE-CHOSEN-EXPORTS-THE-ROWS-OF-THAT-TILE-PARTI.spec.ts`
- Notes: Manual: extra.

### TC-S15-EXP-06-EXPORT-TO-PDF-DOWNLOADS-INVOICES-PDF-THAT-OPENS-AND-LISTS-THE-INVOICES — Export to PDF downloads Invoices.pdf that opens and lists the invoices
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-06-EXPORT-TO-PDF-DOWNLOADS-INVOICES-PDF-THAT-OPENS-AND-LISTS-THE-INVOICES.spec.ts`
- Notes: Manual: TC_PAY_028.

### TC-S15-EXP-07-THE-CURRENCY-BUTTON-SHOWS-THE-ENTITY-CURRENCY-AED-AND-THE-PAGE-LISTS-O — The currency button shows the entity currency AED and the page lists only AED invoices
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S15-EXP-07-THE-CURRENCY-BUTTON-SHOWS-THE-ENTITY-CURRENCY-AED-AND-THE-PAGE-LISTS-O.spec.ts`
- Notes: Manual: extra.

### TC-S16-INFO-01-THE-INFO-ICON-OF-AN-INVOICE-WITH-A-COMMENT-SHOWS-THAT-COMMENT — The info icon of an invoice with a comment shows that comment
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-INFO-01-THE-INFO-ICON-OF-AN-INVOICE-WITH-A-COMMENT-SHOWS-THAT-COMMENT.spec.ts`
- Notes: Manual: extra (info icon).

### TC-S16-LINK-01-THE-PAY-LINK-OF-A-PENDING-INVOICE-CAN-BE-OPENED-TWICE-TWO-VISITORS-AND — The pay link of a Pending invoice can be opened twice (two visitors) and both see the card page for the full amount; nothing is paid
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-LINK-01-THE-PAY-LINK-OF-A-PENDING-INVOICE-CAN-BE-OPENED-TWICE-TWO-VISITORS-AND.spec.ts`
- Notes: Manual: extra (pay link opened twice).

### TC-S16-LINK-02-THE-PAY-LINK-OF-A-PARTIALLY-PAID-INVOICE-THAT-IS-PAST-ITS-THRESHOLD-IS — The pay link of a Partially Paid invoice that is past its threshold is refused with Payment Link Error
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-LINK-02-THE-PAY-LINK-OF-A-PARTIALLY-PAID-INVOICE-THAT-IS-PAST-ITS-THRESHOLD-IS.spec.ts`
- Notes: Manual: extra (pay link after a partial payment, past threshold).

### TC-S16-PART-01-THREE-PARTIAL-PAYMENTS-THROUGH-MAKE-PAYMENT-3-3-THEN-THE-REST-MOVE-THE — Three partial payments through Make Payment (3, 3, then the rest) move the invoice PARTIALLY PAID with 3, PARTIALLY PAID with 6, then PAID with 10
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-PART-01-THREE-PARTIAL-PAYMENTS-THROUGH-MAKE-PAYMENT-3-3-THEN-THE-REST-MOVE-THE.spec.ts`
- Notes: Manual: extra (second and third partial payment).

### TC-S16-PART-02-A-BULK-PAYMENT-FILE-PAYS-THE-REMAINING-5-OF-AN-INVOICE-THAT-WAS-PARTLY — A bulk payment file pays the remaining 5 of an invoice that was partly paid through Make Payment
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-PART-02-A-BULK-PAYMENT-FILE-PAYS-THE-REMAINING-5-OF-AN-INVOICE-THAT-WAS-PARTLY.spec.ts`
- Notes: Manual: extra (bulk file after a partial payment).

### TC-S16-PART-03-TWO-MAKE-PAYMENT-ATTEMPTS-AT-THE-SAME-TIME-ON-ONE-INVOICE-CHARGE-IT-ON — Two Make Payment attempts at the same time on one invoice charge it once only
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-PART-03-TWO-MAKE-PAYMENT-ATTEMPTS-AT-THE-SAME-TIME-ON-ONE-INVOICE-CHARGE-IT-ON.spec.ts`
- Notes: Manual: extra (double payment).

### TC-S16-REJ-01-SELECTING-TWO-PENDING-INVOICES-AND-PRESSING-INVOICE-REJECT-REJECTS-BOT — Selecting two Pending invoices and pressing INVOICE REJECT rejects both with the chosen reason
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-REJ-01-SELECTING-TWO-PENDING-INVOICES-AND-PRESSING-INVOICE-REJECT-REJECTS-BOT.spec.ts`
- Notes: Manual: TC_PAY_020..024 (several rows).

### TC-S16-REJ-02-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-WITH-THE-REASON-OTHERS-NEEDS-A- — Reject Invoice from the three-dot menu with the reason Others needs a remark and then rejects the invoice
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-REJ-02-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-WITH-THE-REASON-OTHERS-NEEDS-A-.spec.ts`
- Notes: Manual: TC_PAY_022 (menu route).

### TC-S16-UI-01-ON-A-PHONE-SIZE-SCREEN-390-WIDE-THE-THREE-DOT-BUTTON-OF-THE-ACTION-COL — @known-defect On a phone-size screen (390 wide) the three-dot button of the Action column can be reached and clicked after scrolling the grid to the right
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-UI-01-ON-A-PHONE-SIZE-SCREEN-390-WIDE-THE-THREE-DOT-BUTTON-OF-THE-ACTION-COL.spec.ts`
- Notes: Manual: extra (responsive). Known defect: At 390 px wide, after scrolling the grid to the right, another table cell (TD.text-center) covers the three-dot button of the Action column: a click on it times out, so Make Payment, Download and Reject cannot be used on a phone.

### TC-S16-UI-02-KEYBOARD-ONLY-THE-THREE-DOT-BUTTON-CAN-BE-REACHED-WITH-TAB-AND-OPENED- — Keyboard only: the three-dot button can be reached with Tab and opened with Enter, and the Make Payment confirmation can be answered with the keyboard
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S16-UI-02-KEYBOARD-ONLY-THE-THREE-DOT-BUTTON-CAN-BE-REACHED-WITH-TAB-AND-OPENED-.spec.ts`
- Notes: Manual: extra (keyboard).

### TC-S17-CARD-01-WITHOUT-A-SAVED-CARD-THE-DASHBOARD-SHOWS-THE-PENNY-TRANSACTION-BANNER — Without a saved card the Dashboard shows the bulk payment penny transaction banner and VIEW CARD DETAILS leads to Payment Methods
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-CARD-01-WITHOUT-A-SAVED-CARD-THE-DASHBOARD-SHOWS-THE-PENNY-TRANSACTION-BANNER.spec.ts`
- Notes: Manual: extra (no saved card).

### TC-S17-FILE-01-A-CSV-WHOSE-HEADER-HAS-THE-WRONG-COLUMNS-IS-REFUSED-WITH-CSV-HEADER-CO — A CSV whose header has the wrong columns is refused with "CSV header count mismatch: expected 11 columns but found 3"
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-FILE-01-A-CSV-WHOSE-HEADER-HAS-THE-WRONG-COLUMNS-IS-REFUSED-WITH-CSV-HEADER-CO.spec.ts`
- Notes: Manual: extra (bulk file edge cases).

### TC-S17-FILE-02-A-CSV-WITH-THE-HEADER-ONLY-IS-REFUSED-THE-FILE-HAS-THE-COLUMN-HEADERS- — A CSV with the header only is refused: "The file has the column headers but no payment rows"
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-FILE-02-A-CSV-WITH-THE-HEADER-ONLY-IS-REFUSED-THE-FILE-HAS-THE-COLUMN-HEADERS-.spec.ts`
- Notes: Manual: extra (bulk file edge cases).

### TC-S17-FILE-03-AN-EMPTY-CSV-IS-REFUSED-AT-THE-SCAN-NO-FILE-WAS-RECEIVED-OR-THE-FILE-I — An empty CSV is refused at the scan: "No file was received, or the file is empty"
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-FILE-03-AN-EMPTY-CSV-IS-REFUSED-AT-THE-SCAN-NO-FILE-WAS-RECEIVED-OR-THE-FILE-I.spec.ts`
- Notes: Manual: extra (bulk file edge cases).

### TC-S17-FILE-04-A-TEXT-FILE-AND-A-PDF-ARE-REFUSED-ON-THE-PAGE-INVALID-FILE-TYPE-ONLY-C — A text file and a PDF are refused on the page: "Invalid file type. Only CSV files are allowed."
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-FILE-04-A-TEXT-FILE-AND-A-PDF-ARE-REFUSED-ON-THE-PAGE-INVALID-FILE-TYPE-ONLY-C.spec.ts`
- Notes: Manual: extra (bulk file edge cases).

### TC-S17-FILE-05-A-FILE-LARGER-THAN-10-MB-IS-REFUSED — A file larger than 10 MB is refused
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-FILE-05-A-FILE-LARGER-THAN-10-MB-IS-REFUSED.spec.ts`
- Notes: Manual: extra (bulk file edge cases).

### TC-S17-FILE-06-A-FILE-OF-200-INVENTED-INVOICE-ROWS-IS-PROCESSED-AND-ALL-200-ARE-LISTE — A file of 200 invented invoice rows is processed and all 200 are listed as rejected up front
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S17-FILE-06-A-FILE-OF-200-INVENTED-INVOICE-ROWS-IS-PROCESSED-AND-ALL-200-ARE-LISTE.spec.ts`
- Notes: Manual: extra (bulk file edge cases).

### TC-S17-NE-DISC-01-MAKE-PAYMENT-ON-A-DISCOUNTED-INVOICE-SHOWS-THE-DISCOUNTED-AMOUNT — Make Payment on an invoice with a discount shows the discounted amount and the due amount after the discount
- Priority: Medium
- Type: Edge
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S17-NE-DISC-01-MAKE-PAYMENT-ON-A-DISCOUNTED-INVOICE-SHOWS-THE-DISCOUNTED-AMOUNT.spec.ts`
- Notes: Manual: extra (gap review 2026-10-28). NOT EXECUTED: the only Pending invoice with a discount (Invoicee_0009, 1,020 with 1,000 credited, 20 due, shown as PENDING + PARTIAL CREDIT) is 81 days past its threshold, so Make Payment is refused with "You have crossed the threshold dates" before the amount dialog. No within-threshold discounted invoice exists and none can be created from the supplier invoice form used here.

### TC-S17-NE-PSP-01-A-DECLINED-CARD-AND-A-PAYMENT-SERVICE-OUTAGE-ARE-REPORTED-AND-NOTHING-IS-PAID — A saved card that the bank declines, and the payment service being down, show an error and leave the invoice Pending
- Priority: Medium
- Type: Edge
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S17-NE-PSP-01-A-DECLINED-CARD-AND-A-PAYMENT-SERVICE-OUTAGE-ARE-REPORTED-AND-NOTHING-IS-PAID.spec.ts`
- Notes: Manual: extra (gap review 2026-10-28). NOT EXECUTED: the Geidea test card is always approved and an outage or a declining saved card cannot be produced on UAT (the 3-D Secure N case on the card page is covered by BP-S14-MAKEPAY-08).

### TC-S18-FX-01-MAKE-PAYMENT-MOVES-THE-AMOUNT-TILES-AND-THE-DASHBOARD-BY-THE-AMOUNT-PAID — After Make Payment of 10 AED the Amount Received total goes up by 10, the Pending Amount total down by 10, the tiles show the new totals, the Dashboard stats agree and the tracker lists the payment
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-01-MAKE-PAYMENT-MOVES-THE-AMOUNT-TILES-AND-THE-DASHBOARD-BY-THE-AMOUNT-PAID.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S18-FX-02-MPA-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-IN-FULL — The Invoice Tracker of an invoice paid with Make Payment in full (10) lists the payment with date and amount
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-02-MPA-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-IN-FULL.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S18-FX-02-MPC-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-IN-TWO-PARTS — The Invoice Tracker of an invoice paid with Make Payment in two parts (5 + 5) lists both payments with date and amount
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-02-MPC-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-IN-TWO-PARTS.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S18-FX-03-EXCEL-EXPORT-OF-INVOICES-PAID-WITH-MAKE-PAYMENT-SHOWS-PAID-PENDING-STATUS-AND-PAYMENT-DATE — The Excel export of the invoices paid with Make Payment shows Paid Amount 10, Pending Amount 0, Status PAID and the payment date
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-03-EXCEL-EXPORT-OF-INVOICES-PAID-WITH-MAKE-PAYMENT-SHOWS-PAID-PENDING-STATUS-AND-PAYMENT-DATE.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S18-FX-04-DASHBOARD-FIGURES-AGREE-WITH-THE-PAYABLES-PAGE-FOR-PAYMENTS-MADE-WITH-MAKE-PAYMENT — The Dashboard stats for 26-Oct-2026 (Amount Settled, settled count) equal what the Payables list holds as paid on that day
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-04-DASHBOARD-FIGURES-AGREE-WITH-THE-PAYABLES-PAGE-FOR-PAYMENTS-MADE-WITH-MAKE-PAYMENT.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S18-FX-05-THE-SUPPLIER-SEES-THE-INVOICES-THE-BUYER-PAID-WITH-MAKE-PAYMENT-AS-PAID — On the Supplier Invoice page the invoices the Buyer paid show PAID with Settled Amount 10 and no balance, and the rejected one shows REJECTED
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-05-THE-SUPPLIER-SEES-THE-INVOICES-THE-BUYER-PAID-WITH-MAKE-PAYMENT-AS-PAID.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S18-FX-06-A-PAYMENT-MADE-WITH-MAKE-PAYMENT-LEAVES-A-NOTIFICATION-FOR-THE-BUYER — After the Buyer paid an invoice with Make Payment a notification about that payment is in the Buyer notification list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S18-FX-06-A-PAYMENT-MADE-WITH-MAKE-PAYMENT-LEAVES-A-NOTIFICATION-FOR-THE-BUYER.spec.ts`
- Notes: Manual: extra (what a payment changes: tiles, tracker, export, dashboard, supplier, notification).

### TC-S19-BEY-01-THE-SIDE-MENU-ENTRY-BEYOND-THRESHOLD-OPENS-THE-PAGE-PAY-INVOICES-BEYOND- — The side menu entry Beyond Threshold opens the page "Pay invoices - Beyond Threshold" and asks the service for the archived list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-01-THE-SIDE-MENU-ENTRY-BEYOND-THRESHOLD-OPENS-THE-PAGE-PAY-INVOICES-BEYOND-.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-02-THE-BEYOND-THRESHOLD-GRID-HAS-THE-14-COLUMNS-OF-THE-PAGE-WITH-BALANCE-AM — The Beyond Threshold grid has the 14 columns of the page, with Balance Amount Due and Days Beyond Threshold but no Settled Amount or Invoice Settled Date
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-02-THE-BEYOND-THRESHOLD-GRID-HAS-THE-14-COLUMNS-OF-THE-PAGE-WITH-BALANCE-AM.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-03-EVERY-INVOICE-LISTED-UNDER-BEYOND-THRESHOLD-IS-UNPAID-AND-PAST-ITS-THRES — Every invoice listed under Beyond Threshold is unpaid and past its threshold date: none is PAID, WITHDRAWN, REJECTED, OFFLINE or DISCOUNT
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-03-EVERY-INVOICE-LISTED-UNDER-BEYOND-THRESHOLD-IS-UNPAID-AND-PAST-ITS-THRES.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-04-BEYOND-THRESHOLD-LISTS-EXACTLY-THE-UNPAID-INVOICES-OF-THE-PAY-INVOICES-P — Beyond Threshold lists exactly the unpaid invoices of the Pay invoices page whose threshold date has passed
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-04-BEYOND-THRESHOLD-LISTS-EXACTLY-THE-UNPAID-INVOICES-OF-THE-PAY-INVOICES-P.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-05-THE-TOTAL-OF-THE-BEYOND-THRESHOLD-LIST-SHOWING-1-TO-10-OF-N-EQUALS-THE-N — The total of the Beyond Threshold list ("Showing 1 to 10 of N") equals the number of invoices the service returns and its summary total
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-05-THE-TOTAL-OF-THE-BEYOND-THRESHOLD-LIST-SHOWING-1-TO-10-OF-N-EQUALS-THE-N.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-06-ON-BEYOND-THRESHOLD-THE-OUTSTANDING-OVERDUE-AND-PARTIALLY-SETTLED-TILES- — On Beyond Threshold the Outstanding, Overdue and Partially Settled tiles show the number of rows they filter to
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-06-ON-BEYOND-THRESHOLD-THE-OUTSTANDING-OVERDUE-AND-PARTIALLY-SETTLED-TILES-.spec.ts`
- Notes: Manual: extra (Beyond Threshold view). Known defect: On Beyond Threshold the tiles Partially Settled (3), Outstanding Invoices (79) and Overdue Invoices (79) filter to 2, 74 and 76 rows (run 2026-10-30).

### TC-S19-BEY-07-THE-INVOICES-SETTLED-TILE-OF-BEYOND-THRESHOLD-FILTERS-TO-AN-EMPTY-LIST-T — The Invoices Settled tile of Beyond Threshold filters to an empty list that says "No Invoices Found"
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-07-THE-INVOICES-SETTLED-TILE-OF-BEYOND-THRESHOLD-FILTERS-TO-AN-EMPTY-LIST-T.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-08-SEARCHING-ON-BEYOND-THRESHOLD-BY-AN-INVOICE-NUMBER-LISTS-THAT-INVOICE-ON — Searching on Beyond Threshold by an invoice number lists that invoice only, and a text that matches nothing shows "No data available"
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-08-SEARCHING-ON-BEYOND-THRESHOLD-BY-AN-INVOICE-NUMBER-LISTS-THAT-INVOICE-ON.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-09-BEYOND-THRESHOLD-CHOOSING-20-ROWS-PER-PAGE-SHOWS-SHOWING-1-TO-20-AND-REA — Beyond Threshold: choosing 20 rows per page shows "Showing 1 to 20" and really draws 20 rows
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-09-BEYOND-THRESHOLD-CHOOSING-20-ROWS-PER-PAGE-SHOWS-SHOWING-1-TO-20-AND-REA.spec.ts`
- Notes: Manual: extra (Beyond Threshold view). Known defect: Same fault as the Pay invoices page (KI for page size): the label says 1 to 20 but the grid keeps drawing 10 rows (run 2026-10-30).

### TC-S19-BEY-09B-BEYOND-THRESHOLD-NEXT-MOVES-TO-ROWS-11-TO-20-WITH-OTHER-INVOICES-PREVIOU — Beyond Threshold: Next moves to rows 11 to 20 with other invoices, Previous comes back, and the last page ends at the total
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-09B-BEYOND-THRESHOLD-NEXT-MOVES-TO-ROWS-11-TO-20-WITH-OTHER-INVOICES-PREVIOU.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-10-THE-THREE-DOT-MENU-ON-BEYOND-THRESHOLD-PENDING-OFFERS-MAKE-PAYMENT-AND-R — The three-dot menu on Beyond Threshold: Pending offers Make Payment and Reject Invoice, Partially Paid offers Make Payment, a disputed invoice has no menu
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-10-THE-THREE-DOT-MENU-ON-BEYOND-THRESHOLD-PENDING-OFFERS-MAKE-PAYMENT-AND-R.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-11-MAKE-PAYMENT-ON-A-PENDING-OR-PARTIALLY-PAID-INVOICE-OF-BEYOND-THRESHOLD- — Make Payment on a Pending or Partially Paid invoice of Beyond Threshold is refused with "You have crossed the threshold dates" and nothing is charged
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-11-MAKE-PAYMENT-ON-A-PENDING-OR-PARTIALLY-PAID-INVOICE-OF-BEYOND-THRESHOLD-.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-12-REJECT-INVOICE-ON-BEYOND-THRESHOLD-OPENS-THE-REASON-DIALOG-CANCEL-REJECT — Reject Invoice on Beyond Threshold opens the reason dialog; Cancel rejects nothing
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-12-REJECT-INVOICE-ON-BEYOND-THRESHOLD-OPENS-THE-REASON-DIALOG-CANCEL-REJECT.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-13-EXPORT-TO-EXCEL-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-XLSX-WITH-ONE-ROW — Export to Excel on Beyond Threshold downloads Invoices.xlsx with one row for each invoice of the list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-13-EXPORT-TO-EXCEL-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-XLSX-WITH-ONE-ROW.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-13B-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-BEYOND-THRESHOLD-ARE-THE-INVO — The invoice numbers in the Excel export of Beyond Threshold are the invoice numbers of the grid
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-13B-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-BEYOND-THRESHOLD-ARE-THE-INVO.spec.ts`
- Notes: Manual: extra (Beyond Threshold view). Known defect: Nine invoice numbers come out of the Excel export as dates: INV-231503 as 01-Jan-231503, DInvo-313 as 01-Jan-313, PavInv-1 as 01-Jan-2001 and six more (run 2026-10-30).

### TC-S19-BEY-14-EXPORT-TO-PDF-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-PDF — Export to PDF on Beyond Threshold downloads Invoices.pdf
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-14-EXPORT-TO-PDF-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-PDF.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-15-ON-BEYOND-THRESHOLD-THE-HEADER-CHECKBOX-TICKS-EVERY-ROW-OF-THE-PAGE-AND- — On Beyond Threshold the header checkbox ticks every row of the page and the Reject action appears for them; unticking clears it
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-15-ON-BEYOND-THRESHOLD-THE-HEADER-CHECKBOX-TICKS-EVERY-ROW-OF-THE-PAGE-AND-.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-16-OPENING-THE-BEYOND-THRESHOLD-ADDRESS-WITHOUT-BEING-SIGNED-IN-GOES-TO-THE — Opening the Beyond Threshold address without being signed in goes to the sign-in page and shows no invoice
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-16-OPENING-THE-BEYOND-THRESHOLD-ADDRESS-WITHOUT-BEING-SIGNED-IN-GOES-TO-THE.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-17-RELOADING-THE-BEYOND-THRESHOLD-PAGE-KEEPS-THE-BEYOND-THRESHOLD-LIST-NOT- — Reloading the Beyond Threshold page keeps the Beyond Threshold list (not the Pay invoices list) with the same total
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-17-RELOADING-THE-BEYOND-THRESHOLD-PAGE-KEEPS-THE-BEYOND-THRESHOLD-LIST-NOT-.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-18-AN-INVOICE-THAT-WAS-PAST-ITS-THRESHOLD-AND-HAS-BEEN-PAID-MPB-IS-NOT-LIST — An invoice paid with Make Payment (MPB, invoice dated 40 days back) is not listed under Beyond Threshold and is on the Pay invoices page as PAID
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-18-AN-INVOICE-THAT-WAS-PAST-ITS-THRESHOLD-AND-HAS-BEEN-PAID-MPB-IS-NOT-LIST.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S19-BEY-19-CLICKING-THE-INVOICE-AMOUNT-HEADING-ON-BEYOND-THRESHOLD-SORTS-THE-WHOLE- — Clicking the Invoice Amount heading on Beyond Threshold sorts the whole list by amount, ascending first
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S19-BEY-19-CLICKING-THE-INVOICE-AMOUNT-HEADING-ON-BEYOND-THRESHOLD-SORTS-THE-WHOLE-.spec.ts`
- Notes: Manual: extra (Beyond Threshold view).

### TC-S2-DL-01-DOWNLOAD-EXPORTS-THE-TICKED-INVOICE — DOWNLOAD with one invoice ticked downloads invoices.zip that holds that invoice, and the request lists only that invoice number
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-DL-01-DOWNLOAD-EXPORTS-THE-TICKED-INVOICE.spec.ts`
- Notes: Manual: TC_PAY_027.

### TC-S2-DL-02-DOWNLOAD-OF-THREE-INVOICES-HOLDS-ALL-THREE — DOWNLOAD with three invoices ticked sends the three numbers and invoices.zip holds all three
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-DL-02-DOWNLOAD-OF-THREE-INVOICES-HOLDS-ALL-THREE.spec.ts`
- Notes: Manual: extra.

### TC-S2-DL-03-DOWNLOAD-WORKS-FOR-A-SETTLED-INVOICE-TOO — DOWNLOAD works for a PAID invoice as well (the file is only read)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-DL-03-DOWNLOAD-WORKS-FOR-A-SETTLED-INVOICE-TOO.spec.ts`
- Notes: Manual: extra.

### TC-S2-REJ-01-REASON-TYPE-LIST-HAS-THE-SIX-DOCUMENTED-REASONS — The "Select Reason Type *" list offers Rate dispute, Weight dispute, CASS shipment, Service not requested, Delivery not complete and Others
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-01-REASON-TYPE-LIST-HAS-THE-SIX-DOCUMENTED-REASONS.spec.ts`
- Notes: Manual: TC_PAY_029.

### TC-S2-REJ-02-CANCEL-ON-THE-REJECT-DIALOG-CHANGES-NOTHING — Cancel on the reject dialog closes it, sends nothing and leaves the invoice Pending and ticked
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-02-CANCEL-ON-THE-REJECT-DIALOG-CHANGES-NOTHING.spec.ts`
- Notes: Manual: TC_PAY_026.

### TC-S2-REJ-03-REJECT-STAYS-DISABLED-UNTIL-A-REASON-IS-CHOSEN — In the reject dialog the Reject button is disabled until a reason type is chosen and enabled once one is
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-03-REJECT-STAYS-DISABLED-UNTIL-A-REASON-IS-CHOSEN.spec.ts`
- Notes: Manual: TC_PAY_023.

### TC-S2-REJ-04-REJECT-ASKS-FOR-CONFIRMATION-WITH-PROCEED-AND-CANCEL — Choosing CASS shipment and pressing Reject asks "Are you sure you want to reject this selected invoices ?" with Proceed and Cancel and sends nothing yet
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-04-REJECT-ASKS-FOR-CONFIRMATION-WITH-PROCEED-AND-CANCEL.spec.ts`
- Notes: Manual: TC_PAY_024.

### TC-S2-REJ-05-CANCEL-ON-THE-CONFIRMATION-SENDS-NOTHING — Cancel on the "Are you sure" confirmation sends nothing and the invoice stays Pending
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-05-CANCEL-ON-THE-CONFIRMATION-SENDS-NOTHING.spec.ts`
- Notes: Manual: TC_PAY_026.

### TC-S2-REJ-06-PROCEED-SENDS-ONE-REJECTION-WITH-THE-INVOICE-AND-REASON — Proceed sends one PUT statusUpdate with the ticked invoice, the status REJECTION, the chosen reason and the Buyer (the request is answered locally: no invoice is rejected)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-06-PROCEED-SENDS-ONE-REJECTION-WITH-THE-INVOICE-AND-REASON.spec.ts`
- Notes: Manual: TC_PAY_025.

### TC-S2-REJ-07-SEVERAL-INVOICES-ARE-SENT-TOGETHER — Rejecting three ticked invoices sends one request that lists all three (answered locally)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-07-SEVERAL-INVOICES-ARE-SENT-TOGETHER.spec.ts`
- Notes: Manual: TC_PAY_022.

### TC-S2-REJ-08-REJECT-IS-NOT-OFFERED-FOR-A-SETTLED-INVOICE — Ticking a PAID invoice does not offer INVOICE REJECT (only Pending invoices can be rejected) @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-08-REJECT-IS-NOT-OFFERED-FOR-A-SETTLED-INVOICE.spec.ts`
- Notes: Manual: TC_PAY_028. Known defect: A PAID invoice can be ticked and INVOICE REJECT is offered for it (live 2026-10-22). Nothing was sent.

### TC-S2-REJ-09-REASON-OTHERS-NEEDS-A-WRITTEN-REMARK-BEFORE-REJECT — Choosing the reason Others asks for a written remark and Reject stays disabled until one is typed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-09-REASON-OTHERS-NEEDS-A-WRITTEN-REMARK-BEFORE-REJECT.spec.ts`
- Notes: Manual: extra.

### TC-S2-REJ-10-HEADER-CHECKBOX-DOES-NOT-OFFER-REJECT-FOR-SETTLED-OR-REJECTED-ROWS — Ticking the header checkbox on the default view (REJECTED, DISPUTED and PAID rows) does not offer INVOICE REJECT @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-10-HEADER-CHECKBOX-DOES-NOT-OFFER-REJECT-FOR-SETTLED-OR-REJECTED-ROWS.spec.ts`
- Notes: Manual: extra. Known defect: With the header checkbox ticked on the default view (REJECTED, REJECTION DISPUTED BY SUPPLIER and PAID rows) INVOICE REJECT is still offered. Nothing was sent (live 2026-10-23).

### TC-S2-REJ-11-HEADER-CHECKBOX-ON-PENDING-SENDS-THE-WHOLE-PAGE — Header checkbox on the Outstanding view then Reject sends the ten invoices of the page in one request (answered locally)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-11-HEADER-CHECKBOX-ON-PENDING-SENDS-THE-WHOLE-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-S2-REJ-12-OTHERS-REMARK-IS-SENT-AS-THE-REASON — With the reason Others the written remark is sent as the reason (reasonType Others, reason = the remark; answered locally)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-12-OTHERS-REMARK-IS-SENT-AS-THE-REASON.spec.ts`
- Notes: Manual: extra.

### TC-S2-REJ-13-REOPENED-REJECT-DIALOG-STARTS-EMPTY — After choosing a reason and pressing Cancel, opening the reject dialog again starts with no reason chosen and Reject disabled
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-REJ-13-REOPENED-REJECT-DIALOG-STARTS-EMPTY.spec.ts`
- Notes: Manual: extra.

### TC-S2-SEL-01-SELECTING-A-PENDING-INVOICE-SHOWS-REJECT-AND-DOWNLOAD — Ticking one Pending invoice shows INVOICE REJECT and DOWNLOAD, and unticking it hides them
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-SEL-01-SELECTING-A-PENDING-INVOICE-SHOWS-REJECT-AND-DOWNLOAD.spec.ts`
- Notes: Manual: TC_PAY_021.

### TC-S2-SEL-02-SELECTING-SEVERAL-PENDING-INVOICES-ENABLES-BULK-REJECT — Ticking three Pending invoices keeps all three ticked and the reject dialog says "Bulk action for selected invoices"
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-SEL-02-SELECTING-SEVERAL-PENDING-INVOICES-ENABLES-BULK-REJECT.spec.ts`
- Notes: Manual: TC_PAY_022.

### TC-S2-SEL-03-SELECTION-IS-CLEARED-WHEN-THE-PAGE-CHANGES — A ticked invoice is un-ticked when the Buyer moves to another page and INVOICE REJECT / DOWNLOAD disappear with it
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S2-SEL-03-SELECTION-IS-CLEARED-WHEN-THE-PAGE-CHANGES.spec.ts`
- Notes: Manual: extra.

### TC-S20-STAT-01-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-DISPUTED-INVOICE-AGREE- — The grid row, Quick View and Invoice Tracker of a disputed invoice agree with the service (status DISPUTED)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-01-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-DISPUTED-INVOICE-AGREE-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-02-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-WHOSE-REJECTIO — The grid row, Quick View and Invoice Tracker of an invoice whose rejection waits for the supplier agree with the service (status REJECTION)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-02-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-WHOSE-REJECTIO.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-03-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-REJECTED-INVOICE-AGREE- — The grid row, Quick View and Invoice Tracker of a rejected invoice agree with the service (status REJECTED)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-03-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-REJECTED-INVOICE-AGREE-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-04-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-WITHDRAWN-INVOICE-AGREE — The grid row, Quick View and Invoice Tracker of a withdrawn invoice agree with the service (status WITHDRAWN)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-04-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-WITHDRAWN-INVOICE-AGREE.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-05-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-SETTLED-OFFLIN — The grid row, Quick View and Invoice Tracker of an invoice settled offline agree with the service (status OFFLINE_PAYMENT)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-05-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-SETTLED-OFFLIN.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-06-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-PARTLY-SETTLED-OFFLINE- — The grid row, Quick View and Invoice Tracker of a partly settled offline invoice agree with the service (status PARTIALLY_OFFLINE_PAID)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-06-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-PARTLY-SETTLED-OFFLINE-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30). Known defect: Quick View shows Payment Status PAID for invoice INVOICEE_023 while its grid row says PARTIALLY PAID OFFLINE (run 2026-10-31).

### TC-S20-STAT-07-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-DISCOUNTED-INVOICE-AGRE — The grid row, Quick View and Invoice Tracker of a discounted invoice agree with the service (status DISCOUNT)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-07-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-DISCOUNTED-INVOICE-AGRE.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-08-THE-EXCEL-EXPORT-HOLDS-THE-AMOUNTS-OF-EVERY-STATUS-AS-THE-SERVICE-HAS-TH — The Excel export holds the amounts of every status as the service has them: Invoice Amount, Paid Amount and Pending Amount of a disputed, rejected, withdrawn, offline and discounted invoice
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-08-THE-EXCEL-EXPORT-HOLDS-THE-AMOUNTS-OF-EVERY-STATUS-AS-THE-SERVICE-HAS-TH.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S20-STAT-09-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-THE-PAY-INVOICES-PAGE-ARE-THE — The invoice numbers in the Excel export of the Pay invoices page are the invoice numbers of the grid, all 1,200 and more of them
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S20-STAT-09-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-THE-PAY-INVOICES-PAGE-ARE-THE.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30). Known defect: About 975 of the 1,226 invoice numbers come out of the Excel export of the Pay invoices page as dates or changed text (INVOICE-01 and others); nine of them under Beyond Threshold (run 2026-10-31).

### TC-S21-NAV-01-RELOADING-THE-PAY-INVOICES-PAGE-AFTER-CHOOSING-THE-OUTSTANDING-TILE-AND- — Reloading the Pay invoices page after choosing the Outstanding tile and typing a search returns to the full list without an error
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S21-NAV-01-RELOADING-THE-PAY-INVOICES-PAGE-AFTER-CHOOSING-THE-OUTSTANDING-TILE-AND-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S21-NAV-02-BROWSER-BACK-FROM-THE-BULK-PAYMENT-PAGE-RETURNS-TO-THE-PAY-INVOICES-LIST — Browser Back from the bulk payment page returns to the Pay invoices list
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S21-NAV-02-BROWSER-BACK-FROM-THE-BULK-PAYMENT-PAGE-RETURNS-TO-THE-PAY-INVOICES-LIST.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S21-NAV-03-BROWSER-BACK-FROM-BEYOND-THRESHOLD-RETURNS-TO-THE-PAY-INVOICES-LIST-AND- — Browser Back from Beyond Threshold returns to the Pay invoices list, and the side menu entry Pay invoices leads back with the main list
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S21-NAV-03-BROWSER-BACK-FROM-BEYOND-THRESHOLD-RETURNS-TO-THE-PAY-INVOICES-LIST-AND-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S21-NAV-04-OPENING-AND-CLOSING-THE-QUICK-VIEW-AND-THE-INVOICE-TRACKER-KEEPS-THE-SEA — Opening and closing the Quick View and the Invoice Tracker keeps the search text, the tile and the page of the list
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S21-NAV-04-OPENING-AND-CLOSING-THE-QUICK-VIEW-AND-THE-INVOICE-TRACKER-KEEPS-THE-SEA.spec.ts`
- Notes: Manual: extra (gap review 2026-10-30).

### TC-S22-BATCH-01-RELOADING-THE-PAGE-WHILE-A-BATCH-IS-PROCESSING-DOES-NOT-STOP-OR-REPEAT-THE-PAYMENTS — Reloading the bulk page while a batch of ten invoices is being processed does not stop the batch or pay an invoice twice, and the page is usable again
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S22-BATCH-01-RELOADING-THE-PAGE-WHILE-A-BATCH-IS-PROCESSING-DOES-NOT-STOP-OR-REPEAT-THE-PAYMENTS.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31).

### TC-S22-BATCH-02-THE-SAME-FILE-UPLOADED-IN-TWO-TABS-AT-THE-SAME-TIME-PAYS-EACH-INVOICE-ONCE — The same payment file uploaded in two tabs at the same moment pays each invoice once only
- Priority: Medium
- Type: Edge
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S22-BATCH-02-THE-SAME-FILE-UPLOADED-IN-TWO-TABS-AT-THE-SAME-TIME-PAYS-EACH-INVOICE-ONCE.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31).

### TC-S23-COL-01-EVERY-GRID-CELL-OF-THE-FIRST-TEN-ROWS-OF-FIVE-VIEWS-ALL-SETTLED-PARTIALL — Every grid cell of the first ten rows of five views (all, Settled, Partially Settled, Outstanding, Overdue) equals the service: Raised on FCP, Threshold Date, original dates, amounts, Credit Note, Currency, Agreed Threshold, Paid Within Threshold and Days Beyond Threshold
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-COL-01-EVERY-GRID-CELL-OF-THE-FIRST-TEN-ROWS-OF-FIVE-VIEWS-ALL-SETTLED-PARTIALL.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout). Known defect: The grid cell Agreed Threshold in Days is empty for invoice 3232332 although the service holds 10 (run 2026-10-31); the other 41 checked rows match in every column.

### TC-S23-DBL-01-DOUBLE-CLICKING-MAKE-PAYMENT-IN-THE-AMOUNT-DIALOG-SENDS-ONE-PAYMENT-REQU — Double-clicking Make Payment in the amount dialog sends one payment request only (the service is answered locally, nothing is paid)
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-DBL-01-DOUBLE-CLICKING-MAKE-PAYMENT-IN-THE-AMOUNT-DIALOG-SENDS-ONE-PAYMENT-REQU.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-FAULT-01-WHEN-THE-INVOICE-LIST-SERVICE-FAILS-500-AFTER-THE-PAGE-HAS-LOADED-CHOOSI — When the invoice list service fails (500) after the page has loaded, choosing a tile does not break the page: no raw error text, the menu still works, and the list comes back when the service does
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-FAULT-01-WHEN-THE-INVOICE-LIST-SERVICE-FAILS-500-AFTER-THE-PAGE-HAS-LOADED-CHOOSI.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-FAULT-02-WHEN-THE-SESSION-HAS-ENDED-WHILE-THE-PAGE-IS-OPEN-THE-NEXT-ACTION-TAKES- — When the session has ended while the page is open, the next action takes the user to the sign-in page or says the session ended; it does not leave a silent empty page
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-FAULT-02-WHEN-THE-SESSION-HAS-ENDED-WHILE-THE-PAGE-IS-OPEN-THE-NEXT-ACTION-TAKES-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-NAV-01-EVERY-ENTRY-OF-THE-SIDE-MENU-OPENS-ITS-PAGE-FROM-PAY-INVOICES-DASHBOARD- — Every entry of the side menu opens its page from Pay invoices: Dashboard, Pay Invoices in Bulk, Beyond Threshold, Suppliers, Reports, Admin, Help and Entity
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-NAV-01-EVERY-ENTRY-OF-THE-SIDE-MENU-OPENS-ITS-PAGE-FROM-PAY-INVOICES-DASHBOARD-.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-NAV-02-THE-TOGGLE-SIDEBAR-ICON-COLLAPSES-THE-SIDE-MENU-TO-ICONS-AND-A-SECOND-CL — The Toggle Sidebar icon collapses the side menu to icons and a second click opens it again, and the page stays usable in both states
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-NAV-02-THE-TOGGLE-SIDEBAR-ICON-COLLAPSES-THE-SIDE-MENU-TO-ICONS-AND-A-SECOND-CL.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-NAV-03-THE-SIDE-MENU-SHOWS-THE-SIGNED-IN-ENTITY-AND-USER-PAY-INVOICES-IS-HIGHLI — The side menu shows the signed-in entity and user, Pay invoices is highlighted on its own page and on Beyond Threshold, and the browser tab is called FlexCapPro
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-NAV-03-THE-SIDE-MENU-SHOWS-THE-SIGNED-IN-ENTITY-AND-USER-PAY-INVOICES-IS-HIGHLI.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-NAV-04-THE-LOGOUT-ICON-ENDS-THE-SESSION-THE-SIGN-IN-PAGE-OPENS-AND-THE-PAY-INVO — The logout icon ends the session: the sign-in page opens and the Pay invoices address no longer shows invoices
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-NAV-04-THE-LOGOUT-ICON-ENDS-THE-SESSION-THE-SIGN-IN-PAGE-OPENS-AND-THE-PAY-INVO.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-NAV-05-ON-THE-PAY-INVOICES-IN-BULK-PAGE-THE-SIDE-MENU-KEEPS-PAY-INVOICES-HIGHLI — On the Pay Invoices in Bulk page the side menu keeps Pay invoices highlighted
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-NAV-05-ON-THE-PAY-INVOICES-IN-BULK-PAGE-THE-SIDE-MENU-KEEPS-PAY-INVOICES-HIGHLI.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout). Known defect: On the Pay Invoices in Bulk page no side menu entry is highlighted (on Pay invoices and Beyond Threshold Pay invoices is) (run 2026-10-31).

### TC-S23-RESP-01-ON-A-TABLET-768-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEAR — On a tablet (768 px wide) the page does not scroll sideways, the tiles, search box and grid are reachable and the side menu is collapsed or has a menu button
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-RESP-01-ON-A-TABLET-768-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEAR.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-RESP-02-ON-A-PHONE-390-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEARC — On a phone (390 px wide) the page does not scroll sideways, the tiles, search box and grid are reachable and the side menu is collapsed or has a menu button
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-RESP-02-ON-A-PHONE-390-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEARC.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-RESP-03-ON-A-SMALL-LAPTOP-1024-X-600-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES — On a small laptop (1024 x 600) the page does not scroll sideways, the tiles, search box and grid are reachable and the side menu is collapsed or has a menu button
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-RESP-03-ON-A-SMALL-LAPTOP-1024-X-600-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S23-SEC-01-SCRIPT-SQL-STYLE-AND-WILDCARD-TEXT-IN-THE-SEARCH-BOX-IS-TREATED-AS-PLAIN — Script, SQL-style and wildcard text in the search box is treated as plain text: no script runs, no error is shown, and the list comes back when the box is cleared
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S23-SEC-01-SCRIPT-SQL-STYLE-AND-WILDCARD-TEXT-IN-THE-SEARCH-BOX-IS-TREATED-AS-PLAIN.spec.ts`
- Notes: Manual: extra (gap review 2026-10-31: page shell, columns, faults, layout).

### TC-S3-TAX-01-INVOICE-NUMBER-OPENS-THE-TAX-INVOICE-IN-A-NEW-TAB — Clicking an invoice number opens the Tax Invoice in a new tab and asks the service for exactly that invoice
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S3-TAX-01-INVOICE-NUMBER-OPENS-THE-TAX-INVOICE-IN-A-NEW-TAB.spec.ts`
- Notes: Manual: TC_PAY_030.

### TC-S3-TAX-02-PREVIEW-DATA-MATCHES-THE-GRID-ROW — The Tax Invoice data (supplier, customer, invoice date, due date, total) matches the grid row and the file is a PDF titled "Tax Invoice"
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S3-TAX-02-PREVIEW-DATA-MATCHES-THE-GRID-ROW.spec.ts`
- Notes: Manual: TC_PAY_030, TC_PAY_033, TC_PAY_034.

### TC-S3-TAX-03-TOTAL-SETTLED-AND-PAYING-AMOUNTS-ADD-UP — Total Amount minus Settled Amount equals the Pending (paying) amount, and all three equal the grid row (Invoice Amount, Settled Amount, Due Amount)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S3-TAX-03-TOTAL-SETTLED-AND-PAYING-AMOUNTS-ADD-UP.spec.ts`
- Notes: Manual: TC_PAY_031.

### TC-S3-TAX-04-PENDING-INVOICE-CARRIES-ITS-OWN-PAY-LINK-IN-THE-PDF — The PDF of a Pending invoice holds a link to the Pay by link page of that same invoice (the link is not opened)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S3-TAX-04-PENDING-INVOICE-CARRIES-ITS-OWN-PAY-LINK-IN-THE-PDF.spec.ts`
- Notes: Manual: TC_PAY_035.

### TC-S3-TAX-05-SETTLED-INVOICE-PDF-HAS-NO-PAY-LINK — The PDF of a PAID invoice has no pay link and shows nothing left to pay (amount 0)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S3-TAX-05-SETTLED-INVOICE-PDF-HAS-NO-PAY-LINK.spec.ts`
- Notes: Manual: TC_PAY_036.

### TC-S3-TAX-06-SETTLED-INVOICE-SERVICE-STOPS-GIVING-A-PAY-LINK — The service does not hand out a pay link for an invoice that is already PAID @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S3-TAX-06-SETTLED-INVOICE-SERVICE-STOPS-GIVING-A-PAY-LINK.spec.ts`
- Notes: Manual: TC_PAY_036. Known defect: by-invoice-number returns a pay-by-link address for the PAID invoice INNN1 even though nothing is left to pay (live 2026-10-22). The link was not opened.

### TC-S4-UPL-01-UPLOAD-ENTRY-IS-IN-THE-SIDE-MENU-OF-EVERY-PAYABLES-VIEW — Pay Invoices in Bulk is in the side menu on Payables whatever tile is chosen and on the upload page itself
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-01-UPLOAD-ENTRY-IS-IN-THE-SIDE-MENU-OF-EVERY-PAYABLES-VIEW.spec.ts`
- Notes: Manual: TC_PAY_062.

### TC-S4-UPL-02-VALID-CSV-IS-SCANNED-AND-ACCEPTED-FROM-THE-FILE-BROWSER — A CSV chosen with "Click here to upload" is scanned ("File is safe."), listed with its name and type, and Generate Payment File becomes enabled (it is not pressed)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-02-VALID-CSV-IS-SCANNED-AND-ACCEPTED-FROM-THE-FILE-BROWSER.spec.ts`
- Notes: Manual: TC_PAY_065.

### TC-S4-UPL-03-VALID-CSV-DROPPED-ON-THE-BOX-IS-ACCEPTED — A CSV dragged and dropped on the upload box is scanned and accepted like a chosen file
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-03-VALID-CSV-DROPPED-ON-THE-BOX-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC_PAY_064.

### TC-S4-UPL-04-SCAN-PROGRESS-IS-SHOWN-WHILE-THE-FILE-IS-CHECKED — While the malware scan runs (answered 4 seconds late here) the page shows that the file is being scanned
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-04-SCAN-PROGRESS-IS-SHOWN-WHILE-THE-FILE-IS-CHECKED.spec.ts`
- Notes: Manual: TC_PAY_068. Known defect: While the malware scan runs the page already lists the file at 100% and shows no scanning message (the manual expects "Scanning file for malware..."). Answered 4 seconds late for the check (live 2026-10-22).

### TC-S4-UPL-05-VIRUS-TEST-FILE-IS-BLOCKED-WITH-A-CLEAR-MESSAGE — The EICAR test file is blocked by the scan with "This file was blocked because the security scan flagged it as unsafe or corrupted..." and Generate Payment File stays disabled
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-05-VIRUS-TEST-FILE-IS-BLOCKED-WITH-A-CLEAR-MESSAGE.spec.ts`
- Notes: Manual: TC_PAY_069.

### TC-S4-UPL-06-SECOND-FILE-IS-REFUSED-UNTIL-THE-FIRST-IS-CLEARED — With one file selected a second file is refused with "A file is already selected. Clear it before adding a new one." and the first file stays selected
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-06-SECOND-FILE-IS-REFUSED-UNTIL-THE-FIRST-IS-CLEARED.spec.ts`
- Notes: Manual: extra. Known defect: After the message "A file is already selected. Clear it before adding a new one." the first file is gone from the list and Generate Payment File is disabled, so the message and the page disagree (live 2026-10-22).

### TC-S4-UPL-07-CANCEL-UPLOAD-REMOVES-THE-FILE-AND-DISABLES-GENERATE — Cancel Upload removes the chosen file and Generate Payment File is disabled again
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-07-CANCEL-UPLOAD-REMOVES-THE-FILE-AND-DISABLES-GENERATE.spec.ts`
- Notes: Manual: extra.

### TC-S4-UPL-08-HEADER-ONLY-CSV-IS-ACCEPTED-BY-THE-SCAN — A CSV that holds only the header row passes the scan and Generate Payment File becomes enabled; whether processing it gives an error is not checked (that needs Generate)
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-08-HEADER-ONLY-CSV-IS-ACCEPTED-BY-THE-SCAN.spec.ts`
- Notes: Manual: TC_PAY_081.

### TC-S4-UPL-09-SAMPLE-TEMPLATE-HAS-THE-ELEVEN-DOCUMENTED-COLUMNS — The sample payment CSV has the eleven columns Invoice Number ... Reason
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-09-SAMPLE-TEMPLATE-HAS-THE-ELEVEN-DOCUMENTED-COLUMNS.spec.ts`
- Notes: Manual: TC_PAY_063.

### TC-S4-UPL-10-GENERATE-STAYS-DISABLED-WHILE-THE-SCAN-IS-STILL-RUNNING — While the malware scan is still running (answered 4 seconds late here) Generate Payment File is not yet enabled
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S4-UPL-10-GENERATE-STAYS-DISABLED-WHILE-THE-SCAN-IS-STILL-RUNNING.spec.ts`
- Notes: Manual: TC_PAY_068, TC_PAY_071. Known defect: Generate Payment File is already enabled while the malware scan is still running (the file is listed at 100% at once), so a file that has not been scanned could be processed. Generate was never pressed (live 2026-10-22).

### TC-S5-TRK-01-ACTION-OPENS-THE-INVOICE-TRACKER-OF-THAT-ROW — The Action button opens the Invoice Tracker with that row's invoice number and amount; a Pending invoice has "No history available"
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-01-ACTION-OPENS-THE-INVOICE-TRACKER-OF-THAT-ROW.spec.ts`
- Notes: Manual: extra.

### TC-S5-TRK-02-PAID-INVOICE-HISTORY-SHOWS-THE-FULL-PAYMENT — The tracker of a PAID invoice lists one PAID entry with a date and time and the full invoice amount
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-02-PAID-INVOICE-HISTORY-SHOWS-THE-FULL-PAYMENT.spec.ts`
- Notes: Manual: extra.

### TC-S5-TRK-03-PARTIAL-PAYMENT-HISTORY-SHOWS-THE-PART-AMOUNT — The tracker of a partially paid invoice shows the amount paid so far, equal to the grid Settled Amount
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-03-PARTIAL-PAYMENT-HISTORY-SHOWS-THE-PART-AMOUNT.spec.ts`
- Notes: Manual: extra.

### TC-S5-TRK-04-OFFLINE-PAYMENT-HISTORY-SAYS-PAID-OFFLINE — The tracker of an offline-paid invoice shows PAID OFFLINE with the invoice amount
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-04-OFFLINE-PAYMENT-HISTORY-SAYS-PAID-OFFLINE.spec.ts`
- Notes: Manual: extra.

### TC-S5-TRK-05-REJECTED-INVOICE-HISTORY-SHOWS-THE-REASON — The tracker of a REJECTED invoice shows REJECTED with its amount and the reason type
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-05-REJECTED-INVOICE-HISTORY-SHOWS-THE-REASON.spec.ts`
- Notes: Manual: extra.

### TC-S5-TRK-06-TRACKER-CLOSES-WITH-ITS-CLOSE-ICON — The tracker closes with its X and the grid is unchanged behind it
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-06-TRACKER-CLOSES-WITH-ITS-CLOSE-ICON.spec.ts`
- Notes: Manual: extra.

### TC-S5-TRK-07-TRACKER-CLOSES-WITH-ESC-AND-ITS-CLOSE-ICON-HAS-A-NAME — The tracker closes with Esc and its close icon has an accessible name @known-defect
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S5-TRK-07-TRACKER-CLOSES-WITH-ESC-AND-ITS-CLOSE-ICON-HAS-A-NAME.spec.ts`
- Notes: Manual: extra. Known defect: The Invoice Tracker stays open after Esc and its X icon has no accessible name (no aria-label or title); the Quick View close button is named "Close" (live 2026-10-22).

### TC-S6-010-SUMMARY-TILES-REFRESH-TO-REFLECT-A-DIFFERENT-BUYER-ENTITY — summary tiles refresh to reflect a different Buyer entity after switching via 'Change Entity'
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S6-010-SUMMARY-TILES-REFRESH-TO-REFLECT-A-DIFFERENT-BUYER-ENTITY.spec.ts`
- Notes: Manual: TC_PAY_010 (second entity Milton Buyers - Sydney added 2026-11-03; it has no invoices).

### TC-S6-032-ZOOM-PRINT-STYLE-CONTROLS-WORK-CORRECTLY-ON-THE-TAX — zoom/print-style controls work correctly on the Tax Invoice preview
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-032-ZOOM-PRINT-STYLE-CONTROLS-WORK-CORRECTLY-ON-THE-TAX.spec.ts`
- Notes: Manual: TC_PAY_032. NOT EXECUTED: the Tax Invoice is a PDF in the browser's own viewer; its zoom and print controls belong to the browser and cannot be driven by the automated browser (which also shows the tab blank).

### TC-S6-046-CORRECT-CARD-BRAND-ICON-DISPLAYS-BASED-ON-ENTERED-CARD — correct card brand icon displays based on entered card number
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-046-CORRECT-CARD-BRAND-ICON-DISPLAYS-BASED-ON-ENTERED-CARD.spec.ts`
- Notes: Manual: TC_PAY_046. NOT EXECUTED: the Geidea form shows the four brand logos in its header only; no element changes state while typing, so a highlighted brand cannot be checked (same as BC-S3-FORM-03).

### TC-S6-054-AN-EXPIRED-CARD-RESPONSE-IS-HANDLED-WITH-THE-CORRECT — an expired-card response is handled with the correct message
- Priority: Low
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-054-AN-EXPIRED-CARD-RESPONSE-IS-HANDLED-WITH-THE-CORRECT.spec.ts`
- Notes: Manual: TC_PAY_054 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes). NOT YET RUN (written 2026-11-03 from the Geidea test cards, owner approved the run): needs a fresh Pending 10 AED invoice in BP_PAY_INVOICE; raising one is blocked because the DocuSign agreement between PRODUBAI AIRLINES and MILTON BUYERS is not completed.

### TC-S6-055-A-PROVIDER-CONNECTION-TIMEOUT-IS-HANDLED-GRACEFULLY — a provider connection timeout is handled gracefully
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-055-A-PROVIDER-CONNECTION-TIMEOUT-IS-HANDLED-GRACEFULLY.spec.ts`
- Notes: Manual: TC_PAY_055 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes). NOT YET RUN (written 2026-11-03 from the Geidea test cards, owner approved the run): needs a fresh Pending 10 AED invoice in BP_PAY_INVOICE; raising one is blocked because the DocuSign agreement between PRODUBAI AIRLINES and MILTON BUYERS is not completed.

### TC-S6-056-AN-UNSPECIFIED-PROVIDER-FAILURE-IS-HANDLED-GRACEFULLY — an unspecified provider failure is handled gracefully
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-056-AN-UNSPECIFIED-PROVIDER-FAILURE-IS-HANDLED-GRACEFULLY.spec.ts`
- Notes: Manual: TC_PAY_056 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes). NOT YET RUN (written 2026-11-03 from the Geidea test cards, owner approved the run): needs a fresh Pending 10 AED invoice in BP_PAY_INVOICE; raising one is blocked because the DocuSign agreement between PRODUBAI AIRLINES and MILTON BUYERS is not completed.

### TC-S6-057-AN-UNKNOWN-PROVIDER-ERROR-IS-HANDLED-GRACEFULLY — an unknown provider error is handled gracefully
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-057-AN-UNKNOWN-PROVIDER-ERROR-IS-HANDLED-GRACEFULLY.spec.ts`
- Notes: Manual: TC_PAY_057 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes). NOT YET RUN (written 2026-11-03 from the Geidea test cards, owner approved the run): needs a fresh Pending 10 AED invoice in BP_PAY_INVOICE; raising one is blocked because the DocuSign agreement between PRODUBAI AIRLINES and MILTON BUYERS is not completed.

### TC-S6-058-A-CVV-NO-MATCH-RESPONSE-BLOCKS-THE-PAYMENT — a CVV NO_MATCH response blocks the payment
- Priority: Low
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-058-A-CVV-NO-MATCH-RESPONSE-BLOCKS-THE-PAYMENT.spec.ts`
- Notes: Manual: TC_PAY_058 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes). NOT YET RUN (written 2026-11-03 from the Geidea test cards, owner approved the run): needs a fresh Pending 10 AED invoice in BP_PAY_INVOICE; raising one is blocked because the DocuSign agreement between PRODUBAI AIRLINES and MILTON BUYERS is not completed.

### TC-S6-059-A-CVV-NOT-PROCESSED-RESPONSE-IS-HANDLED-WITHOUT-A — a CVV NOT_PROCESSED response is handled without a false 'approved' result
- Priority: Low
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/Not Executed/BP-S6-059-A-CVV-NOT-PROCESSED-RESPONSE-IS-HANDLED-WITHOUT-A.spec.ts`
- Notes: Manual: TC_PAY_059 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes). NOT YET RUN (written 2026-11-03 from the Geidea test cards, owner approved the run): needs a fresh Pending 10 AED invoice in BP_PAY_INVOICE; raising one is blocked because the DocuSign agreement between PRODUBAI AIRLINES and MILTON BUYERS is not completed.

### TC-S7-E2E-01-GRID-QUICK-VIEW-AND-TRACKER-AGREE-FOR-ONE-INVOICE — For one Pending and one PAID invoice the grid row, the Quick View, the Invoice Tracker and the Tax Invoice data give the same invoice number, amount and status
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S7-E2E-01-GRID-QUICK-VIEW-AND-TRACKER-AGREE-FOR-ONE-INVOICE.spec.ts`
- Notes: Manual: extra (end to end).

### TC-S7-E2E-02-TILE-THEN-SEARCH-NARROWS-WITHIN-THE-TILE — Choosing the Outstanding tile and then searching "INVOICEE_04" lists only Pending invoices whose number contains it; clearing the search returns to the whole tile
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S7-E2E-02-TILE-THEN-SEARCH-NARROWS-WITHIN-THE-TILE.spec.ts`
- Notes: Manual: extra (end to end).

### TC-S7-E2E-03-TICK-DOWNLOAD-UNTICK-AND-CANCEL-REJECT-LEAVES-NOTHING-CHANGED — Tick an invoice, download it, untick it, open and cancel the reject dialog: the grid, the tiles and the data are unchanged and nothing was sent but the download
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S7-E2E-03-TICK-DOWNLOAD-UNTICK-AND-CANCEL-REJECT-LEAVES-NOTHING-CHANGED.spec.ts`
- Notes: Manual: extra (end to end).

### TC-S8-3DS-01-NOT-AUTHENTICATED-DOES-NOT-PAY — A 3-D Secure result of (N) Not Authenticated does not pay: the invoice stays Pending with nothing settled
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-3DS-01-NOT-AUTHENTICATED-DOES-NOT-PAY.spec.ts`
- Notes: Manual: TC_PAY_053.

### TC-S8-3DS-02-AUTHENTICATION-UNAVAILABLE-DOES-NOT-PAY — A 3-D Secure result of (U) Authentication not available does not pay: the invoice stays Pending with nothing settled
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-3DS-02-AUTHENTICATION-UNAVAILABLE-DOES-NOT-PAY.spec.ts`
- Notes: Manual: TC_PAY_057.

### TC-S8-3DS-03-CLOSING-THE-BROWSER-DURING-3DS-LEAVES-THE-INVOICE-PAYABLE — Closing the browser while the 3-D Secure screen is open leaves the invoice Pending and the pay link still opens the card form
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-3DS-03-CLOSING-THE-BROWSER-DURING-3DS-LEAVES-THE-INVOICE-PAYABLE.spec.ts`
- Notes: Manual: TC_PAY_060.

### TC-S8-3DS-04-DECLINED-TEST-EXPIRY-DOES-NOT-PAY — The decline test expiry (05/39) does not pay: the invoice stays Pending with nothing settled
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-3DS-04-DECLINED-TEST-EXPIRY-DOES-NOT-PAY.spec.ts`
- Notes: Manual: TC_PAY_053.

### TC-S8-LATE-01-PRODUBAI-AIRLINES-WHOLE-AMOUNT — The pay link of a Pending invoice past its threshold (PRODUBAI AIRLINES, whole amount) is refused and no card form opens
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-LATE-01-PRODUBAI-AIRLINES-WHOLE-AMOUNT.spec.ts`
- Notes: Manual: extra (owner rule: no payment after the threshold days).

### TC-S8-LATE-02-ANOTHER-SUPPLIER — The pay link of a Pending invoice past its threshold (another supplier) is refused and no card form opens
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-LATE-02-ANOTHER-SUPPLIER.spec.ts`
- Notes: Manual: extra (owner rule: no payment after the threshold days).

### TC-S8-LATE-03-PART-PAID-INVOICE — The pay link of a Pending invoice past its threshold (part paid) is refused and no card form opens
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-LATE-03-PART-PAID-INVOICE.spec.ts`
- Notes: Manual: extra (owner rule: no payment after the threshold days).

### TC-S8-LATE-04-PAST-THRESHOLD-INVOICE-STILL-CARRIES-A-PAY-LINK — The Tax Invoice PDF of a Pending invoice past its threshold should not offer "Click here to PAY" (the link only leads to an error)
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-LATE-04-PAST-THRESHOLD-INVOICE-STILL-CARRIES-A-PAY-LINK.spec.ts`
- Notes: Manual: extra (owner rule: no payment after the threshold days). Known defect: The Tax Invoice of INVOICEE_0401 (threshold 2026-09-19, long past) still carries a "Click here to PAY" link to a pay page that answers "Payment Link Error: Unable to start payment for this invoice".

### TC-S8-PAY-01-PENDING-INVOICE-IS-STILL-WITHIN-ITS-THRESHOLD — The fresh Pending invoice is within its threshold: today is on or before its Threshold Date, the Threshold Date is the invoice date plus the agreed pay days, and the service hands out a pay link
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-01-PENDING-INVOICE-IS-STILL-WITHIN-ITS-THRESHOLD.spec.ts`
- Notes: Manual: TC_PAY_035.

### TC-S8-PAY-02-PAY-PAGE-HEADER-SHOWS-THE-INVOICE — The Pay page header shows PENDING, the invoice number, invoice date, due date, the supplier it bills to and the currency
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-02-PAY-PAGE-HEADER-SHOWS-THE-INVOICE.spec.ts`
- Notes: Manual: TC_PAY_037.

### TC-S8-PAY-03-PAY-PAGE-AMOUNT-TILES-ARE-RIGHT — Total, Settled, Pending and Paying Amount on the Pay page equal the invoice (10, 0, 10, 10) and the Paying Amount is not an editable box
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-03-PAY-PAGE-AMOUNT-TILES-ARE-RIGHT.spec.ts`
- Notes: Manual: TC_PAY_038, TC_PAY_061.

### TC-S8-PAY-04-PAY-BUTTON-NAMES-THE-EXACT-AMOUNT-AND-CURRENCY — The card button reads "Pay 10.00 AED" (the paying amount with two decimals and the currency) and Cancel is offered
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-04-PAY-BUTTON-NAMES-THE-EXACT-AMOUNT-AND-CURRENCY.spec.ts`
- Notes: Manual: TC_PAY_039.

### TC-S8-PAY-05-EMPTY-CARD-NUMBER-IS-NOT-SUBMITTED — Leaving the Card number empty on the Pay form does not start 3-D Secure and the page tells the Buyer what is missing
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-05-EMPTY-CARD-NUMBER-IS-NOT-SUBMITTED.spec.ts`
- Notes: Manual: TC_PAY_040. Known defect: No message tells the Buyer which field of the Pay form is empty (the button simply does nothing); the same Geidea form as Add Card (KI-BC-001). Live 2026-10-23.

### TC-S8-PAY-06-EMPTY-EXPIRY-IS-NOT-SUBMITTED — Leaving the Expiry date empty on the Pay form does not start 3-D Secure and the page tells the Buyer what is missing
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-06-EMPTY-EXPIRY-IS-NOT-SUBMITTED.spec.ts`
- Notes: Manual: TC_PAY_042. Known defect: No message tells the Buyer which field of the Pay form is empty (the button simply does nothing); the same Geidea form as Add Card (KI-BC-001). Live 2026-10-23.

### TC-S8-PAY-07-EMPTY-CVV-IS-NOT-SUBMITTED — Leaving the CVV empty on the Pay form does not start 3-D Secure and the page tells the Buyer what is missing
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-07-EMPTY-CVV-IS-NOT-SUBMITTED.spec.ts`
- Notes: Manual: TC_PAY_044. Known defect: No message tells the Buyer which field of the Pay form is empty (the button simply does nothing); the same Geidea form as Add Card (KI-BC-001). Live 2026-10-23.

### TC-S8-PAY-08-EMPTY-NAME-ON-CARD-IS-NOT-SUBMITTED — Leaving the Name on card empty on the Pay form does not start 3-D Secure and the page tells the Buyer what is missing
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-08-EMPTY-NAME-ON-CARD-IS-NOT-SUBMITTED.spec.ts`
- Notes: Manual: TC_PAY_045. Known defect: No message tells the Buyer which field of the Pay form is empty (the button simply does nothing); the same Geidea form as Add Card (KI-BC-001). Live 2026-10-23.

### TC-S8-PAY-09-INCOMPLETE-CARD-NUMBER-SHOWS-A-MESSAGE — An incomplete Card number (5123 4500) is refused with "Your card number is incomplete" and 3-D Secure does not start
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-09-INCOMPLETE-CARD-NUMBER-SHOWS-A-MESSAGE.spec.ts`
- Notes: Manual: TC_PAY_041.

### TC-S8-PAY-10-PAST-EXPIRY-IS-REFUSED — An Expiry date in the past (01/20) is refused with a message and 3-D Secure does not start
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-10-PAST-EXPIRY-IS-REFUSED.spec.ts`
- Notes: Manual: TC_PAY_043.

### TC-S8-PAY-11-CVV-IS-MASKED-AND-LIMITED-TO-DIGITS — The CVV box hides what is typed, keeps digits only and at most four of them
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-11-CVV-IS-MASKED-AND-LIMITED-TO-DIGITS.spec.ts`
- Notes: Manual: TC_PAY_044. Known defect: The CVV box is a plain tel input with no masking: the three or four digits are shown in clear while typed (live 2026-10-23); the same Geidea form as Add Card (KI-BC-007).

### TC-S8-PAY-12-CANCEL-LEAVES-WITHOUT-CHARGING — Cancel on the Pay form leaves the payment: nothing is charged and the invoice is still Pending
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-12-CANCEL-LEAVES-WITHOUT-CHARGING.spec.ts`
- Notes: Manual: TC_PAY_047.

### TC-S8-PAY-20-PAY-WITH-THE-TEST-CARD-WITHIN-THE-THRESHOLD-IS-APPROVED — Paying the Pending invoice within its threshold days with the Geidea test card and 3-D Secure (Y): the invoice is Pending while 3-D Secure runs and the payment is approved with the amount, order and reference shown
- Priority: Medium
- Type: Positive
- Result: ran once
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-20-PAY-WITH-THE-TEST-CARD-WITHIN-THE-THRESHOLD-IS-APPROVED.spec.ts`
- Notes: Manual: TC_PAY_048, TC_PAY_049, TC_PAY_050, TC_PAY_051.

### TC-S8-PAY-21-AFTER-PAYMENT-THE-INVOICE-IS-PAID-WITH-NOTHING-LEFT — After the payment the invoice is PAID: Settled Amount equals the invoice amount, Due Amount is 0, and it was paid within the threshold (the invoicePayments list of the service stays empty for every paid invoice, so the payment record is not checked)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-21-AFTER-PAYMENT-THE-INVOICE-IS-PAID-WITH-NOTHING-LEFT.spec.ts`
- Notes: Manual: TC_PAY_052.

### TC-S8-PAY-22-PAID-INVOICE-LISTS-UNDER-THE-SETTLED-TILE-AND-NOT-OUTSTANDING — The paid invoice shows under the Invoices Settled tile as PAID and no longer under Outstanding
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-22-PAID-INVOICE-LISTS-UNDER-THE-SETTLED-TILE-AND-NOT-OUTSTANDING.spec.ts`
- Notes: Manual: TC_PAY_052.

### TC-S8-PAY-23-TRACKER-SHOWS-THE-PAYMENT — The Invoice Tracker of the paid invoice shows one PAID entry with the paid amount and a date and time of today
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-23-TRACKER-SHOWS-THE-PAYMENT.spec.ts`
- Notes: Manual: TC_PAY_052.

### TC-S8-PAY-24-SETTLED-AND-OUTSTANDING-TILES-STILL-ADD-UP-AFTER-THE-PAYMENT — After the payment the Settled tile is one more than before and Outstanding one less (the invoice moved from one to the other)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-24-SETTLED-AND-OUTSTANDING-TILES-STILL-ADD-UP-AFTER-THE-PAYMENT.spec.ts`
- Notes: Manual: TC_PAY_052.

### TC-S8-PAY-30-PAID-INVOICE-CANNOT-BE-PAID-AGAIN-FROM-ITS-LINK — After the payment the pay link of the same invoice no longer opens a card form (no second payment can be started)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S8-PAY-30-PAID-INVOICE-CANNOT-BE-PAID-AGAIN-FROM-ITS-LINK.spec.ts`
- Notes: Manual: TC_PAY_036.

### TC-S9-REJ-01-REAL-REJECT-WITH-REASON-RATE-DISPUTE — Rejecting a Pending invoice with the reason "Rate dispute" really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S9-REJ-01-REAL-REJECT-WITH-REASON-RATE-DISPUTE.spec.ts`
- Notes: Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025.

### TC-S9-REJ-02-REAL-REJECT-WITH-REASON-WEIGHT-DISPUTE — Rejecting a Pending invoice with the reason "Weight dispute" really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S9-REJ-02-REAL-REJECT-WITH-REASON-WEIGHT-DISPUTE.spec.ts`
- Notes: Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025.

### TC-S9-REJ-03-REAL-REJECT-WITH-REASON-CASS-SHIPMENT — Rejecting a Pending invoice with the reason "CASS shipment" really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S9-REJ-03-REAL-REJECT-WITH-REASON-CASS-SHIPMENT.spec.ts`
- Notes: Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025.

### TC-S9-REJ-04-REAL-REJECT-WITH-REASON-SERVICE-NOT-REQUESTED — Rejecting a Pending invoice with the reason "Service not requested" really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S9-REJ-04-REAL-REJECT-WITH-REASON-SERVICE-NOT-REQUESTED.spec.ts`
- Notes: Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025.

### TC-S9-REJ-05-REAL-REJECT-WITH-REASON-DELIVERY-NOT-COMPLETE — Rejecting a Pending invoice with the reason "Delivery not complete" really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S9-REJ-05-REAL-REJECT-WITH-REASON-DELIVERY-NOT-COMPLETE.spec.ts`
- Notes: Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025.

### TC-S9-REJ-06-REAL-REJECT-WITH-REASON-OTHERS — Rejecting a Pending invoice with the reason "Others" and a written remark really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Payable Page/BP-S9-REJ-06-REAL-REJECT-WITH-REASON-OTHERS.spec.ts`
- Notes: Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025.

## Traceability: manual case to script (tab "Buyer Payable Page", 84 cases)
| Manual case | Description | Script(s) here | Also / only covered by (Buyer Dashboard module) |
|---|---|---|---|
| TC_PAY_001 | Verify all summary tiles load with correct counts/amounts for the active entity | - | BD-PAY-01 |
| TC_PAY_002 | Verify clicking the 'Invoices' tile shows all invoices for the entity | BP-S1-TILE-01 | - |
| TC_PAY_003 | Verify clicking the 'Settled' tile filters the grid to Settled invoices only | BP-S1-TILE-02, BP-S1-TILE-02 | - |
| TC_PAY_004 | Verify clicking the 'Partially Settled' tile filters the grid to partially paid invoices | BP-S1-TILE-03, BP-S1-TILE-03 | - |
| TC_PAY_005 | Verify clicking the 'Offline Settled' tile filters the grid to offline-paid invoices | BP-S1-TILE-04, BP-S1-TILE-04 | - |
| TC_PAY_006 | Verify clicking the 'Outstanding Invoices' tile filters the grid to unpaid invoices | BP-S1-TILE-05, BP-S1-TILE-05 | - |
| TC_PAY_007 | Verify clicking the 'Overdue Invoices' tile filters the grid to invoices past due date | BP-S1-TILE-06, BP-S1-TILE-07 | - |
| TC_PAY_008 | Verify 'Amount Received' tile value matches the sum of Settled Amount across all invoices | - | BD-CAL-04 |
| TC_PAY_009 | Verify 'Pending Amount' tile value matches the sum of Due Amount across outstanding invoic | - | BD-CAL-03 |
| TC_PAY_010 | Verify summary tiles refresh to reflect a different Buyer entity after switching via 'Chan | BP-S6-010-SUMMARY | - |
| TC_PAY_011 | Verify grid displays correct default columns on the 'All Invoices' view | - | BD-PAY-05 |
| TC_PAY_012 | Verify grid columns change appropriately when a status-specific tab is selected | BP-S1-COLS-01 | - |
| TC_PAY_013 | Verify free-text filter searches by supplier (Business Name) fragment | - | BD-PAY-02 |
| TC_PAY_014 | Verify free-text filter searches by invoice number fragment | - | BD-PAY-02 |
| TC_PAY_015 | Verify free-text filter searches by status keyword | BP-S1-SRCH-02, BP-S11-FILT-01, BP-S11-FILT-02 | - |
| TC_PAY_016 | Verify filter box shows an empty grid / no-records state for a keyword with no matches | - | BD-PAY-03 |
| TC_PAY_017 | Verify filter box safely handles special characters and script/SQL-like input | - | BD-PAY-11 |
| TC_PAY_018 | Verify page-size selector changes the number of rows displayed | BP-S11-SIZE-010, BP-S11-SIZE-020, BP-S11-SIZE-050, BP-S11-SIZE-100 | BD-PAY-08 |
| TC_PAY_019 | Verify pagination controls (first/prev/page number/next/last) navigate the grid correctly | BP-S11-NAV-01 | BD-PAY-14 |
| TC_PAY_020 | Verify 'First'/'Prev' controls are disabled on the first page and 'Next'/'Last' disabled o | BP-S11-NAV-02, BP-S11-NAV-03, BP-S14-REJECT-01, BP-S16-REJ-01 | BD-PAY-14 |
| TC_PAY_021 | Verify selecting a single Pending invoice via checkbox exposes the INVOICE REJECT action | BP-S2-SEL-01 | - |
| TC_PAY_022 | Verify selecting multiple Pending invoices enables bulk reject | BP-S16-REJ-02, BP-S2-REJ-07, BP-S2-SEL-02, BP-S9-REJ-01, BP-S9-REJ-02, BP-S9-REJ-03, BP-S9-REJ-04, BP-S9-REJ-05, BP-S9-REJ-06 | - |
| TC_PAY_023 | Verify 'Select Reason Type *' is mandatory and reject cannot proceed without it | BP-S2-REJ-03 | - |
| TC_PAY_024 | Verify selecting reason type 'CASS shipment' and confirming shows the confirmation dialog | BP-S2-REJ-04, BP-S9-REJ-01, BP-S9-REJ-02, BP-S9-REJ-03, BP-S9-REJ-04, BP-S9-REJ-05, BP-S9-REJ-06 | - |
| TC_PAY_025 | Verify confirming the reject dialog moves the invoice to REJECTED and removes it from Pend | BP-S14-MENU-06, BP-S2-REJ-06, BP-S9-REJ-01, BP-S9-REJ-02, BP-S9-REJ-03, BP-S9-REJ-04, BP-S9-REJ-05, BP-S9-REJ-06 | - |
| TC_PAY_026 | Verify cancelling the reject confirmation dialog leaves the invoice unchanged | BP-S2-REJ-02, BP-S2-REJ-05 | - |
| TC_PAY_027 | Verify DOWNLOAD action exports the selected invoice(s) data | BP-S15-EXP-01, BP-S2-DL-01 | - |
| TC_PAY_028 | Verify Reject action is unavailable for invoices not in Pending status | BP-S15-EXP-06, BP-S2-REJ-08 | - |
| TC_PAY_029 | Verify the full list of reason types in 'Select Reason Type *' dropdown | BP-S2-REJ-01 | - |
| TC_PAY_030 | Verify clicking an invoice row opens the Tax Invoice preview with correct details | BP-S13-PDFPAY-01, BP-S13-PDFPAY-04, BP-S3-TAX-01, BP-S3-TAX-02 | - |
| TC_PAY_031 | Verify Total Amount, Settled Amount, Pending Amount, and Paying Amount are calculated corr | BP-S3-TAX-03 | - |
| TC_PAY_032 | Verify zoom/print-style controls work correctly on the Tax Invoice preview | BP-S6-032-ZOOM | - |
| TC_PAY_033 | Verify cheque payment instructions display the correct supplier name | BP-S3-TAX-02 | - |
| TC_PAY_034 | Verify due-date reminder displays the correct invoice due date | BP-S3-TAX-02 | - |
| TC_PAY_035 | Verify 'Click here to PAY' launches the Pay with Card flow scoped to the correct invoice | BP-S3-TAX-04, BP-S8-PAY-01 | - |
| TC_PAY_036 | Verify 'Click here to PAY' is unavailable for an already PAID invoice | BP-S3-TAX-05, BP-S3-TAX-06, BP-S8-PAY-30 | - |
| TC_PAY_037 | Verify Pay with Card page header shows correct read-only invoice context | BP-S8-PAY-02 | - |
| TC_PAY_038 | Verify Total/Settled/Pending/Paying Amount summary tiles are correct on the Pay page | BP-S8-PAY-03 | - |
| TC_PAY_039 | Verify the Pay button label reflects the exact paying amount and currency | BP-S8-PAY-04 | - |
| TC_PAY_040 | Verify Card Number is a mandatory field | BP-S8-PAY-05 | - |
| TC_PAY_041 | Verify Card Number field rejects an invalid/incomplete card number | BP-S8-PAY-09 | - |
| TC_PAY_042 | Verify Expiry Date is mandatory and validated in MM/YY format | BP-S8-PAY-06 | - |
| TC_PAY_043 | Verify a past Expiry Date is rejected with a validation error | BP-S8-PAY-10 | - |
| TC_PAY_044 | Verify CVV is mandatory, masked on entry, and validated for correct length | BP-S8-PAY-07, BP-S8-PAY-11 | - |
| TC_PAY_045 | Verify Name on Card is a mandatory field | BP-S8-PAY-08 | - |
| TC_PAY_046 | Verify correct card brand icon displays based on entered card number | BP-S6-046-CORRECT | - |
| TC_PAY_047 | Verify 'Cancel' exits the Pay with Card page without charging | BP-S8-PAY-12 | - |
| TC_PAY_048 | Verify submitting valid card details proceeds to 3DS authentication | BP-S13-PDFPAY-01, BP-S8-PAY-20 | - |
| TC_PAY_049 | Verify invoice Payment Status shows PENDING while 3DS authentication is in progress | BP-S8-PAY-20 | - |
| TC_PAY_050 | Verify a successful 3DS authentication result shows the 'Transaction approved' confirmatio | BP-S8-PAY-20 | - |
| TC_PAY_051 | Verify 'Go to Merchant Website' navigates back correctly after a successful payment | BP-S8-PAY-20 | - |
| TC_PAY_052 | Verify invoice status updates from PENDING to PAID after a successful transaction | BP-S8-PAY-21, BP-S8-PAY-22, BP-S8-PAY-23, BP-S8-PAY-24 | - |
| TC_PAY_053 | Verify a declined transaction shows the correct decline message and leaves the invoice unp | BP-S8-3DS-01, BP-S8-3DS-04 | - |
| TC_PAY_054 | Verify an expired-card response is handled with the correct message | BP-S6-054-AN | - |
| TC_PAY_055 | Verify a provider connection timeout is handled gracefully | BP-S6-055-A | - |
| TC_PAY_056 | Verify an unspecified provider failure is handled gracefully | BP-S6-056-AN | - |
| TC_PAY_057 | Verify an unknown provider error is handled gracefully | BP-S6-057-AN, BP-S8-3DS-02 | - |
| TC_PAY_058 | Verify a CVV NO_MATCH response blocks the payment | BP-S6-058-A | - |
| TC_PAY_059 | Verify a CVV NOT_PROCESSED response is handled without a false 'approved' result | BP-S6-059-A | - |
| TC_PAY_060 | Verify closing or refreshing the browser during the 3DS interstitial does not corrupt invo | BP-S8-3DS-03 | - |
| TC_PAY_061 | Verify Paying Amount cannot exceed the invoice's Pending Amount, if editable | BP-S8-PAY-03 | - |
| TC_PAY_062 | Verify 'Upload Payment' is accessible from the sidebar on all Payables screens | BP-S4-UPL-01 | BD-UPL-01 |
| TC_PAY_063 | Verify the sample Payment CSV template downloads correctly | BP-S4-UPL-09 | BD-UPL-02 |
| TC_PAY_064 | Verify drag-and-drop upload of a valid CSV file | BP-S4-UPL-03 | - |
| TC_PAY_065 | Verify 'Click here to upload' opens a file browser and accepts a valid CSV | BP-S4-UPL-02 | - |
| TC_PAY_066 | Verify the upload rejects non-CSV file types | - | BD-UPL-05 |
| TC_PAY_067 | Verify the upload rejects files larger than 10 MB | - | BD-UPL-09 |
| TC_PAY_068 | Verify 'Scanning file for malware...' is displayed during the upload/scan step | BP-S4-UPL-04, BP-S4-UPL-10 | - |
| TC_PAY_069 | Verify a file flagged by the malware scan is rejected and not processed | BP-S4-UPL-05 | - |
| TC_PAY_070 | Verify 'Generate Payment File' triggers processing of the uploaded CSV | BP-S10-BULK-01, BP-S12-BULK-29 | - |
| TC_PAY_071 | Verify 'Generate Payment File' is disabled/unavailable until a valid file has been uploade | BP-S4-UPL-10 | BD-UPL-08 |
| TC_PAY_072 | Verify the processing screen shows correct progress details | BP-S12-BULK-23 | - |
| TC_PAY_073 | Verify the 'do not close or reload' warning is displayed during processing | BP-S12-BULK-23 | - |
| TC_PAY_074 | Verify a fully successful bulk payment shows the completed summary with zero failures | BP-S12-BULK-23 | - |
| TC_PAY_075 | Verify 'Go to Payables' from the success screen returns to the Payables grid | BP-S10-BULK-04 | - |
| TC_PAY_076 | Verify uploading a CSV containing only already-SETTLED invoices shows 'No Payable Invoices | BP-S12-BULK-28 | - |
| TC_PAY_077 | Verify rejected-rows summary lists correct Invoice Number, Supplier, Amount, and Reason | BP-S10-BULK-01 | - |
| TC_PAY_078 | Verify 'Download CSV' exports the rejected-rows list correctly | BP-S10-BULK-02 | - |
| TC_PAY_079 | Verify 'Upload Another File' allows resubmission of a corrected file | BP-S10-BULK-03 | - |
| TC_PAY_080 | Verify successfully processed invoices move from PENDING to a settled status and tiles upd | BP-S12-BULK-23, BP-S12-BULK-29 | - |
| TC_PAY_081 | Verify uploading an empty CSV file (no data rows) is handled with an appropriate error | BP-S10-BULK-07, BP-S4-UPL-08 | BD-UPL-06 |
| TC_PAY_082 | Verify uploading a CSV with missing mandatory columns is rejected with a clear error | BP-S10-BULK-05 | - |
| TC_PAY_083 | Verify a CSV with invalid amount/date formats produces a row-level rejection reason | BP-S10-BULK-06 | - |
| TC_PAY_084 | Verify a mixed batch (some valid, some invalid rows) reports correct pass/fail counts and  | BP-S12-BULK-27 | - |

Scripts with no manual case (page-level gap reviews, 2026-10-22 and 2026-10-23): BP-S1-GRID-01, BP-S1-GRID-02, BP-S1-GRID-03, BP-S1-SRCH-01, BP-S1-SRCH-03, BP-S1-SRCH-04, BP-S1-TILE-08, BP-S1-TILE-09, BP-S10-BULK-08, BP-S11-FILT-03, BP-S11-NAV-04, BP-S11-NAV-05, BP-S11-NAV-06, BP-S11-NAV-07, BP-S11-SORT-01, BP-S11-SORT-02, BP-S11-SORT-03, BP-S11-SORT-04, BP-S11-SORT-05, BP-S11-SORT-06, BP-S11-SORT-07, BP-S12-BULK-14, BP-S12-BULK-15, BP-S12-BULK-16, BP-S12-BULK-17, BP-S12-BULK-18, BP-S12-BULK-19, BP-S12-BULK-20, BP-S12-BULK-21, BP-S12-BULK-22, BP-S12-BULK-24, BP-S12-BULK-25, BP-S12-BULK-26, BP-S12-BULK-30, BP-S13-AFTERPAY-01, BP-S13-AFTERPAY-01, BP-S13-AFTERPAY-01, BP-S13-AFTERPAY-02, BP-S13-PDFPAY-02, BP-S13-PDFPAY-03, BP-S14-MAKEPAY-01, BP-S14-MAKEPAY-02, BP-S14-MAKEPAY-03, BP-S14-MAKEPAY-04, BP-S14-MAKEPAY-05, BP-S14-MAKEPAY-06, BP-S14-MAKEPAY-08, BP-S14-MAKEPAY-09, BP-S14-MENU-01, BP-S14-MENU-02, BP-S14-MENU-03, BP-S14-MENU-05, BP-S14-PARTIAL-01, BP-S14-PARTIAL-02, BP-S14-PARTIAL-03, BP-S15-EXP-02, BP-S15-EXP-03, BP-S15-EXP-04, BP-S15-EXP-05, BP-S15-EXP-07, BP-S16-INFO-01, BP-S16-LINK-01, BP-S16-LINK-02, BP-S16-PART-01, BP-S16-PART-02, BP-S16-PART-03, BP-S16-UI-01, BP-S16-UI-02, BP-S17-CARD-01, BP-S17-FILE-01, BP-S17-FILE-02, BP-S17-FILE-03, BP-S17-FILE-04, BP-S17-FILE-05, BP-S17-FILE-06, BP-S17-NE-DISC, BP-S17-NE-PSP, BP-S18-FX-01, BP-S18-FX-02, BP-S18-FX-02, BP-S18-FX-03, BP-S18-FX-04, BP-S18-FX-05, BP-S18-FX-06, BP-S19-BEY-01, BP-S19-BEY-02, BP-S19-BEY-03, BP-S19-BEY-04, BP-S19-BEY-05, BP-S19-BEY-06, BP-S19-BEY-07, BP-S19-BEY-08, BP-S19-BEY-09, BP-S19-BEY-09B, BP-S19-BEY-10, BP-S19-BEY-11, BP-S19-BEY-12, BP-S19-BEY-13, BP-S19-BEY-13B, BP-S19-BEY-14, BP-S19-BEY-15, BP-S19-BEY-16, BP-S19-BEY-17, BP-S19-BEY-18, BP-S19-BEY-19, BP-S2-DL-02, BP-S2-DL-03, BP-S2-REJ-09, BP-S2-REJ-10, BP-S2-REJ-11, BP-S2-REJ-12, BP-S2-REJ-13, BP-S2-SEL-03, BP-S20-STAT-01, BP-S20-STAT-02, BP-S20-STAT-03, BP-S20-STAT-04, BP-S20-STAT-05, BP-S20-STAT-06, BP-S20-STAT-07, BP-S20-STAT-08, BP-S20-STAT-09, BP-S21-NAV-01, BP-S21-NAV-02, BP-S21-NAV-03, BP-S21-NAV-04, BP-S22-BATCH-01, BP-S22-BATCH-02, BP-S23-COL-01, BP-S23-DBL-01, BP-S23-FAULT-01, BP-S23-FAULT-02, BP-S23-NAV-01, BP-S23-NAV-02, BP-S23-NAV-03, BP-S23-NAV-04, BP-S23-NAV-05, BP-S23-RESP-01, BP-S23-RESP-02, BP-S23-RESP-03, BP-S23-SEC-01, BP-S4-UPL-06, BP-S4-UPL-07, BP-S5-TRK-01, BP-S5-TRK-02, BP-S5-TRK-03, BP-S5-TRK-04, BP-S5-TRK-05, BP-S5-TRK-06, BP-S5-TRK-07, BP-S7-E2E-01, BP-S7-E2E-02, BP-S7-E2E-03, BP-S8-LATE-01, BP-S8-LATE-02, BP-S8-LATE-03, BP-S8-LATE-04.
