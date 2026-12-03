# Add Supplier — Locator Map (UAT)

Captured from the live UAT screens on 2026-10-21 (Buyer `miltonbuyers@yopmail.com`, entity "MILTON BUYERS DUBAI", businessId 44). Scripts read this first; re-check only when a screen mismatch is detected at run time (RULES.md §2, §3 rule 2b). Base URL: `https://uat.freightpay.flexcappro.com`. API host: `https://uat.freightpay-middleware.flexcappro.com`.
All locators below are implemented in `source/web/chrome/specs/Add Supplier/_support/supplier.ts`.

## Getting there
Sign In (`#emailInput`, `#passwordInput`, **Login**) -> OTP boxes (`input[type=tel]` x6, **Verify**) -> Dashboard. Side menu: `a[href="/freightForwarders/clients"]` (Suppliers); the sub-link `a[href$="clients#addSupplier"]` (Add Supplier) exists only once the Suppliers page is open. Credentials: `.env` keys `BUYER_EMAIL`, `BUYER_PASSWORD`, `DEFAULT_OTP`.

## Suppliers page — `/freightForwarders/clients`
| Element | Locator / fact |
|---|---|
| Summary tiles | `.stat-card` (text "Total Suppliers 2", "Healthy Suppliers", "Need Attention", "Critical Issues"); a search changes them (no match = all 0) |
| Search | `getByPlaceholder('Search Suppliers')`, filters as you type, ignores case |
| Criteria link / pop-up | text "Click here to know the Status Criteria Reference"; pop-up `.modal-title` "Health Criteria Reference", table `.criteria-table` |
| Currency | button with text "AED(درهم)", one option |
| Grid | `table`, rows `tr.supplier-row`, name `.supplier-cell`; columns Supplier, Total Invoices, Paid, Paid %, Pending, Overdue, Rejected, Health, Actions |
| Row arrow | `.expand-btn` (adds one detail row with Settlement Timeline, Pending Analysis, Health Overview); opening a second row closes the first |
| Row icons | `.action-btn.edit` (opens the empty Add pop-up!), `.action-btn.view` (detail page), `.action-btn.trash` (only when Total Invoices is 0) |
| Health badge | row class `health-no data` / good / average / poor; text GOOD, AVERAGE, POOR, NO DATA |
| Add button | `.add-entity-btn` ("Add Supplier") |
| Empty state | "You haven't added or mapped any suppliers yet" + Add Supplier button (also shown for a search with no match and when the list request fails) |
| Delete question | dialog "Delete Supplier? Do you want to delete <name>?" with "Yes, Delete", "Cancel" and a cross |

## Add New Supplier pop-up (Material dialog `mat-dialog-container`)
Fields: `#businessLegalName` (max 80), `#commercialLicenseNumber` (max 30), `#trnNumber` (max 30), `#clientUid` (no max), `#email`, `#country` (plain text, no list). Submit `.btn-supplier-submit`; close `.supplier-close-btn` (X; Escape and backdrop do not close it).
Inline messages: "Supplier Business Name is required.", "Supplier Commercial License Number is required.", "Supplier TRN Number is required.", "Supplier Unique ID is required.", "Supplier Email is required.", "Country is required.", "Invalid Supplier Email.". Spaces-only values count as empty. The server's messages (e.g. "Enter a valid country name", "The selected supplier is already mapped to this buyer. Duplicate mappings are not allowed.") appear in a separate pop-up with an OK button.
API: `POST /auth/users/supplierCreationByBuyer/44` body `{businessLegalName, commercialLicenseNumber, country, email, buyerCode (= Unique ID), userRoleId: 10, trnNumber}`; success `{"code":200,"status":"SUCCESS","message":"New {} supplier created and mapped successfully"}`; failures answer HTTP 200/400 with body code 500 or 404.

## Supplier detail — `/clientDetail`
Tabs `.tab-btn` "Profile" and "Invoices". Profile: Business Name, City ("-" when empty), Commercial License Number and TRN Number masked (`****9384`), Country, Business Email, Supplier Unique ID, button `.btn-edit-supplier` ("Edit Supplier").
Invoices: six tiles (Invoices Count, Total Invoice Amount, Total Settled Amount, Withdrawn Count, Withdrawn Amount, Pending Amount), filter `getByPlaceholder('Type here the filter value')`, grid with 7 columns (Invoice Number, Invoice Date, Invoice Due Date, Invoice Amount, Currency, Invoice Overdue (days), Payment Status), page size `select.page-size-select` (10, 20, 50), numbered paging `.bh-pagination-number`, label "Showing x to y of N", heading click sorts. A supplier without invoices has no `th` and shows "No Invoices Found" and "Showing 1 to 0 of 0". Dates are DD-Mon-YYYY; statuses PAID, PARTIALLY_PAID, WITHDRAWN, PENDING, REJECTED.
API: `GET /auth/invoice/supplierAndBuyerInvoices/<supplierId>/44`, `GET /auth/analytics/get-client-summary/44` (the grid), `GET /auth/buyerSupplierMapping/suppliers/44`.

## Edit Supplier form (opens in the detail page; close `.close-icon`)
Step 1 "Update Buyer Details": `getByPlaceholder` "Business Name*", "Buyer Commercial License Number*", "Buyer TRN Number*", "Buyer Unique ID*", "Buyer Email*", "Address Line 1*", "Address Line 2", "City*", "Country*", "Mobile Number*" (max 9, digits only), "Agreed Paydays"; country code `select.country-code-select`; button "Update and Proceed". It opens EMPTY (`GET /auth/users/getBuyerDetailsByBuyerId` answers 403). Messages: "Business Name is required", "Commercial License Number is required", "TRN Number is required", "Unique ID is required", "Email is required", "Address is required", "City is required", "Country is required", "Mobile Number is required.", "Please enter a valid email address".
Step 2 "Update Relationship Manager": "Name*" and "Email Address*" (disabled, empty); button `button.btn-submit` sends `PUT /auth/users/updateClientDetails/<id>/44` with only `{"buyerCode"}` and gets 403.
Delete: `DELETE /auth/buyerSupplierMapping/delete-client/BUYER/<id>/44` answers HTTP 200 with body code 500 "Cannot delete supplier mapping. Mapping not found.".
