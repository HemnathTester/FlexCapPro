# Buyer Payable Page — Locator Map

Captured from the live UAT screens 2026-10-22 (Buyer MILTON BUYERS DUBAI). Routes: `/freightForwarders/payables`, `/freightForwarders/uploadFile`, the Tax Invoice (a blob PDF in a new tab) and the pay link `/pay-by-link/<id>` (never opened).

## Payables
| Element | Locator |
|---|---|
| Summary tiles | `.custom-metric-card` (Invoices Settled, Partially Settled, Offline Settled, Outstanding Invoices, Overdue Invoices, Amount Received, Pending Amount); clicking filters the grid on the page (no new request) |
| Grid | `table`, 19 header cells, rows `table tbody tr`; first cell = checkbox |
| Row checkbox | `table tbody input[type=checkbox]` |
| Selection bar | buttons `INVOICE REJECT` and `DOWNLOAD` appear when a row is ticked (no count shown) |
| Invoice number | the `a` in the row (opens the Tax Invoice in a new tab) |
| Search / page size / paging / export | see `Buyer-Dashboard-Elements.md` |

## Reject dialog
| Element | Locator |
|---|---|
| Dialog | `[role=dialog], .modal.show` ("Invoice Reject - Bulk action for selected invoices") |
| Reason | `select#reasonType` (-- Select Reason Type --, Rate dispute, Weight dispute, CASS shipment, Service not requested, Delivery not complete, Others) |
| Buttons | Cancel, Reject (disabled until a reason is chosen; "Others" also needs a remark) |
| Confirmation | `.swal2-popup` "Are you sure you want to reject this selected invoices ?", `.swal2-confirm` Proceed, `.swal2-cancel` Cancel |
| Request | `PUT /auth/invoice/statusUpdate` (multipart "data": invoices, invoiceStatus REJECTION, reasonType, reason, businessType, businessId) |

## Download
`POST /auth/invoice/download-invoice-files/<businessId>` with a JSON list of invoice numbers; returns invoices.zip.

## Tax Invoice (service)
`GET /auth/invoice/by-invoice-number?invoiceNumber=<n>` returns supplierName, customerName, invoiceNumber, invoiceDate, invoiceDueDate, totalAmount, paidAmount, amount (pending), currency, paymentLink, invoiceFile (base64 PDF titled "Tax Invoice", the pay link is a /URI annotation) and status.

## Bulk upload page
Text "Upload Payment File", sample link (11 columns: Invoice Number, Supplier Business Legal Name, Buyer Unique ID, Invoice Date, Invoice Due Date, Invoice Amount, Payment Amount, Payment Currency, Suppliers email ID, Buyers email ID, Reason), `input[type=file]`, drop box text "Click here to upload or drag and drop", file row "<name> 0.0 MB • CSV Document 100%" with "Cancel Upload", scan `POST /auth/documents/scan-for-malware` (200 "File is safe."; 422 "This file was blocked because the security scan flagged it as unsafe or corrupted..."), button "Generate Payment File".
