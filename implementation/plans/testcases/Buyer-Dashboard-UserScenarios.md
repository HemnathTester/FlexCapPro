# Buyer Dashboard — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `Buyer-Dashboard-TestCases.md`).
Everything starts the same way: the Buyer signs in with email and password, types the one-time code and lands on the Dashboard. Nothing in these journeys pays an invoice or uploads a payment file.

## Approach 1 — "What is happening with my payables today?" (the top of the Dashboard)
The Buyer sees the banner about the penny transaction and, below it, Today's Activity tiles (paid, invoices received, rejected and so on) and the Stats table with Current, Previous and comparison rows. The numbers must match the service and each other.
Covered by: BD-API-01, BD-BAN-01, BD-BAN-02, BD-BAN-03, BD-BAN-04, BD-CAL-03, BD-CAL-04, BD-CAL-05, BD-CAL-12, BD-CAL-15, BD-DUE-01, BD-HOME-01, BD-HOME-02, BD-HOME-03, BD-HOME-04, BD-HOME-08, BD-PAY-01, BD-PAY-07, BD-PNDG-01, BD-STA-01, BD-STA-02, BD-STA-03, BD-STA-04, BD-SUP-02, BD-TIL-01, BD-TIL-02.

## Approach 2 — "Show me the charts" (the seven blocks)
Invoice Distribution, Reject/Withdrawn, Invoice Aging, Amount Paid / Invoice Settled, Invoice Pending, Spend Analysis and Payment Due each draw a chart, can be filtered by supplier, relationship manager, year and quarter, and must add up.
Covered by: BD-AGE-01, BD-AGE-02, BD-AGE-03, BD-AGE-04, BD-AGE-05, BD-AGE-06, BD-AGE-07, BD-AGE-08, BD-AGE-09, BD-CAL-01, BD-CAL-02, BD-CAL-03, BD-CAL-04, BD-CAL-05, BD-CAL-06, BD-CAL-07, BD-CAL-08, BD-CAL-09, BD-CAL-10, BD-CAL-11, BD-CAL-12, BD-CAL-13, BD-CAL-14, BD-CAL-15, BD-CAL-16, BD-CAL-17, BD-CAL-18, BD-CAL-19, BD-CAL-20, BD-CAL-21, BD-CHT-01, BD-CHT-02, BD-DUE-01, BD-DUE-02, BD-DUE-03, BD-DUE-04, BD-DUE-05, BD-E2E-03, BD-HOME-05, BD-PAID-01, BD-PAID-02, BD-PAID-03, BD-PAID-04, BD-PAID-05, BD-PAID-06, BD-PAY-06, BD-PAY-08, BD-PAY-14, BD-PND-01, BD-PNDG-01, BD-REJ-01, BD-REJ-02, BD-REJ-03, BD-REJ-04, BD-SPD-01, BD-SPD-02, BD-SPD-03, BD-SPD-04, BD-SPD-05, BD-UPL-01, BD-UPL-05.

## Approach 3 — "Let me look behind a number" (All Details and Payables)
All Details on Payments Due and Invoice Settled should open the list of invoices behind the block (known defect: it opens an empty list). Payables shows seven summary tiles, a grid with 18 columns, a search box, page size and page buttons, tick boxes, sorting, an Action button and Export to Excel / PDF.
Covered by: BD-API-02, BD-CAL-15, BD-CAL-16, BD-CHT-01, BD-DUE-01, BD-DUE-02, BD-DUE-03, BD-DUE-04, BD-DUE-05, BD-E2E-01, BD-E2E-02, BD-HOME-02, BD-PAID-05, BD-PAY-01, BD-PAY-02, BD-PAY-03, BD-PAY-04, BD-PAY-05, BD-PAY-06, BD-PAY-07, BD-PAY-08, BD-PAY-09, BD-PAY-10, BD-PAY-11, BD-PAY-12, BD-PAY-13, BD-PAY-14, BD-PAY-15, BD-PAY-16, BD-PAY-17, BD-PNDG-01, BD-RESP-01, BD-SPD-01, BD-UPL-01, BD-UPL-02, BD-UPL-03, BD-UPL-06, BD-UPL-07, BD-X-01, BD-X-02.

## Approach 4 — "I want to pay many invoices at once" (bulk upload, read only)
From Payables the Buyer opens Pay Invoices in Bulk, downloads the sample CSV (header row only), and sees that Generate Payment File stays disabled until a valid file is chosen; unsupported or oversize files are refused. Nothing is uploaded.
Covered by: BD-E2E-01, BD-UPL-01, BD-UPL-02, BD-UPL-03, BD-UPL-04, BD-UPL-05, BD-UPL-06, BD-UPL-07, BD-UPL-08, BD-UPL-09.

## Approach 5 — "Who are my suppliers?" (Suppliers menu)
The Suppliers menu lists every supplier of the Dashboard filters; with no suppliers the page should explain that (known defect: it stays on a loading bar).
Covered by: BD-AGE-06, BD-CAL-17, BD-DUE-05, BD-E2E-03, BD-HOME-05, BD-PAID-06, BD-REJ-02, BD-REJ-03, BD-SPD-05, BD-SUP-01, BD-SUP-02, BD-UPL-05.

## Approach 6 — "What if something goes wrong?" (errors, reload, signed out)
A failing service must show an error, not zeros; a reload redraws every block; a signed-out visit goes to the login page; the pages fit a phone.
Covered by: BD-API-01, BD-API-02, BD-GUARD-01, BD-HOME-06, BD-HOME-07, BD-HOME-08, BD-NAV-01, BD-PAY-09, BD-RESP-01.

## Not covered (blocked)
BD-BAN-03, BD-BAN-04, BD-CAL-19, BD-PAID-04, BD-PAY-04, BD-PAY-09, BD-SPD-04, BD-STA-02, BD-UPL-03, BD-UPL-04: see the Not Executed folder and the open questions OQ-BD-1..6.
