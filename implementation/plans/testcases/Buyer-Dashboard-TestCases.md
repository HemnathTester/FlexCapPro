# Buyer Dashboard — Test Cases

Module: **buyer-dashboard** (the Buyer's Dashboard with nine blocks, the Payables grid it leads to, the bulk payment upload page and the Suppliers menu entry)
Criticality: **Critical** (the figures the Buyer pays from). Reading only: no scenario pays, uploads or changes anything on UAT.
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Buyer Dashboard" (76 manual cases, all traced in the table at the end), live UAT screens captured 2026-10-21/22 (locator map: `locator-maps/Buyer-Dashboard-Elements.md`), and a page-level gap review (2026-10-22).
**Structure: one script per case** in `source/web/chrome/specs/Buyer Dashboard/` (helpers in `_support/dash.ts`).

Current state of the module (2026-10-22): **110 scripts**: 100 run, **10 are NOT EXECUTED** (`Not Executed/`). Latest result of the 100 that run: **82 pass, 18 fail and every one of those is an `@known-defect` script** (KI-BD-001..KI-BD-012).
Run: `npm run test -- --product=chrome --module="Buyer Dashboard"` with `WORKERS=4`; run **BD-GUARD-01** with `WORKERS=1` (it signs out and in again, which ends the session the other workers share). Account: Buyer from `.env` (OTP 000000).

Regression set: BD-HOME-01, BD-HOME-03, BD-TIL-01, BD-STA-01, BD-PAY-01, BD-CAL-01, BD-CAL-05, BD-X-01, BD-E2E-01.

## Summary by kind
| Kind | Scripts | Pass | Known defect | Not executed |
|---|---|---|---|---|
| Positive | 82 | 63 | 10 | 9 |
| Negative | 21 | 12 | 8 | 1 |
| Edge | 7 | 7 | 0 | 0 |

## Scripts

### TC-AGE-01-CHANGING-THE-INTERVAL-RECALCULATES-THE-BUCKETS — Setting Aging Interval in Days to 15 asks for 15-day buckets (1-15, 16-30, 31-45, ...)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-01-CHANGING-THE-INTERVAL-RECALCULATES-THE-BUCKETS.spec.ts`
- Notes: Manual: TC_BAGE_INTERVAL_01.

### TC-AGE-02-CHANGING-THE-NUMBER-OF-INTERVALS-ADDS-A-BUCKET — Setting Number of Intervals to 4 adds a bucket and the totals stay the same
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-02-CHANGING-THE-NUMBER-OF-INTERVALS-ADDS-A-BUCKET.spec.ts`
- Notes: Manual: TC_BAGE_INTERVAL_02.

### TC-AGE-03-ZERO-OR-NEGATIVE-INTERVAL-IS-REJECTED — Entering 0 or -10 in Aging Interval in Days is refused or corrected and the service is not asked for a 0-day interval
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-03-ZERO-OR-NEGATIVE-INTERVAL-IS-REJECTED.spec.ts`
- Notes: Manual: TC_BAGE_INTERVAL_03. VERIFIED 2026-10-21: the minus sign is dropped (-10 becomes 10), but 0 stays in the box and a request for a 0-day interval is sent.

### TC-AGE-04-LETTERS-IN-NUMBER-OF-INTERVALS-ARE-REJECTED — Letters typed in Number of Intervals are not accepted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-04-LETTERS-IN-NUMBER-OF-INTERVALS-ARE-REJECTED.spec.ts`
- Notes: Manual: TC_BAGE_INTERVAL_04.

### TC-AGE-05-AGING-BAR-CHART-IS-DRAWN-FOR-LARGE-VALUES — The aging bar chart is drawn for a bucket of tens of millions
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-05-AGING-BAR-CHART-IS-DRAWN-FOR-LARGE-VALUES.spec.ts`
- Notes: Manual: TC_BAGE_BAR_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. The legibility of the axis labels (0.01M ... 100.0M) cannot be read from a canvas; check by eye.

### TC-AGE-06-SUPPLIER-FILTER-SCOPES-THE-AGING-CHART — Choosing a supplier on Invoice Aging asks the service for that supplier only
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-06-SUPPLIER-FILTER-SCOPES-THE-AGING-CHART.spec.ts`
- Notes: Manual: TC_BAGE_FILTER_01.

### TC-AGE-07-DECIMAL-INTERVAL-IS-HANDLED — An Aging Interval of 1.5 days is either refused or turned into whole days and the chart stays drawn
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-07-DECIMAL-INTERVAL-IS-HANDLED.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-AGE-08-VERY-LARGE-INTERVAL-IS-HANDLED — The Aging Interval box keeps three digits at most (9999 becomes 999) and the chart stays drawn without NaN or errors
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-08-VERY-LARGE-INTERVAL-IS-HANDLED.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-AGE-09-ONE-HUNDRED-INTERVALS-ARE-HANDLED — The Number of Intervals box keeps one digit only (100 becomes 1) and the chart stays drawn without NaN or errors
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-AGE-09-ONE-HUNDRED-INTERVALS-ARE-HANDLED.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-API-01-FAILING-STATISTICS-SHOWS-AN-ERROR-NOT-ZEROS — When the statistics service fails the Dashboard shows an error, not a table of zeros
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-API-01-FAILING-STATISTICS-SHOWS-AN-ERROR-NOT-ZEROS.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21). Provisional tag: the failure is simulated locally; removed again if the page does show an error.

### TC-API-02-FAILING-PAYABLES-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-GRID — When the Payables list cannot be loaded the page shows an error, not an empty grid
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-API-02-FAILING-PAYABLES-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-GRID.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21). Provisional tag: the failure is simulated locally; removed again if the page does show an error.

### TC-BAN-01-VERIFICATION-BANNER-SHOWS-FOR-AN-UNVERIFIED-BUYER — The payment-method verification banner is shown with its text and the add-a-card action
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-BAN-01-VERIFICATION-BANNER-SHOWS-FOR-AN-UNVERIFIED-BUYER.spec.ts`
- Notes: Manual: TC_BDASH_BANNER_01.

### TC-BAN-02-ADD-A-CARD-LINK-OPENS-THE-CARD-SETUP — Clicking "Click to add a card & complete setup" opens the card setup flow
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-BAN-02-ADD-A-CARD-LINK-OPENS-THE-CARD-SETUP.spec.ts`
- Notes: Manual: TC_BDASH_BANNER_02. VERIFIED 2026-10-21: the click opens nothing (no dialog, no new tab, same address).

### TC-BAN-03-BANNER-DISAPPEARS-AFTER-VERIFICATION — The banner is not shown for a buyer whose payment method is verified
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-BAN-03-BANNER-DISAPPEARS-AFTER-VERIFICATION.spec.ts`
- Notes: Manual: TC_BDASH_BANNER_03.

### TC-BAN-04-PENNY-AMOUNT-IS-REFUNDED-WITHIN-24-HOURS — The penny transaction amount is refunded within 24 hours as the banner says
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-BAN-04-PENNY-AMOUNT-IS-REFUNDED-WITHIN-24-HOURS.spec.ts`
- Notes: Manual: TC_BDASH_BANNER_04.

