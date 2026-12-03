# Buyer Payable Page — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `Buyer-Payable-Page-TestCases.md`).
Everything starts the same way: the Buyer signs in with email and password, types the one-time code and opens **Pay invoices** (Payables). **Nothing is paid, rejected or uploaded for processing in these journeys.**

## Approach 1 — "How many invoices do I owe and which are late?" (summary tiles)
The Buyer reads seven tiles (Invoices Settled, Partially Settled, Offline Settled, Outstanding, Overdue, Amount Received, Pending Amount) and clicks one to narrow the grid to that status. The tile numbers should equal the rows they filter to (known defect: they do not for four of the five).
Covered by: BP-S1-COLS-01, BP-S1-GRID-01, BP-S1-GRID-02, BP-S1-GRID-03, BP-S1-SRCH-01, BP-S1-SRCH-02, BP-S1-SRCH-03, BP-S1-SRCH-04, BP-S1-TILE-01, BP-S1-TILE-02, BP-S1-TILE-02, BP-S1-TILE-03, BP-S1-TILE-03, BP-S1-TILE-04, BP-S1-TILE-04, BP-S1-TILE-05, BP-S1-TILE-05, BP-S1-TILE-06, BP-S1-TILE-07, BP-S1-TILE-08, BP-S1-TILE-09; the tile amounts and the grid are also checked by BD-PAY-01, BD-CAL-03, BD-CAL-04.

## Approach 2 — "I think this invoice is wrong, reject it" (reject flow, local answers only)
The Buyer ticks a Pending invoice; INVOICE REJECT and DOWNLOAD appear. In the dialog the Reject button stays disabled until a reason type is chosen (six reasons; "Others" asks for a written remark). Reject asks "Are you sure you want to reject this selected invoices ?" with Proceed and Cancel. Cancel changes nothing; Proceed sends one rejection request with the ticked invoices, REJECTION and the reason (answered locally here, so no invoice is really rejected). A PAID invoice should not offer Reject (known defect: it does).
Covered by: BP-S2-REJ-01, BP-S2-REJ-02, BP-S2-REJ-03, BP-S2-REJ-04, BP-S2-REJ-05, BP-S2-REJ-06, BP-S2-REJ-07, BP-S2-REJ-08, BP-S2-REJ-09, BP-S2-REJ-10, BP-S2-REJ-11, BP-S2-REJ-12, BP-S2-REJ-13, BP-S2-SEL-01, BP-S2-SEL-02, BP-S2-SEL-03.

## Approach 3 — "Give me the invoice files" (download)
DOWNLOAD with an invoice ticked downloads invoices.zip with that invoice in it.
Covered by: BP-S2-DL-01, BP-S2-DL-02, BP-S2-DL-03.

## Approach 4 — "Show me the tax invoice" (preview)
Clicking an invoice number opens the Tax Invoice (a PDF) in a new tab. Its data (supplier, customer, dates, total, settled and pending amounts) matches the grid. A Pending invoice's PDF carries its own "Click here to PAY" link; a PAID invoice's PDF has none (but the service still returns a link: known defect). The link is never opened because opening it starts a payment.
Covered by: BP-S3-TAX-01, BP-S3-TAX-02, BP-S3-TAX-03, BP-S3-TAX-04, BP-S3-TAX-05, BP-S3-TAX-06.

## Approach 5 — "Pay many invoices at once" (bulk upload, never submitted)
The Buyer opens Pay Invoices in Bulk, downloads the sample CSV (eleven columns), chooses or drops a CSV; the malware scan accepts a clean file ("File is safe.") and blocks the virus test file. Generate Payment File is never pressed. Known defects: the file is listed at 100% and Generate is enabled before the scan has finished, and a second file removes the first.
Covered by: BP-S4-UPL-01, BP-S4-UPL-02, BP-S4-UPL-03, BP-S4-UPL-04, BP-S4-UPL-05, BP-S4-UPL-06, BP-S4-UPL-07, BP-S4-UPL-08, BP-S4-UPL-09, BP-S4-UPL-10; non-CSV, oversize, empty and generate-without-file checks are in BD-UPL-05, BD-UPL-09, BD-UPL-06, BD-UPL-08.

## Not covered (would change real data)
Pay with Card (the card form, validations, Cancel), 3-D Secure results (approved, declined, expired, timeout, unspecified, unknown, CVV no match / not processed), the status change after payment, processing of the payment file and its success and rejected-rows screens: see the Not Executed folder (10 scripts) and OQ-BP-3, OQ-BP-4.
