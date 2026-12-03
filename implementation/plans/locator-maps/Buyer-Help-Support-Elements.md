# Buyer Help and Support Page — Locator Map (UAT)

Captured from the live UAT screens on 2026-10-21 (Buyer miltonbuyers@yopmail.com, entity "MILTON BUYERS DUBAI"; the same page as the Supplier Help page, locators first taken on 2026-10-09). Scripts read this first; re-check only when a screen mismatch is detected at run time (RULES.md §2, §3 rule 2b).
screen mismatch is detected at run time (RULES.md §2, §3 rule 2b). Base URL: `https://uat.freightpay.flexcappro.com`. API host: `https://uat.freightpay-middleware.flexcappro.com`.
All locators below are implemented in `source/web/chrome/specs/Buyer Help and Support Page/_support/help.ts`.

## Getting to Help (flow from the brief)

Sign In (`/signin`) → OTP → Entity Selection → "Are you sure you want to change the business entity?" → Yes → Dashboard (`/freightForwarders/dashboard`) → sidebar **Help** (`/help`).

| Step | Element | How to find it | Notes |
|---|---|---|---|
| Sign In | Email / Password | `#emailInput`, `#passwordInput` | placeholders "Registered Email" / "Password" |
| Sign In | Login button | `button[type=submit]` with text "Login" | `POST /auth/users/login`. **429 "Too many requests. Please try again in N seconds"** after about 8 logins in a few minutes |
| OTP | Six boxes | `input[type=tel]` (6) | UAT default code `000000`. Verify button text "Verify →". `POST /auth/users/verify-otp` |
| Confirm | Yes / Cancel | `getByRole('button', { name: 'Yes' })` | text "Are you sure you want to change the business entity?" |
| Sidebar | Menus | `aside` + text Dashboard, Buyers, Invoice, Reports, Admin, Help, Entity | URLs: /freightForwarders/dashboard, /freightForwarders/clients, /freightForwarders/invoice, /freightForwarders/analytics, /freightForwarders/admin, /help, /entity |
| Sidebar | Change Entity | text "Change Entity" (bottom left) | reopens Entity Selection |
| Sidebar | Log out | `aside img[src*="logout"]` | red icon bottom left (no text label on app pages) |

Session: cookies `auth_token`, `refresh_token` plus sessionStorage keys `businesses`, `userBusinessTypes`, `userDetails`, `lastIndividualBusiness`.
The access token stops working after roughly 10-15 minutes (GET calls then answer 401). The suite caches one login per run for 8 minutes and logs in again after that.

## Help page — `/help`

| Element | How to find it | Notes |
|---|---|---|
| Top tabs | `a.nav-link` with text **FAQ** / **Terms & Conditions** / **Support** | FAQ is active on arrival. A refresh always returns to FAQ |
| FAQ heading | text "Frequently Asked Question" | |
| FAQ questions | `button.accordion-button` (3) | "How do I submit an invoice?", "How do I track my settlement?", "What is the threshold date, and why is it important?" |
| FAQ open answer | `.accordion-collapse.show` | single-open: opening one closes the other. Open button loses class `collapsed`. `aria-expanded` is not reliable after collapse |
| Terms & Conditions | text "Terms & Conditions" and "Privacy Policy" sections | read-only; both still contain **Lorem Ipsum placeholder** text in UAT |

## Support — Raise Query