### TC-CAL-01-DUE-AMOUNT-FORMULA-HOLDS-ON-SAMPLE-ROWS — Five sample rows of different statuses: Due Amount = Amount - Settled Amount - Credit Note
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-01-DUE-AMOUNT-FORMULA-HOLDS-ON-SAMPLE-ROWS.spec.ts`
- Notes: Manual: TC_CALC_DUEAMT_01. The service has no credit-note amount on the rows (the grid column is always 0.00), so the credit note term is 0.

### TC-CAL-02-DUE-AMOUNT-IS-NEVER-NEGATIVE — No invoice shows a negative Due Amount
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-02-DUE-AMOUNT-IS-NEVER-NEGATIVE.spec.ts`
- Notes: Manual: TC_CALC_DUEAMT_02. No over-paid invoice exists in the data, so the over-payment case itself (Settled + Credit Note above Amount) cannot be shown.

### TC-CAL-03-PENDING-AMOUNT-TILE-EQUALS-THE-SUM-OF-DUE-AMOUNTS — The Pending Amount tile equals the sum of the Due Amount column (to the displayed precision)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-03-PENDING-AMOUNT-TILE-EQUALS-THE-SUM-OF-DUE-AMOUNTS.spec.ts`
- Notes: Manual: TC_CALC_TILE_PENDING_01.

### TC-CAL-04-AMOUNT-RECEIVED-TILE-EQUALS-THE-SUM-OF-SETTLED-AMOUNTS — The Amount Received tile equals the sum of the Settled Amount column
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-04-AMOUNT-RECEIVED-TILE-EQUALS-THE-SUM-OF-SETTLED-AMOUNTS.spec.ts`
- Notes: Manual: TC_CALC_TILE_RECEIVED_01.

### TC-CAL-05-STATUS-TILES-ADD-UP-TO-THE-INVOICE-TOTAL — The four status tiles plus the invoices without a tile (rejected, withdrawn, discount), counting partly settled invoices once, equal the total of the grid
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-05-STATUS-TILES-ADD-UP-TO-THE-INVOICE-TOTAL.spec.ts`
- Notes: Manual: TC_CALC_TILE_COUNTS_01. LIVE: the four tiles add up to 1,180 while the grid has 1,201: partly settled invoices are in both "Partially Settled" and "Outstanding", and rejected, withdrawn and discount invoices have no tile (OQ-BD-6).

### TC-CAL-06-CLOSING-BALANCE-ROLL-FORWARD — In both periods Closing = Opening + New Invoices - Invoice Paid - Invoice Withdrawn - Credit Note
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-06-CLOSING-BALANCE-ROLL-FORWARD.spec.ts`
- Notes: Manual: TC_CALC_PERIOD_ROLLFWD_01. The exact formula (does Invoice Rejected or Settled Offline also count?) is for the BA to confirm; both are 0 in these periods.

### TC-CAL-07-PREVIOUS-CLOSING-EQUALS-CURRENT-OPENING — The Previous Period closing balance equals the Current Period opening balance
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-07-PREVIOUS-CLOSING-EQUALS-CURRENT-OPENING.spec.ts`
- Notes: Manual: TC_CALC_PERIOD_ROLLFWD_02.

### TC-CAL-08-SERVICE-COMPARISON-PERCENT-IS-CORRECT — For every metric the percentage and trend colour sent by the service match (Current - Previous) / Previous x 100
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-08-SERVICE-COMPARISON-PERCENT-IS-CORRECT.spec.ts`
- Notes: Manual: TC_CALC_COMPARISON_PCT_01. The trend colour rule (RED for a fall, GREEN for a rise) is noted for each metric, not asserted.

### TC-CAL-09-PREVIOUS-ZERO-AND-CURRENT-ABOVE-ZERO-GIVES-A-SENSIBLE-PERCENT — When the previous period is 0 and the current one is not, the service gives a sensible percentage, not NaN, Infinity or nothing
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-09-PREVIOUS-ZERO-AND-CURRENT-ABOVE-ZERO-GIVES-A-SENSIBLE-PERCENT.spec.ts`
- Notes: Manual: TC_CALC_COMPARISON_PCT_02. Real calls to the statistics service for past 7-day windows; nothing is written.

### TC-CAL-10-BOTH-PERIODS-ZERO-GIVES-0-PERCENT-AND-NO-ARROW — When both periods are 0 the percentage is 0.00% with a neutral trend
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-10-BOTH-PERIODS-ZERO-GIVES-0-PERCENT-AND-NO-ARROW.spec.ts`
- Notes: Manual: TC_CALC_COMPARISON_PCT_03.

### TC-CAL-11-AGING-BUCKETS-MATCH-THE-OVERDUE-FIGURE — The aging buckets add up to the "Over Due" amount of Pending Amount till Date (to the displayed precision)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-11-AGING-BUCKETS-MATCH-THE-OVERDUE-FIGURE.spec.ts`
- Notes: Manual: TC_CALC_AGING_SUM_01. At the displayed precision (0.01 M) the two agree; the raw figures differ by 2,090.00 because the chart counts only PENDING invoices (OQ-BD-7).

### TC-CAL-12-AGING-INVOICE-COUNT-MATCHES-THE-OVERDUE-TILE — The invoice counts of the aging buckets add up to the Overdue Invoices tile of Payables
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-12-AGING-INVOICE-COUNT-MATCHES-THE-OVERDUE-TILE.spec.ts`
- Notes: Manual: TC_CALC_AGING_SUM_02. VERIFIED 2026-10-21: the buckets (status PENDING) hold 80 invoices; the Overdue Invoices tile says 85 (it also counts 3 partly paid and 2 disputed; the aging list offers PENDING and PARTIALLY PAID only).

### TC-CAL-13-COUNT-DONUT-ADDS-UP-TO-THE-INVOICES-OF-THE-PERIOD — Outstanding + Settled + Withdrawn + Rejected of the donut equals the invoices raised in the period
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-13-COUNT-DONUT-ADDS-UP-TO-THE-INVOICES-OF-THE-PERIOD.spec.ts`
- Notes: Manual: TC_CALC_DONUT_SUM_01. This week the account raised no invoices, so both sides are 0.

### TC-CAL-14-AMOUNT-DISTRIBUTION-CATEGORIES-ADD-UP — The five Payment Amount Distribution categories add up to the amount raised in the period
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-14-AMOUNT-DISTRIBUTION-CATEGORIES-ADD-UP.spec.ts`
- Notes: Manual: TC_CALC_BARCHART_SUM_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. This week the account raised nothing, so both sides are 0; the base total of the manual case (new + prior outstanding) is for the BA to confirm.

### TC-CAL-15-PAYMENTS-DUE-STACK-ADDS-UP-TO-THE-PENDING-AMOUNT — All Payments Due categories add up to the Pending Amount tile of Payables (to the displayed precision)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-15-PAYMENTS-DUE-STACK-ADDS-UP-TO-THE-PENDING-AMOUNT.spec.ts`
- Notes: Manual: TC_CALC_STACKEDBAR_SUM_01.

