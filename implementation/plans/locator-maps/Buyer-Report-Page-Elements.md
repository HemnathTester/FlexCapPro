# Buyer Report Page — Locator Map (UAT)

Captured from the live UAT screens on 2026-10-16 (Buyer `miltonbuyers@yopmail.com`, entity "MILTON BUYERS DUBAI", businessId 44). Scripts read this first; re-check only when a screen
mismatch is detected at run time (RULES.md §2, §3 rule 2b). Base URL: `https://uat.freightpay.flexcappro.com`. API host: `https://uat.freightpay-middleware.flexcappro.com`.
All locators below are implemented in `source/web/chrome/specs/Buyer Report Page/_support/report.ts`.

## Getting there

Sign In (`#emailInput`, `#passwordInput`, **Login**) → OTP boxes (`input[type=tel]` ×6, **Verify**) → the buyer goes **straight to the Dashboard** (`/freightForwarders/dashboard`, no entity selection) → side menu **Reports** (`a[href="/freightForwarders/report"]`) → page with two tabs: **Invoice Master** and **Saved Reports**.
Credentials: `.env` keys `BUYER_EMAIL`, `BUYER_PASSWORD`; OTP is the UAT default (`DEFAULT_OTP`). Login is rate-limited (about 8 logins in a few minutes, then a lock of up to ~10 minutes, HTTP 429 "Too many requests. Please try again in N seconds"); the helper logs in once per run and reuses the session for 8 minutes.

## Reports page — `/freightForwarders/report`

| Element | How to find it | Notes |
|---|---|---|
| Tabs | text "Invoice Master", "Saved Reports" (`a.nav-link`, the active one has class `active`) | |
| Invoice Master: Save Report | button "Save Report" (top right, orange) | opens the Save Report dialog |
| Invoice Master: other controls | search box `input[formcontrolname=searchQuery]` ("Enter Business Name"), **Add or Remove Column** (19 columns), filters (Select Currency, Select Invoice Status, Invoice Date, All), table, page-size list (10/20/50/100), paging | not part of this module's scope except as the source of a saved report |
| Save Report dialog | `.p-dialog` with header "Save Report": `input[placeholder="Enter Report Name"]` (maxlength 50) and button "Save Report" | the button of the page behind the dialog has the same text: always scope to the dialog |
| Notification bell | top right, badge "99+" | opens a list; no report link found |

## Saved Reports tab

Two panels side by side. Locators (index 0 = Scheduled Reports, 1 = Saved Reports):

| Element | How to find it | Notes |
|---|---|---|
| Panel header controls | `.report-header-controls` (×2) | "Select All" + checkbox, "Bulk Action", the "Adjust Panel" icon |
| Select All checkbox | `.report-header-controls .p-checkbox-box` (input ids `selectAllSch` for the scheduled panel) | selects every card of THAT panel only |
| Bulk Action | `.bulk-action-dropdown` | greyed out (inline opacity 0.5, not clickable) while nothing is selected. With a selection it opens `ul.dropdown-menu` with "Unschedule Selected (n)" (scheduled panel) |
| Adjust Panel | `i[title="Adjust Panel"]` | toggles the panel height (490 px to 963 px) |
| Card container | `.report-list-container` (one per panel) with `.report-card` children | |
| Card title | `.report-card-title` | plain text: a title of `<script>alert(123)</script>` is shown as text and runs nothing |
| Card checkbox | first `i` in `.report-title-section`: `pi-stop` (unchecked, grey) / `pi-check-square text-success` (checked) | click the `div` that wraps it |
| Card actions | `.report-card-actions i[title=...]` | **Saved panel:** Schedule, Delete, expand chevron. **Scheduled panel:** Refresh, Unschedule, Delete, expand chevron. No Edit |
| Expand / collapse | `i.pi-chevron-down` / `i.pi-chevron-up` | shows the report's data table inside the card (columns "Businessname, Email, Invoicenumber, ..." with sort arrows), cards expand independently |
| Refresh | `i[title="Refresh"]` (scheduled cards) | calls `POST /auth/invoice/filter` again; no message and no new tab |
| Delete | `i[title="Delete"]` | message box `.swal2-popup`: "Delete Report?" / "Do you want to delete <name>?" with **Yes, Delete** and **Cancel** → `DELETE /auth/report/delete-report/<id>` |
| Unschedule | `i[title="Unschedule"]` | NO confirmation: immediate, message "Report Unscheduled successfully" (`.swal2-popup`) → `DELETE /auth/report/schedules` body `[<id>]` |

Data behind the page: `GET /auth/report/all-by-me/44` (the list; can be answered locally to test the empty and the large list), `POST /auth/report/save` (Save Report), `POST /auth/report/save-schedule` (Schedule Report), `DELETE /auth/report/schedules`, `DELETE /auth/report/delete-report/<id>`.
Existing data on the account (do not touch): scheduled "Test Report"; saved "pending" and three reports named `<script>alert(123)</script>`. Tests create their own reports named `QA-AUTO-...` and delete them.

