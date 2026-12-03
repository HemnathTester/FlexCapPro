# Buyer Dashboard — Locator Map

Captured from the live UAT screens 2026-10-21/22 (Buyer MILTON BUYERS DUBAI). Routes: `/freightForwarders/dashboard`, `/freightForwarders/payables`, `/freightForwarders/uploadFile`, `/freightForwarders/clients`, `/freightForwarders/transaction`.

## Dashboard
| Element | Locator |
|---|---|
| Blocks | `#todaysActivity`, `#statistics` (table `table.stats-table`), `#paymentDue`, `#invoiceSettled`, `#invoicePending`, `#invoiceAgingByDays`, `#creditReview` (Spend Analysis), reject and distribution blocks |
| Pill filters | `button.pill-btn` / `.pill-label`, options `.dropdown-menu.show .dropdown-item` |
| Aging boxes | `#invoiceAgingByDays input` (0 = interval, max 3 digits; 1 = number of intervals, 1 digit) |
| All Details link | text "All Details" inside `#paymentDue` and `#invoiceSettled` (an `a` to `/freightForwarders/payables`) |
| Notification bell | `.notification-container` (badge count; dropdown `.dropdown-menu.show`) |
| Currency | button "AED" in the header |
| Banner | text "To enable bulk payments, a penny transaction is required", button "VIEW CARD DETAILS", text "Click to add a card & complete setup" |

## Payables
| Element | Locator |
|---|---|
| Summary tiles | `.custom-metric-card` (seven) |
| Grid | `table` with 19 headers (checkbox, Business Name ... Action); sortable headers have `bh-cursor-pointer` |
| Row checkbox / header checkbox | `table tbody input[type=checkbox]` / the first `input[type=checkbox]` on the page |
| Action button | the last `button` of a row |
| Search | placeholder "Type here the filter value" |
| Page size | `select.entries-dropdown` (10, 20, 50, 100) |
| Paging | `.page-number-btn`, `.page-nav-btn` (first, previous, next, last), label "Showing x to y of z" |
| Export | buttons "Export to Excel", "Export to PDF" |
| Bulk upload | side menu "Pay Invoices in Bulk" |

## Bulk upload page
Text "Upload Payment File", link "Click here to download sample format Payment CSV file", `input[type=file]` (CSV only, 10 MB), button "Generate Payment File" (disabled without a valid file), link "Back to Payables".

## Services used
`POST /auth/invoice/filter` (invoices and invoiceSummary), `GET /auth/dashboard/invoice-statistics/44`, `get-overdue-aging-by-me`, `get-invoice-paid-amount-me`, `graph/upcoming-payments`, `credit-review`, `reason-summary`, `GET /auth/analytics/get-client-summary/44`.