### TC-CAL-16-AVERAGE-PAY-DAYS-PER-QUARTER-ARE-THE-ROUNDED-MEAN — In every quarter Avg Pay Days is the total paid days divided by the settled invoices, rounded
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-16-AVERAGE-PAY-DAYS-PER-QUARTER-ARE-THE-ROUNDED-MEAN.spec.ts`
- Notes: Manual: TC_CALC_AVGPAYDAYS_01.

### TC-CAL-17-SUPPLIER-WITHOUT-SETTLED-INVOICES-GIVES-NO-NAN — For a supplier with no settled invoices Avg Pay Days is not NaN and the block shows no error
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-17-SUPPLIER-WITHOUT-SETTLED-INVOICES-GIVES-NO-NAN.spec.ts`
- Notes: Manual: TC_CALC_AVGPAYDAYS_02. Uses the shared QA supplier of the Add Supplier module (no invoices).

### TC-CAL-18-SETTLED-AMOUNT-SPLIT-HOLDS-IN-EVERY-QUARTER — Settled Amount = Settled Before Due + Settled After Due in every quarter and for all quarters
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-18-SETTLED-AMOUNT-SPLIT-HOLDS-IN-EVERY-QUARTER.spec.ts`
- Notes: Manual: TC_CALC_SETTLEDSPLIT_01. The manual example (10,925,670.92 vs 10,928,670.92) does not match this account; here the split adds up exactly.

### TC-CAL-19-TOTAL-EQUALS-CURRENT-PLUS-OVERDUE-PER-PERIOD-ROW — In the Period / Current / Overdue / Total table Total = Current + Overdue for each row
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-CAL-19-TOTAL-EQUALS-CURRENT-PLUS-OVERDUE-PER-PERIOD-ROW.spec.ts`
- Notes: Manual: TC_CALC_CURROVERDUE_01.

### TC-CAL-20-AMOUNTS-ARE-ABBREVIATED-CONSISTENTLY — Amounts from a million up are written "x.xx M" and every other amount in full, consistently with the raw value
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-20-AMOUNTS-ARE-ABBREVIATED-CONSISTENTLY.spec.ts`
- Notes: Manual: TC_CALC_CURRENCY_ROUND_01.

### TC-CAL-21-VALUE-JUST-BELOW-A-MILLION-IS-NOT-ROUNDED-UP — An opening balance of 999,999 is not shown as 1.00 M
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CAL-21-VALUE-JUST-BELOW-A-MILLION-IS-NOT-ROUNDED-UP.spec.ts`
- Notes: Manual: TC_CALC_CURRENCY_ROUND_02. The statistics answer is changed locally (pending amount 999,999); nothing is written.

### TC-CHT-01-PAYMENT-AMOUNT-DISTRIBUTION-CHART-IS-DRAWN — The Payment Amount Distribution chart is drawn for the period and its five categories add up to the period total
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CHT-01-PAYMENT-AMOUNT-DISTRIBUTION-CHART-IS-DRAWN.spec.ts`
- Notes: Manual: TC_BDASH_CHART_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. This week the account has no activity, so the values are 0.

### TC-CHT-02-INVOICE-COUNT-DONUT-LEGEND-MATCHES-THE-SERVICE — The Invoice Count Distribution legend (Outstanding, Settled, Withdrawn, Rejected) matches the counts of the service for the same period
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-CHT-02-INVOICE-COUNT-DONUT-LEGEND-MATCHES-THE-SERVICE.spec.ts`
- Notes: Manual: TC_BDASH_CHART_02. The period is the fixed "Last 7 Days"; the Payables tiles have no period, so they cannot be compared with this legend (OQ-BD-2). This week every count is 0.

### TC-DUE-01-PAYMENTS-DUE-HAS-THE-SIX-STATUS-AGING-CATEGORIES — Payments Due offers PENDING, PARTIALLY PAID and DISPUTED, each split into Overdue and Current
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-DUE-01-PAYMENTS-DUE-HAS-THE-SIX-STATUS-AGING-CATEGORIES.spec.ts`
- Notes: Manual: TC_BPAYDUE_STACK_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it.

### TC-DUE-02-YEAR-AND-QUARTER-FILTERS-UPDATE-PAYMENTS-DUE — Choosing a year and a quarter on Payments Due updates the filters and the chart stays drawn
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-DUE-02-YEAR-AND-QUARTER-FILTERS-UPDATE-PAYMENTS-DUE.spec.ts`
- Notes: Manual: TC_BPAYDUE_YEAR_01. LIVE: Payments Due filters by year and quarter, not by "Last 7 Days" as the manual case says (OQ-BD-1).

### TC-DUE-03-PENDING-BAR-MATCHES-PAYABLES-PENDING-INVOICES — The PENDING Overdue + Current amount of the chart equals the amount of the PENDING invoices in Payables
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-DUE-03-PENDING-BAR-MATCHES-PAYABLES-PENDING-INVOICES.spec.ts`
- Notes: Manual: TC_BPAYDUE_SUM_01.

### TC-DUE-04-ALL-DETAILS-OPENS-THE-PAYMENTS-LIST — All Details on Payments Due opens the full payments list (Payables)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-DUE-04-ALL-DETAILS-OPENS-THE-PAYMENTS-LIST.spec.ts`
- Notes: Manual: TC_BPAYDUE_DETAILS_01.