## Create Schedule Report pop-up (Schedule icon of a saved card)

| Element | How to find it | Notes |
|---|---|---|
| Dialog | `.p-dialog` containing "Create Schedule Report" | title, "Report Time and Frequency", red X to close |
| Frequency | buttons **Daily** (selected by default), **Weekly**, **Monthly** | one at a time; no "unselected" state |
| Schedule Time | `input` (readonly, placeholder `2.30 PM`) + clock button `.ngx-material-timepicker-toggle` | the clock pop-up (`ngx-material-timepicker-container`): hour face (1-12), then minute face (00-55), AM / PM buttons (`.timepicker-period__btn`), CANCEL / OK. Numbers are placed by the click angle (helper `setTime`). Untouched: the box is empty and the request sends `scheduleTime "00:00"` |
| Report Name | `input[placeholder="Report Name*"]` | mandatory: empty gives "Report Name is required" and the dialog stays open. Whitespace only (`"   "`) is accepted and saved |
| Message | `textarea` (placeholder "Your message") | optional |
| Attachments | buttons **.pdf** (selected by default), **.xlsx**, **.csv** | one at a time |
| Buttons | **Cancel**, **Schedule Report** | |
| Request | `POST /auth/report/save-schedule` `{scheduleType, scheduleHeadline (= Report Name), message, attachmentType (pdf/xlsx/csv), scheduleTime "HH:mm", scheduleDay, scheduleDate, scheduleMonth, isActive, businessId, reportId[]}` | |

After a successful schedule the card moves from the Saved panel to the Scheduled panel and its icons change to Refresh / Unschedule / Delete.

## Not found

- No new browser tab opens from the Saved Reports page (tab click, title click, header click, Refresh, bell). If the report opens in a new tab it is probably from the link in the scheduled e-mail (see the plan).
- No Edit action for a schedule, no recipient field, no pagination on the Saved Reports tab.

## Update 2026-10-17 — corrected selectors and the Invoice Master tab
All implemented in `_support/report.ts`. These replace anything above that disagrees.

**Schedule pop-up (`.schedule-dialog-new`, use `.last()`):** frequency options are `div.pill-option-new` (not buttons), attachment format options `div.attachment-option-new`, name `getByPlaceholder('Report Name*')`, message `textarea`, time box the first `input`, Schedule Report `.btn-schedule-new`, Cancel `.btn-cancel-new`. The clock (ngx-material-timepicker) turns a click into a time by angle (hours +3°, minutes +1°); its OK/Cancel are `.timepicker-button`. Weekly and Monthly show day and month selects. Success: `.success-dialog-new`.
**Delete confirmation:** `[role=dialog], .p-dialog` with the text "Delete Report?" (not SweetAlert). Unschedule has no confirmation.
**Bulk Action:** items come from `controlsOf(panel)` > `ul.dropdown-menu .dropdown-item`.
**API:** `GET /auth/report/all-by-me/` (list), `POST /auth/report/save` (save; the Credit Note column is keyed null), `POST .../save-schedule` (returns 201, Schedule Time read as UTC), `POST /auth/invoice/filter` (table and preview data).
**E-mail:** from noreply@flexcappro.com, subject "<saved report name> - Scheduled Report", attachment `ScheduledReport_<yyyymmdd>_<hhmmss>.<ext>`; yopmail hides the end of a subject (`**`), so only the start of the name is matched. Since 2026-10-17 yopmail shows a Cloudflare human check on the inbox (not bypassed).
**Saved report preview headings** have no spaces ("Invoicenumber", "Paidamount") unlike the Invoice Master table ("Invoice Number").

### Invoice Master tab (`/freightForwarders/report`, tab text "Invoice Master")
| Element | Locator / fact |
|---|---|
| Business Name search | `getByPlaceholder('Enter Business Name')`; filters as you type (wait ~2 s), ignores case |
| Currency filter | `ng-select[placeholder="Select Currency"]`; options drawn at page level in `ng-dropdown-panel .ng-option`; only "AED" |
| Invoice Status filter | `ng-select[placeholder="Select Invoice Status"]` (multiple, clearable via `.ng-clear-wrapper`); 15 options, PAID and PARTIALLY PAID listed twice |
| Date Type filter | ng-select whose value is "Invoice Date" (`.ng-value-label`) |
| Table | `table` with 19 `th` (Business Name ... Payment Status); with no match the whole table is removed and "No Invoices Found" is shown |
| Paging label | text "Showing X to Y of N" (1201 invoices on 2026-10-17) |
| Page size | `select.page-size-select` 10 / 20 / 50 / 100 (rows do not change: KI-BR-010) |
| Paging buttons | `.page-nav-btn` ×4 in the order first, previous, next, last; page numbers are plain text |
| Columns menu | button "Add or Remove Column" opens `.custom-dropdown.show` with 19 checkboxes (click the `label`) and a Reset item |
| Save Report | button "Save Report" opens a `.p-dialog` with `getByPlaceholder('Enter Report Name')` (maxlength 50) |
