# Know Issues — Buyer Payable Page

Defects found while building and running the Buyer Payable Page suite on UAT (2026-10-22, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run, the manual test cases it relates to and the automated scripts that reproduce it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-BP-`.
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the scripts and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Scripts | Status |
|---|---|---|---|---|---|
| [KI-BP-001](KI-BP-001.md) | The number on a summary tile is not the number of rows it filters to | Medium | Payables > summary tiles | 4 | Open |
| [KI-BP-002](KI-BP-002.md) | INVOICE REJECT is offered for a PAID invoice | High | Payables > selection bar | 2 | Open |
| [KI-BP-003](KI-BP-003.md) | The service hands out a pay link for an invoice that is already PAID | Low | Tax Invoice (service by-invoice-number) | 1 | Open |
| [KI-BP-004](KI-BP-004.md) | Bulk upload: the file is listed at 100% and Generate is enabled before the malware scan has finished | High | Pay Invoices in Bulk > upload | 2 | Open |
| [KI-BP-005](KI-BP-005.md) | Choosing a second file removes the first one although the page says to clear it first | Low | Pay Invoices in Bulk > upload | 1 | Open |
| [KI-BP-006](KI-BP-006.md) | The Quick View and the Invoice Tracker do not close with Esc or a click outside, and the tracker close icon has no name | Low | Payables > supplier name / Action button | 2 | Open |
| [KI-BP-007](KI-BP-007.md) | Empty Card number, Expiry, CVV or Name on the Pay form: the Pay button does nothing and no message says what is missing | Medium | Pay by link > Geidea card form | 4 | Open |
| [KI-BP-008](KI-BP-008.md) | The CVV box shows the digits in clear while they are typed | Medium | Pay by link and Add Card > Geidea card form | 1 | Open |
| [KI-BP-009](KI-BP-009.md) | The Tax Invoice of a Pending invoice past its threshold still offers "Click here to PAY" | Low | Tax Invoice (PDF) | 1 | Open |
| [KI-BP-010](KI-BP-010.md) | The page-size box changes the label but not the number of rows drawn | Medium | Payables > page size | 4 | Open |
| [KI-BP-011](KI-BP-011.md) | Four column headings show a sort icon but do not sort | Medium | Payables > column headings | 4 | Open |
| [KI-BP-012](KI-BP-012.md) | Sorting by Invoice Amount reorders only the ten rows on screen and the second click does not give a descending order | Medium | Payables > Invoice Amount heading | 2 | Open |
| [KI-BP-013](KI-BP-013.md) | WITHDRAWN: A bulk payment file pays an invoice that is past its threshold date | - | Pay Invoices in Bulk > Generate Payment File | 0 | Withdrawn |
| [KI-BP-014](KI-BP-014.md) | The Invoice Settled Date stays "-" for invoices paid in the app | Medium | Payables > column Invoice Settled Date | 1 | Open |
| [KI-BP-015](KI-BP-015.md) | WITHDRAWN: Make Payment (three-dot menu) pays an invoice past its threshold | - | Payables > Action > three-dot menu > Make Payment | 0 | Withdrawn |
| [KI-BP-016](KI-BP-016.md) | The partial amount of Make Payment accepts three decimals (5.555) | Low | Payables > Make Payment > Select Amount to Pay | 1 | Open |
| [KI-BP-017](KI-BP-017.md) | Four amount columns of the Excel export hold the date 01-Jan-2000 instead of an amount | Medium | Payables > Export to Excel | 1 | Open |
| [KI-BP-018](KI-BP-018.md) | The three-dot button of the Action column cannot be clicked on a phone-size screen | Medium | Payables > grid at 390 px wide | 1 | Open |
| [KI-BP-019](KI-BP-019.md) | The Excel export rewrites invoice numbers as dates or other text | High | Payables and Beyond Threshold > Export to Excel | 2 | Open |
| [KI-BP-020](KI-BP-020.md) | Quick View shows PAID for an invoice the grid shows as PARTIALLY PAID OFFLINE | Medium | Payables > Quick View | 1 | Open |
| [KI-BP-021](KI-BP-021.md) | On Beyond Threshold the Partially Settled, Outstanding and Overdue tiles do not match the rows they filter to | Medium | Payables > Beyond Threshold > tiles | 1 | Open |
| [KI-BP-022](KI-BP-022.md) | On the Pay Invoices in Bulk page no side menu entry is highlighted | Low | Side menu > Pay Invoices in Bulk | 1 | Open |
| [KI-BP-023](KI-BP-023.md) | The grid cell Agreed Threshold in Days is empty for invoice 3232332 | Low | Payables > grid column Agreed Threshold in Days | 1 | Open |

38 scripts are tagged `@known-defect` and fail on purpose.

## Open questions for the business analyst

- **OQ-BP-1:** The manual says the grid columns change with a status-specific tab; the live page has no tabs and the same 18 columns for every tile. Which is right (BP-S1-COLS-01)?
- **OQ-BP-2:** Which statuses does each tile count? Settled counts only PAID (1066) but its filter also lists PAID OFFLINE (1093); Partially Settled counts 3 and lists 2; Outstanding and Overdue count 85 and list 80 and 82 (KI-BP-001).
- **OQ-BP-3:** Is the Paying Amount editable on the Pay with Card page, and can it exceed the pending amount (TC_PAY_061)? Not checked: the Pay page starts a real payment.
- **OQ-BP-4:** What are the Geidea sandbox values that give a declined, expired, timed-out, unspecified or unknown result and the CVV NOT_PROCESSED / NO_MATCH answers (TC_PAY_053..059)? Same question as OQ-BC-2.
- **OQ-BP-5:** Should the invoices zip hold every ticked invoice as a PDF? Only the first invoice was downloaded.
- **OQ-BP-7:** The Amount Received and Pending Amount tiles show a pointer cursor but do nothing when clicked. Should they filter (for example Pending Amount = Outstanding)? (BP-S1-TILE-09)
- **OQ-BP-8:** The Invoice Tracker labels a part payment "PAID" (INVMILTON_002: PAID, 500.00 of 1,000.00). Should it say PARTIALLY PAID? (BP-S5-TRK-03)
- **OQ-BP-14:** The three-dot menu of a Pending invoice past its threshold still offers Make Payment although choosing it always answers "You have crossed the threshold dates". Should the item be hidden or disabled (BP-S14-MENU-04, BP-S14-MAKEPAY-07)? The menu also loses Download for such invoices, as on Beyond Threshold.
- **OQ-BP-9:** A ticked invoice is un-ticked when the page changes, so a bulk reject can only cover the ten rows of one page. Is that intended (BP-S2-SEL-03)?
- **OQ-BP-10:** Should the Tax Invoice of an invoice past its threshold still carry a pay link that only leads to an error (KI-BP-009)?
- **OQ-BP-11:** The search box covers supplier, invoice number and status but not dates or amounts. Should it (BP-S11-FILT-01, 02)?
- **OQ-BP-12:** WITHDRAWN 2026-10-31: the invoice paid by the bulk file on 2026-10-23 was inside its threshold (threshold counts from Invoice Raised on FCP), so KI-BP-013 is withdrawn. Open: does the bulk file refuse a REALLY past-threshold invoice like Make Payment and the pay link do (BP-S12-BULK-14, Not Executed)?
- **OQ-BP-14:** The invoice PDF of the REJECTED invoice Invoicee_0025 carries a REJECTED mark, that of Invoicee_0021 does not (checked 2026-10-23, BP-S13-PDFPAY-03 records it as an observation). Should every rejected invoice carry the mark?
- **OQ-BP-13:** ANSWERED 2026-10-23: ten fresh 10 AED invoices were raised for the bulk payment checks (BP-S12). Open question left: a partial payment (Payment Amount below Invoice Amount) needs the Reason column filled, otherwise the row is rejected with "Reason is blank partial invoice payment."; confirm that is the intended rule.
- **OQ-BP-6:** The manual calls the first tile "Invoices"; the live tile is "Invoices Settled" and there is no all-invoices tile (TC_PAY_002).

## Observations (not defects)

- The Tax Invoice is a PDF in a new tab (blank in the automated browser). The scripts read the service data behind it (`GET /auth/invoice/by-invoice-number?invoiceNumber=...`: supplier, customer, dates, total, paid and pending amounts, pay link, the PDF itself) and the PDF bytes (title "Tax Invoice", pay-link annotation).
- Rejecting sends `PUT /auth/invoice/statusUpdate` with the invoice numbers, the status REJECTION, the reason type and the Buyer; "Proceed" on "Are you sure you want to reject this selected invoices ?" sends it. The scripts answer it locally.
- The reason "Others" keeps Reject disabled until a written remark is typed.
- DOWNLOAD sends `POST /auth/invoice/download-invoice-files/44` with the ticked invoice numbers and returns invoices.zip.
- Opening a pay link (`/pay-by-link/<id>`) sends `POST /auth/invoice/payment-link/<id>` (starts a payment). It was opened once without signing in on 2026-10-22 for INVOICEE_0401 and answered "Unable to start payment for this invoice". It is not opened again.
- The page shows no count of ticked invoices.
- **Threshold rule (checked 2026-10-23).** Threshold Date = invoice date + the agreed pay days (10 for PRODUBAI AIRLINES). The fresh invoice QAPAYMVKKPMQE (10 AED, invoice date 23-Oct-2026, threshold 02-Nov-2026, due 22-Nov-2026) opened the Pay with Card page and was PAID with the Geidea test card (3-D Secure Y): "Transaction approved", 10.00 AED, a Geidea order id and a merchant reference, a 15-second automatic return and "Go to Merchant Website". Its pay link then answers "Payment Link Error". The pay links of three Pending invoices past their threshold (PRODUBAI AIRLINES whole amount, another supplier, part paid) all answer "Payment Link Error: Unable to start payment for this invoice" and open no card form. All 80 other Pending invoices were past their threshold, so no other invoice could be paid.
- **Invoice raised for the test** (owner approved one): as the supplier PRODUBAI AIRLINES, Invoice > Upload Invoice > Create Single Invoice (/airlines/addInvoice): choosing the buyer fills Unique ID PDAMB63626, e-mail and TRN; currency AED; the FAB BANK account; one item row (the ADD button adds a second, empty row, which blocks saving). POST /auth/invoice/save-single-invoices/6. The script cli/raise-test-invoice.mjs raises one.
- **Real rejects** (owner approved six): Invoicee_0002 (Rate dispute), then five more Invoicee_00xx with Weight dispute, CASS shipment, Service not requested, Delivery not complete and Others + remark: each left Outstanding, shows REJECTED, the tracker names the reason, and the Outstanding tile dropped by one.
- **Bulk upload with invented invoices** (owner approved): POST /auth/invoice/payable/upload/44 answers "No payable invoices found in file" at once and the screen shows SUCCESSFULLY 0, FAILED PAYMENTS 0, REJECTED UPFRONT n with the table (Invoice number, Supplier business, Amount, Remarks / reason "Invoice not found in DB"), Download CSV, Upload Another File, Go to Payables and an OK dialog. A file with 10 instead of 11 columns: "CSV header count mismatch: expected 11 columns but found 10". A header-only file: "Process Interrupted - The file has the column headers but no payment rows. Please add at least one invoice row and upload again." The service's invoicePayments list stays empty even for a paid invoice.
- Clicking the supplier name opens a Quick View (Business Name, Email, Invoice No., Invoice Date, Due Date, Invoice Generated, Threshold Date, Invoice Settled, Aging, Invoice Amount, Settled Amount, Due Amount, Credit Note, Agreed Pay Days, Invoice Overdue, Payment Status, Offline Paid Amount, Online Paid Amount, Reconciled Amount, Pending Reconciliation). The Action button opens the Invoice Tracker (invoice number, date and time, amount, and the history from `GET /auth/invoice/invoice/<number>/status-timeline`: "No history available" for a Pending invoice).
- The default order lists REJECTED and REJECTION DISPUTED invoices first, then PAID; Pending invoices are not first.
- The search box has no length limit; 500 characters give "No data available" and "Showing 0 to 0 of 0"; the total follows the search.
- A header-only CSV passes the malware scan and enables Generate Payment File; the EICAR test file is blocked ("This file was blocked because the security scan flagged it as unsafe or corrupted...").