### TC-DUE-05-SUPPLIER-FILTER-SCOPES-PAYMENTS-DUE — Choosing a supplier on Payments Due asks the service for that supplier only and the chart stays drawn
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-DUE-05-SUPPLIER-FILTER-SCOPES-PAYMENTS-DUE.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-E2E-01-DASHBOARD-TO-PAYABLES-BULK-UPLOAD-AND-BACK — From the Dashboard open Pay invoices, Pay Invoices in Bulk, go Back to Payables and return to the Dashboard
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-E2E-01-DASHBOARD-TO-PAYABLES-BULK-UPLOAD-AND-BACK.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-E2E-02-ALL-DETAILS-TO-AN-INVOICE-AND-BACK-TO-THE-DASHBOARD — From Invoice Settled use All Details, find an invoice in Payables and return to the Dashboard
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-E2E-02-ALL-DETAILS-TO-AN-INVOICE-AND-BACK-TO-THE-DASHBOARD.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-E2E-03-SUPPLIER-FILTER-THEN-SUPPLIERS-PAGE-AND-BACK — Choose a supplier in the Invoice Aging block, open the Suppliers page for it and return to the Dashboard
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-E2E-03-SUPPLIER-FILTER-THEN-SUPPLIERS-PAGE-AND-BACK.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN — Opening the Dashboard or Payables without being signed in goes to the login page
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-HOME-01-DASHBOARD-SHOWS-ALL-NINE-BLOCKS — The Dashboard shows Today’s Activity, the Stats table and the seven chart blocks, all drawn, without a page error
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-01-DASHBOARD-SHOWS-ALL-NINE-BLOCKS.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-HOME-02-VIEW-CARD-DETAILS-OPENS-PAYMENT-METHODS — VIEW CARD DETAILS on the banner opens the Payment Methods page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-02-VIEW-CARD-DETAILS-OPENS-PAYMENT-METHODS.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-HOME-03-PENDING-CARD-TOTAL-MATCHES-THE-SERVICE-EXACTLY — The exact Pending Amount till Date total of the service equals its Over Due + Within Due parts
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-03-PENDING-CARD-TOTAL-MATCHES-THE-SERVICE-EXACTLY.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-HOME-04-PILL-LISTS-OFFER-THE-DOCUMENTED-CHOICES — The filter lists hold the documented choices (status, reason, relationship manager, year, quarter)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-04-PILL-LISTS-OFFER-THE-DOCUMENTED-CHOICES.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-HOME-05-SUPPLIER-FILTER-LISTS-EVERY-SUPPLIER-OF-THE-SUPPLIERS-PAGE — The supplier filter of the charts lists the same suppliers as the Suppliers page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-05-SUPPLIER-FILTER-LISTS-EVERY-SUPPLIER-OF-THE-SUPPLIERS-PAGE.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-HOME-06-NOTIFICATION-BELL-SHOWS-A-BADGE-AND-OPENS-A-PANEL — The notification bell shows a count badge and opens a notification panel that closes with Esc
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-06-NOTIFICATION-BELL-SHOWS-A-BADGE-AND-OPENS-A-PANEL.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-HOME-07-RELOAD-REDRAWS-EVERY-BLOCK-WITHOUT-ERRORS — Reloading the Dashboard draws all nine blocks again with no page error
- Priority: Low
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-07-RELOAD-REDRAWS-EVERY-BLOCK-WITHOUT-ERRORS.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-HOME-08-CURRENCY-SHOWS-AED-AND-STAYS-AFTER-RELOAD — The currency selector in the header shows AED and still shows AED after a reload
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-HOME-08-CURRENCY-SHOWS-AED-AND-STAYS-AFTER-RELOAD.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-NAV-01-DASHBOARD-SUB-ITEMS-GO-TO-THEIR-BLOCK — Each Dashboard sub-item in the side menu takes the buyer to its block
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-NAV-01-DASHBOARD-SUB-ITEMS-GO-TO-THEIR-BLOCK.spec.ts`
- Notes: Manual: TC_BDASH_NAV_01. The side menu does not mark the chosen sub-item (only "Dashboard" is active), so the highlight part of the manual case cannot be checked.

### TC-PAID-01-INVOICE-SETTLED-CHART-IS-DRAWN — The Invoice Settled trend chart is drawn with data for the current period
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAID-01-INVOICE-SETTLED-CHART-IS-DRAWN.spec.ts`
- Notes: Manual: TC_BPAID_TREND_01. LIVE: the block is titled "Invoice Settled (Last 7 Days)" and returns the current month only; the manual case expects "Last 1 Year" with 12 months (OQ-BD-3). The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it.

### TC-PAID-02-RELATIONSHIP-MANAGER-FILTER-SCOPES-THE-PENDING-CHART — Choosing a Relationship Manager changes the Invoice Pending block to that manager
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAID-02-RELATIONSHIP-MANAGER-FILTER-SCOPES-THE-PENDING-CHART.spec.ts`
- Notes: Manual: TC_BPAID_RM_01. LIVE: the Relationship Manager filter is in the Invoice Pending and Spend Analysis blocks, not in the Amount Paid block as the manual case says.

### TC-PAID-03-RELATIONSHIP-MANAGER-WITHOUT-INVOICES-SHOWS-AN-EMPTY-CHART — A Relationship Manager with no invoices gives an empty chart and no error
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAID-03-RELATIONSHIP-MANAGER-WITHOUT-INVOICES-SHOWS-AN-EMPTY-CHART.spec.ts`
- Notes: Manual: TC_BPAID_RM_02.

### TC-PAID-04-PERIOD-CURRENT-OVERDUE-TOTAL-TABLE — The Period / Current / Overdue / Total (Current+Overdue) table is consistent
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-PAID-04-PERIOD-CURRENT-OVERDUE-TOTAL-TABLE.spec.ts`
- Notes: Manual: TC_BPAID_TABLE_01.

### TC-PAID-05-ALL-DETAILS-OPENS-THE-INVOICE-LIST — All Details on the Invoice Settled block opens the full invoice list (Payables)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAID-05-ALL-DETAILS-OPENS-THE-INVOICE-LIST.spec.ts`
- Notes: Manual: TC_BPAID_DETAILS_01. LIVE: the link opens the whole Payables grid (all statuses), not a list of settled invoices only.

### TC-PAID-06-SUPPLIER-FILTER-SCOPES-INVOICE-SETTLED — Choosing a supplier on Invoice Settled asks the service for that supplier only and the chart stays drawn
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAID-06-SUPPLIER-FILTER-SCOPES-INVOICE-SETTLED.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-PAY-01-SEVEN-SUMMARY-TILES-MATCH-THE-DATA — The seven Payables tiles show the counts and amounts of the data
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-01-SEVEN-SUMMARY-TILES-MATCH-THE-DATA.spec.ts`
- Notes: Manual: TC_PAY_TILES_01.

### TC-PAY-02-LIVE-SEARCH-FILTERS-THE-GRID — Typing in the filter box narrows the grid and updates "Showing x to y of z"
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-02-LIVE-SEARCH-FILTERS-THE-GRID.spec.ts`
- Notes: Manual: TC_PAY_SEARCH_01. VERIFIED 2026-10-21 on the supplier detail grid (same grid component): the rows narrow but "Showing ... of N" keeps the old total (KI-AS-008). Checked here for Payables.

### TC-PAY-03-SEARCH-WITH-NO-MATCH-SHOWS-AN-EMPTY-GRID — A value that matches nothing leaves an empty grid and no error
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-03-SEARCH-WITH-NO-MATCH-SHOWS-AN-EMPTY-GRID.spec.ts`
- Notes: Manual: TC_PAY_SEARCH_02.

### TC-PAY-04-CONTEXT-FILTER-CHANGES-THE-DEFAULT-GRID — The context filter ("Invoices Generated in last 7 days" / "Upcoming Payments") changes the grid and the tiles
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-PAY-04-CONTEXT-FILTER-CHANGES-THE-DEFAULT-GRID.spec.ts`
- Notes: Manual: TC_PAY_CTXFILTER_01.

### TC-PAY-05-GRID-HAS-THE-DOCUMENTED-COLUMNS-AND-SCROLLS-SIDEWAYS — The grid has the 17 documented columns in order and can be scrolled sideways
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-05-GRID-HAS-THE-DOCUMENTED-COLUMNS-AND-SCROLLS-SIDEWAYS.spec.ts`
- Notes: Manual: TC_PAY_COLS_01.

### TC-PAY-06-DUE-AMOUNT-EQUALS-AMOUNT-MINUS-SETTLED — For paid, partly paid and pending invoices Due Amount = Invoice Amount - Settled Amount (no credit note on any row)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-06-DUE-AMOUNT-EQUALS-AMOUNT-MINUS-SETTLED.spec.ts`
- Notes: Manual: TC_PAY_DUEAMT_01.