| Element | How to find it | Notes |
|---|---|---|
| Sub-tabs | `button.support-pill-btn` text "Raise Query" / "Query Status" | Support opens on **Query Status** |
| Heading | text "Raise Request or Query" | |
| Category pills | `button.nav-link_` text "Business Query" (default, active) / "Technical Query" | |
| Query type dropdown | `button.pill-btn`; options `.dropdown-menu.show .dropdown-item` | Business: Others (default), Bank Account Update, Card Update/Card Queries, Transaction Error, Invoice Related Queries, Payment Related Queries, Invoices Statement. Technical: Login Issue (default), Application Slowness, Application Issue, Change in Supplier Admin / Buyer Admin |
| Subject | `#subject` | placeholder "Add Subject", maxlength 50. Auto-filled with the chosen type |
| Query | `textarea[name=message]` | placeholder "Add your query", maxlength 250 |
| Counters | text `<n>/50 characters`, `<n>/250 characters` | |
| File name box | `.custom-file-input-wrapper input[type=text]` (readonly) | placeholder "Upload your file (Max size: 1 MB. Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX)". Value = attached file name |
| File input | `input[type=file]` (hidden) | `accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"` |
| Remove file | `.plus-icon-circle i.bi-x` | red x, shown only when a file is attached (plus icon otherwise) |
| File error line | `div.text-danger` | see messages below |
| Scanning state | text "Scanning file for malware..." | `POST /auth/documents/scan-for-malware` (200 "File is safe." / 400 / 422) |
| Send Request | `button.btn-send-request` | starts disabled; submit `POST /auth/ticket/raise` |
| Success pop-up | `.swal2-popup`, confirm `.swal2-confirm` | "Ticket with ID: BUSBAN000000017 successfully raised by MILTON BUYERS" |

Validation text seen on the live screen: "Subject is required." · "Message is required." · "Attachment is required." (on Send without a file) ·
"This file type isn't supported. Accepted formats: JPG, PDF, PNG." · "File must be less than 1 MB." · "This file appears to be corrupted or unsafe. Please upload a safe file." (EICAR, scan answers 422) · "Please select a file to upload." (empty file).

Send Request enabling: Subject and query filled with the default type "Others" → enabled (sending then says "Attachment is required."); after choosing a specific type → disabled until a file is attached; with a valid file → enabled.
Ticket ID format: `BUS` + 3 letters of the type + 9 digits (Business), `TEC` + 3 letters + 9 digits (Technical). After a successful send the form resets completely (type back to Others, empty fields, no file, Send disabled).

## Support — Query Status

| Element | How to find it | Notes |
|---|---|---|
| Heading | text "Your Queries" | |
| Grid rows | `.table-row`; cells `.table-cell` (8 per row) | Ticket No., Query Type, Subject, Query Date, Status, Remarks, Expected Resolution Date, Action |
| Status | `.status-badge` | text **ACTIVE** (manual suite says OPEN) |
| Action | `.action-icon[title=Download]` (`i.bi.bi-download`) | downloads a file; every ticket downloads `invoice.pdf` |
| Ticket No. | first cell | numeric part of the ticket ID (BUSBAN000000017 → 17) |
| Query Type cell | second cell | shows **N/A** for every ticket; the type appears in Subject on older tickets |
| Data call | `GET /auth/ticket/raised-by/me` | per signed-in user, so the Dubai SUPPLIER and Dubai BPSP SUPPLIER entities list the same tickets |

## Update 2026-10-21 — Buyer differences
- Getting there: Sign In (`/signin`) -> OTP -> straight to the Dashboard (`/freightForwarders/dashboard`, no entity picker); sidebar **Help** -> `/help`. Credentials: `.env` keys `BUYER_EMAIL`, `BUYER_PASSWORD`.
- Sidebar menus of the Buyer: Dashboard, Pay invoices (`/freightForwarders/payables`), Suppliers (`/freightForwarders/clients`), Reports (`/freightForwarders/report`), Admin (`/freightForwarders/admin`), Help (`/help`), Entity (`/entity`).
- Tickets are listed per signed-in user (`GET /auth/ticket/raised-by/me`). A buyer with no ticket sees "No Tickets has been raised." (the scripts answer the list empty locally to check this).
- Confirmation after a send: "Ticket with ID: BUSPAY000000037 successfully raised by MILTON BUYERS" (business ids `BUS` + 3 letters of the type + 9 digits, technical `TEC...`).
- FAQ: the same three questions and answers as the Supplier page (written for suppliers, KI-BHS-009). Terms & Conditions and Privacy Policy still hold Lorem Ipsum (KI-BHS-001).
- Upload messages (current wording): empty file "No file was received, or the file is empty. Please select a file that contains data and upload it again."; scan flagged "This file was blocked because the security scan flagged it as unsafe or corrupted. ..."; unsupported type "This file type isn't supported - the file's content was detected as an unrecognised format. Accepted formats: JPG, PDF, PNG."; the hint on the box reads "Max size: 1 MB. Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX".