### TC-PAY-07-STATUS-BADGES-SHOW-TEXT-AND-COLOUR — PAID is shown in green and REJECTED in red
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-07-STATUS-BADGES-SHOW-TEXT-AND-COLOUR.spec.ts`
- Notes: Manual: TC_PAY_STATUS_01.

### TC-PAY-08-PAGINATION-AND-PAGE-SIZE-WORK — Page 2 shows rows 11 to 20 and choosing 50 per page shows 50 rows and updates the label
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-08-PAGINATION-AND-PAGE-SIZE-WORK.spec.ts`
- Notes: Manual: TC_PAY_PAGINATION_01.

### TC-PAY-09-EXPORT-RESPECTS-THE-ACTIVE-FILTER — Exporting the grid gives only the filtered and searched records
- Priority: Low
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-PAY-09-EXPORT-RESPECTS-THE-ACTIVE-FILTER.spec.ts`
- Notes: Manual: TC_PAY_EXPORT_01.

### TC-PAY-10-AMOUNTS-AND-DATES-ARE-WRITTEN-CONSISTENTLY — Amounts have two decimals with thousands separators and dates are written DD-Mon-YYYY in every shown row
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-10-AMOUNTS-AND-DATES-ARE-WRITTEN-CONSISTENTLY.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-PAY-11-SCRIPT-AND-SQL-IN-THE-FILTER-ARE-HARMLESS — Script text and SQL text typed in the Payables filter find nothing, raise no pop-up and the list comes back
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-11-SCRIPT-AND-SQL-IN-THE-FILTER-ARE-HARMLESS.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-PAY-12-ROW-CHECKBOXES-AND-THE-HEADER-CHECKBOX-SELECT-ROWS — A row checkbox selects that row only and the header checkbox selects and clears every row of the page
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-12-ROW-CHECKBOXES-AND-THE-HEADER-CHECKBOX-SELECT-ROWS.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case). Nothing is paid: only the tick boxes are used.

### TC-PAY-13-SORTING-BY-INVOICE-AMOUNT-ORDERS-THE-ROWS — Clicking the Invoice Amount heading orders the shown rows and a second click reverses the order
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-13-SORTING-BY-INVOICE-AMOUNT-ORDERS-THE-ROWS.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-PAY-14-FIRST-LAST-PREVIOUS-AND-NEXT-PAGE-BUTTONS-WORK — The first, previous, next and last page buttons move through the grid and the "Showing" label follows
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-14-FIRST-LAST-PREVIOUS-AND-NEXT-PAGE-BUTTONS-WORK.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-PAY-15-ACTION-BUTTON-OF-A-ROW-OPENS-SOMETHING — The Action button at the end of a row opens the invoice (a new tab, a pop-up or a page) and nothing is changed
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-15-ACTION-BUTTON-OF-A-ROW-OPENS-SOMETHING.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-PAY-16-EXPORT-TO-EXCEL-DOWNLOADS-A-FILE — Export to Excel downloads an .xlsx file with content, also after a search is typed
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-16-EXPORT-TO-EXCEL-DOWNLOADS-A-FILE.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case). The file is only downloaded; its rows are not read (no spreadsheet reader in the suite).

### TC-PAY-17-EXPORT-TO-PDF-DOWNLOADS-A-FILE — Export to PDF downloads a .pdf file with content
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PAY-17-EXPORT-TO-PDF-DOWNLOADS-A-FILE.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-PND-01-PENDING-AMOUNT-BREAKDOWN-ADDS-UP — In "Pending Amount till Date" Over Due + Within Due and Within Threshold + After Threshold each equal the Total
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PND-01-PENDING-AMOUNT-BREAKDOWN-ADDS-UP.spec.ts`
- Notes: Manual: TC_BDASH_PEND_01.

### TC-PNDG-01-INVOICE-PENDING-CHART-MATCHES-PAYABLES-OUTSTANDING — The Invoice Pending figures (count and amount) match the Outstanding Invoices tile and Pending Amount of Payables
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-PNDG-01-INVOICE-PENDING-CHART-MATCHES-PAYABLES-OUTSTANDING.spec.ts`
- Notes: Manual: TC_BPEND_TREND_01. VERIFIED 2026-10-21: Dashboard Invoice Pending says 89 invoices and 83,029,178.13; Payables says 85 and 83,028,108.13.

### TC-REJ-01-REASONS-DONUT-DATA-ADDS-UP — The withdrawal/rejection reasons list the documented reasons and their counts and amounts add up to the rejected + withdrawn + disputed totals
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-REJ-01-REASONS-DONUT-DATA-ADDS-UP.spec.ts`
- Notes: Manual: TC_BREJ_DONUT_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it.

### TC-REJ-02-SUPPLIER-FILTER-SCOPES-THE-REASONS — Choosing a supplier in the Reject/Withdrawn block asks the service for that supplier only
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-REJ-02-SUPPLIER-FILTER-SCOPES-THE-REASONS.spec.ts`
- Notes: Manual: TC_BREJ_FILTER_01.

### TC-REJ-03-SUPPLIER-WITHOUT-REJECTIONS-SHOWS-AN-EMPTY-CHART — A supplier with no withdrawn or rejected invoices gives an empty chart and no error
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-REJ-03-SUPPLIER-WITHOUT-REJECTIONS-SHOWS-AN-EMPTY-CHART.spec.ts`
- Notes: Manual: TC_BREJ_FILTER_02.

### TC-REJ-04-DAYS-OVERDUE-BUCKETS-ADD-UP — The four Days Overdue buckets (1-30, 31-60, 61-90, 91+) add up to the overdue pending total
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-REJ-04-DAYS-OVERDUE-BUCKETS-ADD-UP.spec.ts`
- Notes: Manual: TC_BREJ_BAR_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. The chart is filtered to the status PENDING, so it is compared with the PENDING overdue total, not with the withdrawn/rejected donut.

### TC-RESP-01-DASHBOARD-AND-PAYABLES-FIT-A-PHONE-SCREEN — On a 390 x 844 screen the Dashboard and Payables do not scroll sideways
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-RESP-01-DASHBOARD-AND-PAYABLES-FIT-A-PHONE-SCREEN.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-SPD-01-AVERAGE-PAY-DAYS-MATCH-THE-INVOICE-DATA — Avg Pay Days equals the total paid days divided by the number of settled invoices; the threshold and agreed days are consistent
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-SPD-01-AVERAGE-PAY-DAYS-MATCH-THE-INVOICE-DATA.spec.ts`
- Notes: Manual: TC_BSPEND_METRICS_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. The manual example values (2.84, 10, 10.83) belong to other data.

### TC-SPD-02-SETTLED-AMOUNT-IS-BEFORE-PLUS-AFTER-DUE — Settled Amount equals Settled Before Due plus Settled After Due
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-SPD-02-SETTLED-AMOUNT-IS-BEFORE-PLUS-AFTER-DUE.spec.ts`
- Notes: Manual: TC_BSPEND_SETTLED_01.

### TC-SPD-03-YEAR-FILTER-UPDATES-SPEND-ANALYSIS — Choosing a year on Spend Analysis updates the filter and the chart stays drawn
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-SPD-03-YEAR-FILTER-UPDATES-SPEND-ANALYSIS.spec.ts`
- Notes: Manual: TC_BSPEND_YEAR_01. The data holds one year (2026), so "Last 1 Year" and "All Years" of the manual case are the same view here.

### TC-SPD-04-ALL-DETAILS-OPENS-THE-SPEND-BREAKDOWN — All Details on Spend Analysis opens the full spend breakdown
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-SPD-04-ALL-DETAILS-OPENS-THE-SPEND-BREAKDOWN.spec.ts`
- Notes: Manual: TC_BSPEND_DETAILS_01.

### TC-SPD-05-SUPPLIER-FILTER-SCOPES-SPEND-ANALYSIS — Choosing a supplier on Spend Analysis asks the service for that supplier only and the chart stays drawn
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-SPD-05-SUPPLIER-FILTER-SCOPES-SPEND-ANALYSIS.spec.ts`
- Notes: Page-level gap review 2026-10-22 (no manual case).

### TC-STA-01-STATS-TABLE-HAS-CURRENT-PREVIOUS-AND-COMPARISON-ROWS — The Stats table shows Current Period, Previous Period and Comparison rows under the eight documented columns, for consecutive 7-day periods
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-STA-01-STATS-TABLE-HAS-CURRENT-PREVIOUS-AND-COMPARISON-ROWS.spec.ts`
- Notes: Manual: TC_BDASH_STATS_01.

### TC-STA-02-PERIOD-SELECTOR-UPDATES-THE-STATS-AND-CHARTS — Changing the period (Last 7 Days / Last 1 Year / All Years) updates the Stats table and both distribution charts
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-STA-02-PERIOD-SELECTOR-UPDATES-THE-STATS-AND-CHARTS.spec.ts`
- Notes: Manual: TC_BDASH_STATS_02.

### TC-STA-03-COMPARISON-PERCENT-AND-ARROW-MATCH-THE-FIGURES — In every column the Comparison percentage equals the change between the periods and the arrow shows its direction
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-STA-03-COMPARISON-PERCENT-AND-ARROW-MATCH-THE-FIGURES.spec.ts`
- Notes: Manual: TC_BDASH_STATS_03. LIVE: the percentage is shown without a minus sign (a fall of 25,500 to 0 reads "100.00%" with a down arrow); the manual example shows "-87.59%".

### TC-STA-04-PERIOD-WITHOUT-INVOICES-SHOWS-ZEROS-AND-NO-PLACEHOLDER-DATE — A period with no invoices shows 0 everywhere, 0.00% in the comparison and no 1970 placeholder date
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-STA-04-PERIOD-WITHOUT-INVOICES-SHOWS-ZEROS-AND-NO-PLACEHOLDER-DATE.spec.ts`
- Notes: Manual: TC_BDASH_STATS_04. The page part answers the statistics request with zeros locally; the service part asks the real service for an old, empty period.

### TC-SUP-01-SUPPLIERS-MENU-OPENS-THE-SUPPLIER-LIST — The Suppliers menu item opens the Suppliers page with the buyer’s connected suppliers
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-SUP-01-SUPPLIERS-MENU-OPENS-THE-SUPPLIER-LIST.spec.ts`
- Notes: Manual: TC_SUP_NAV_01.

### TC-SUP-02-NO-CONNECTED-SUPPLIERS-SHOWS-AN-EMPTY-STATE — A buyer with no connected suppliers sees an empty-state message instead of a broken page
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-SUP-02-NO-CONNECTED-SUPPLIERS-SHOWS-AN-EMPTY-STATE.spec.ts`
- Notes: Manual: TC_SUP_NAV_02. The supplier list is answered empty locally (the account has 6 suppliers); nothing is written.

### TC-TIL-01-TODAYS-ACTIVITY-TILES-MATCH-THE-SERVICE — The four Today’s Activity tiles show non-negative values equal to what the statistics service returns for today
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-TIL-01-TODAYS-ACTIVITY-TILES-MATCH-THE-SERVICE.spec.ts`
- Notes: Manual: TC_BDASH_TILES_01. Today the account has no activity, so every value is 0; the service mapping of the Credit Note tile (totalAmountDiscounted) is an assumption.

### TC-TIL-02-TILES-SHOW-ZERO-WHEN-THERE-IS-NO-ACTIVITY — With no activity all four tiles show 0 and the layout stays intact
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-TIL-02-TILES-SHOW-ZERO-WHEN-THERE-IS-NO-ACTIVITY.spec.ts`
- Notes: Manual: TC_BDASH_TILES_02. The statistics answer is changed locally (every number 0); nothing is written.

### TC-UPL-01-BULK-PAYMENT-UPLOAD-PAGE-OPENS — Pay Invoices in Bulk opens the Upload Payment File page that takes one CSV file
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-01-BULK-PAYMENT-UPLOAD-PAGE-OPENS.spec.ts`
- Notes: Manual: TC_PAY_UPLOAD_01. LIVE: the manual text says "Upload Payment ++" at the bottom-left of the grid; the flow is the side-menu item "Pay Invoices in Bulk".

### TC-UPL-02-SAMPLE-PAYMENT-CSV-CAN-BE-DOWNLOADED — The sample payment CSV downloads and has a header row (the sample holds the header only)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-02-SAMPLE-PAYMENT-CSV-CAN-BE-DOWNLOADED.spec.ts`
- Notes: Manual: TC_PAY_UPLOAD_02. Only a file is downloaded; nothing is sent.

### TC-UPL-03-FULLY-VALID-PAYMENT-FILE-PROCESSES-ALL-ROWS — A fully valid payment file processes every row and updates the invoices
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-UPL-03-FULLY-VALID-PAYMENT-FILE-PROCESSES-ALL-ROWS.spec.ts`
- Notes: Manual: TC_PAY_UPLOAD_03.

### TC-UPL-04-INVALID-INVOICE-NUMBERS-GIVE-A-FAILED-RECORDS-FILE — Invalid invoice numbers are returned in a downloadable Failed Records file with a reason
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/Not Executed/BD-UPL-04-INVALID-INVOICE-NUMBERS-GIVE-A-FAILED-RECORDS-FILE.spec.ts`
- Notes: Manual: TC_PAY_UPLOAD_04.

### TC-UPL-05-UNSUPPORTED-FILE-FORMAT-IS-REJECTED — A .txt file is refused with a message naming the allowed format and nothing is sent
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-05-UNSUPPORTED-FILE-FORMAT-IS-REJECTED.spec.ts`
- Notes: Manual: TC_PAY_UPLOAD_05. Every data-changing request is blocked by the script, so nothing can be uploaded.

### TC-UPL-06-EMPTY-PAYMENT-TEMPLATE-IS-HANDLED — A CSV with a header row and no data rows is scanned as safe and accepted, and nothing is sent except the scan
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-06-EMPTY-PAYMENT-TEMPLATE-IS-HANDLED.spec.ts`
- Notes: Manual: TC_PAY_UPLOAD_06. LIVE: a CSV with the header row and no data rows passes the malware scan and Generate Payment File becomes enabled; any message about an empty file can only come after Generate (real processing), which is never pressed (owner decision 2026-10-21: no real uploads).

### TC-UPL-07-BACK-TO-PAYABLES-RETURNS-TO-THE-GRID — Back to Payables on the upload page returns to the Payables grid
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-07-BACK-TO-PAYABLES-RETURNS-TO-THE-GRID.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21).

### TC-UPL-08-GENERATE-WITHOUT-A-FILE-IS-REFUSED — Generate Payment File stays disabled with no file chosen and sends nothing
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-08-GENERATE-WITHOUT-A-FILE-IS-REFUSED.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21). Every data-changing request is blocked by the script.

### TC-UPL-09-FILE-OVER-10-MB-IS-REFUSED — A CSV above the 10 MB limit is refused with a message and nothing is sent
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-UPL-09-FILE-OVER-10-MB-IS-REFUSED.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21). Every data-changing request is blocked by the script.

### TC-X-01-DASHBOARD-PENDING-TOTAL-EQUALS-THE-PAYABLES-GRID — The Dashboard pending total equals the sum of the Due Amount column of Payables to the cent
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-X-01-DASHBOARD-PENDING-TOTAL-EQUALS-THE-PAYABLES-GRID.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: Dashboard 83,029,178.13, Payables summary 83,028,108.13, sum of the grid 83,027,908.13 (the Dashboard counts 1,203 invoices, Payables 1,201).

### TC-X-02-PAYABLES-SUMMARY-PENDING-EQUALS-THE-GRID-SUM — The Pending Amount of the Payables summary equals the sum of the Due Amount column to the cent
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Dashboard/BD-X-02-PAYABLES-SUMMARY-PENDING-EQUALS-THE-GRID-SUM.spec.ts`
- Notes: Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: the summary is 200.00 higher than the grid sum, exactly the disputed amount (two DISPUTED invoices of 100.00), so the disputed amount looks counted twice.

## Traceability: manual case to script (tab "Buyer Dashboard", 76 cases)
| Manual case | Description | Script(s) |
|---|---|---|
| TC_BDASH_BANNER_01 | Verify the payment-method verification banner displays for an unverified buyer | BD-BAN-01 |
| TC_BDASH_BANNER_02 | Verify clicking 'Click to add a card & complete setup' opens the card/payment setup flow | BD-BAN-02 |
| TC_BDASH_BANNER_03 | Verify the banner is not shown once payment method verification is complete | BD-BAN-03 |
| TC_BDASH_BANNER_04 | Negative: Verify the penny transaction amount is auto-refunded within 24 hours as stated | BD-BAN-04 |
| TC_BDASH_TILES_01 | Verify Today's Activity tiles (Paid Amount, Invoice Withdrawn, Invoice Rejected, Credit Note) d | BD-TIL-01 |
| TC_BDASH_TILES_02 | Negative: Verify tiles show 0 gracefully when there is no activity for the day | BD-TIL-02 |
| TC_BDASH_PEND_01 | Verify 'Pending Amount till Date' breakdown sums correctly | BD-PND-01 |
| TC_BDASH_STATS_01 | Verify Dashboard Overview stats table shows Current Period, Previous Period, and Comparison row | BD-STA-01 |
| TC_BDASH_STATS_02 | Verify the period selector (e.g. Last 7 Days / Last 1 Year / All Years) updates the Stats table | BD-STA-02 |
| TC_BDASH_STATS_03 | Verify Comparison between Periods percentage and directional arrow are calculated correctly | BD-STA-03 |
| TC_BDASH_STATS_04 | Negative: Verify Stats table handles a period with zero invoices gracefully | BD-STA-04 |
| TC_BDASH_CHART_01 | Verify Payment Amount Distribution chart categories sum to the correct total | BD-CHT-01 |
| TC_BDASH_CHART_02 | Verify Invoice Count Distribution donut legend counts match the Payables grid status counts | BD-CHT-02 |
| TC_BDASH_NAV_01 | Verify all left-nav Dashboard sub-items (Invoice Distribution, Reject/Withdrawn, Invoice Aging, | BD-NAV-01 |
| TC_BREJ_DONUT_01 | Verify the withdrawal/rejection reasons donut chart lists all reasons with correct Total Amount | BD-REJ-01 |
| TC_BREJ_FILTER_01 | Verify the supplier filter (ALL SUPPLIERS / specific supplier) scopes the donut and aging bar c | BD-REJ-02 |
| TC_BREJ_FILTER_02 | Negative: Verify selecting a supplier with zero withdrawn/rejected invoices shows an empty-stat | BD-REJ-03 |
| TC_BREJ_BAR_01 | Verify the Days Overdue bar chart buckets (1-30, 31-60, 61-90, 91+) sum to the correct totals | BD-REJ-04 |
| TC_BAGE_INTERVAL_01 | Verify changing 'Aging Interval in Days' recalculates the bucket boundaries | BD-AGE-01 |
| TC_BAGE_INTERVAL_02 | Verify changing 'Number of Intervals' adds/removes buckets correctly | BD-AGE-02 |
| TC_BAGE_INTERVAL_03 | Negative: Verify entering an invalid Aging Interval (0 or negative) is rejected | BD-AGE-03 |
| TC_BAGE_INTERVAL_04 | Negative: Verify entering a non-numeric value in 'Number of Intervals' is rejected | BD-AGE-04 |
| TC_BAGE_BAR_01 | Verify the aging bar chart's Total Amount and Invoice Count axes scale correctly for large valu | BD-AGE-05 |
| TC_BAGE_FILTER_01 | Verify the supplier filter on Invoice Aging behaves consistently with Reject/Withdrawn | BD-AGE-06 |
| TC_BPAID_TREND_01 | Verify the 'Invoice Settled (Last 1 Year)' monthly trend chart shows 12 months of data | BD-PAID-01 |
| TC_BPAID_RM_01 | Verify the Relationship Manager filter scopes the trend chart to that manager's invoices | BD-PAID-02 |
| TC_BPAID_RM_02 | Negative: Verify selecting a Relationship Manager with no settled invoices shows an empty chart | BD-PAID-03 |
| TC_BPAID_TABLE_01 | Verify Period / Current / Overdue / Total (Current+Overdue) table values are internally consist | BD-PAID-04 |
| TC_BPAID_DETAILS_01 | Verify 'All Details >' link navigates to the full underlying settled-invoice list | BD-PAID-05 |
| TC_BPEND_TREND_01 | Verify the Invoice Pending trend chart reflects only unpaid/outstanding invoices | BD-PNDG-01 |
| TC_BSPEND_METRICS_01 | Verify Avg Pay Days, Avg Threshold Days, and Agreed Pay Days values are calculated correctly | BD-SPD-01 |
| TC_BSPEND_SETTLED_01 | Verify Settled Amount = Settled Before Due + Settled After Due | BD-SPD-02 |
| TC_BSPEND_YEAR_01 | Verify the year filter (e.g. Last 1 Year) updates all Spend Analysis metrics and charts | BD-SPD-03 |
| TC_BSPEND_DETAILS_01 | Verify 'All Details >' link opens the full spend breakdown | BD-SPD-04 |
| TC_BPAYDUE_STACK_01 | Verify the Payments Due stacked bar chart shows all 6 status×aging categories | BD-DUE-01 |
| TC_BPAYDUE_YEAR_01 | Verify the year filter (e.g. ALL YEARS / Last 7 Days) updates the Payments Due chart | BD-DUE-02 |
| TC_BPAYDUE_SUM_01 | Verify stacked bar totals per status match the Payables grid's corresponding status counts/amou | BD-DUE-03 |
| TC_BPAYDUE_DETAILS_01 | Verify 'All Details >' link opens the full payments-due breakdown | BD-DUE-04 |
| TC_PAY_TILES_01 | Verify all 7 summary tiles display accurate counts/amounts | BD-PAY-01 |
| TC_PAY_SEARCH_01 | Verify live search filters the grid as the user types | BD-PAY-02 |
| TC_PAY_SEARCH_02 | Negative: Verify search with no matches shows an empty grid gracefully | BD-PAY-03 |
| TC_PAY_CTXFILTER_01 | Verify the context filter (e.g. 'Filter Based on Invoices Generated in last 7 days' / 'Filter B | BD-PAY-04 |
| TC_PAY_COLS_01 | Verify all documented grid columns are present and horizontally scrollable | BD-PAY-05 |
| TC_PAY_DUEAMT_01 | Verify Due Amount = Amount - Settled Amount - Credit Note for each row | BD-PAY-06 |
| TC_PAY_STATUS_01 | Verify Payment Status badges render with correct text/color for PAID and REJECTED | BD-PAY-07 |
| TC_PAY_UPLOAD_01 | Verify 'Upload Payment ++' opens the bulk payment upload flow | BD-UPL-01 |
| TC_PAY_UPLOAD_02 | Verify a sample 'Payment File template' can be downloaded for correct formatting | BD-UPL-02 |
| TC_PAY_UPLOAD_03 | Verify uploading a fully valid payment file processes all rows successfully | BD-UPL-03 |
| TC_PAY_UPLOAD_04 | Negative: Verify a payment file with invalid/mismatched invoice numbers produces a Failed Recor | BD-UPL-04 |
| TC_PAY_UPLOAD_05 | Negative: Verify uploading an unsupported file format is rejected | BD-UPL-05 |
| TC_PAY_UPLOAD_06 | Negative: Verify uploading an empty payment template (no data rows) is handled gracefully | BD-UPL-06 |
| TC_PAY_PAGINATION_01 | Verify pagination controls and page-size dropdown function correctly | BD-PAY-08 |
| TC_PAY_EXPORT_01 | Verify the grid respects the active context filter and search when exporting (if export is avai | BD-PAY-09 |
| TC_CALC_DUEAMT_01 | Verify Due Amount = Amount − Settled Amount − Credit Note for every row | BD-CAL-01 |
| TC_CALC_DUEAMT_02 | Negative: Verify Due Amount never goes negative even if Settled Amount + Credit Note exceeds Am | BD-CAL-02 |
| TC_CALC_TILE_PENDING_01 | Verify 'Pending Amount' tile equals the sum of Due Amount across all outstanding invoices | BD-CAL-03 |
| TC_CALC_TILE_RECEIVED_01 | Verify 'Amount Received' tile equals the sum of Settled Amount across all invoices in scope | BD-CAL-04 |
| TC_CALC_TILE_COUNTS_01 | Verify Invoices Settled + Partially Settled + Offline Settled + Outstanding = total invoice cou | BD-CAL-05 |
| TC_CALC_PERIOD_ROLLFWD_01 | Verify Closing Payable Balance = Opening Payable Balance + New Invoices − Invoice Paid − Invoic | BD-CAL-06 |
| TC_CALC_PERIOD_ROLLFWD_02 | Verify the Previous Period's Closing Payable Balance equals the Current Period's Opening Payabl | BD-CAL-07 |
| TC_CALC_COMPARISON_PCT_01 | Verify Comparison-between-Periods percentage = (Current − Previous) / Previous × 100 | BD-CAL-08 |
| TC_CALC_COMPARISON_PCT_02 | Negative: Verify Comparison percentage handles a Previous Period value of zero (division-by-zer | BD-CAL-09 |
| TC_CALC_COMPARISON_PCT_03 | Negative: Verify Comparison percentage when both Current and Previous are zero | BD-CAL-10 |
| TC_CALC_AGING_SUM_01 | Verify the sum of Total Amount across all aging buckets (1-30, 31-60, 61-90, 91+) equals the ov | BD-CAL-11 |
| TC_CALC_AGING_SUM_02 | Verify the sum of Invoice Count across all aging buckets equals the 'Overdue Invoices' tile on  | BD-CAL-12 |
| TC_CALC_DONUT_SUM_01 | Verify Invoice Count Distribution donut (Outstanding + Settled + Withdrawn + Rejected) equals t | BD-CAL-13 |
| TC_CALC_BARCHART_SUM_01 | Verify Payment Amount Distribution bar total (Invoice to be Paid + Paid + Paid Offline + Credit | BD-CAL-14 |
| TC_CALC_STACKEDBAR_SUM_01 | Verify Payments Due stacked bar (PENDING + PARTIALLY PAID + DISPUTED, Overdue+Current each) sum | BD-CAL-15 |
| TC_CALC_AVGPAYDAYS_01 | Verify Avg Pay Days = average of Invoice Paid Days across all settled invoices in the period | BD-CAL-16 |
| TC_CALC_AVGPAYDAYS_02 | Negative: Verify Avg Pay Days handles a period with zero settled invoices without dividing by z | BD-CAL-17 |
| TC_CALC_SETTLEDSPLIT_01 | Verify Settled Amount = Settled Before Due + Settled After Due exactly | BD-CAL-18 |
| TC_CALC_CURROVERDUE_01 | Verify Total (Current+Overdue) = Current + Overdue for each period row | BD-CAL-19 |
| TC_CALC_CURRENCY_ROUND_01 | Verify large amounts are abbreviated (K/M) consistently and accurately across tiles and charts | BD-CAL-20 |
| TC_CALC_CURRENCY_ROUND_02 | Negative: Verify a value just below a threshold (e.g. 999,999) does not incorrectly round up to | BD-CAL-21 |
| TC_SUP_NAV_01 | Verify the 'Suppliers' menu item navigates to a Suppliers list page | BD-SUP-01 |
| TC_SUP_NAV_02 | Negative: Verify Suppliers page shows an empty state gracefully if no suppliers are connected | BD-SUP-02 |

Scripts with no manual case (live-UI review 2026-10-21 and page-level gap review 2026-10-22): BD-AGE-07, BD-AGE-08, BD-AGE-09, BD-API-01, BD-API-02, BD-DUE-05, BD-E2E-01, BD-E2E-02, BD-E2E-03, BD-GUARD-01, BD-HOME-01, BD-HOME-02, BD-HOME-03, BD-HOME-04, BD-HOME-05, BD-HOME-06, BD-HOME-07, BD-HOME-08, BD-PAID-06, BD-PAY-10, BD-PAY-11, BD-PAY-12, BD-PAY-13, BD-PAY-14, BD-PAY-15, BD-PAY-16, BD-PAY-17, BD-RESP-01, BD-SPD-05, BD-UPL-07, BD-UPL-08, BD-UPL-09, BD-X-01, BD-X-02.
