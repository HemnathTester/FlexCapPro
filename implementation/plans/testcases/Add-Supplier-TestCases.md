# Add Supplier — Test Cases

Module: **add-supplier** (Buyer portal: side menu **Suppliers** and **Add Supplier**; the Suppliers page with its summary tiles, supplier grid, search and Status Criteria pop-up; the **Add New Supplier** pop-up; the supplier detail page with **Profile** and **Invoices** tabs; the **Edit Supplier** form; the Delete Supplier question)
Criticality: **Standard** (the buyer creates and maps suppliers; a wrong or missing supplier changes who the buyer can pay, but nothing here moves money).
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Add Supplier Page" (42 manual cases, all mapped, written from a functional description and never executed), the live UAT screens captured 2026-10-21 (locator map: `locator-maps/Add-Supplier-Elements.md`) and a page-level gap review the same day.
**Structure: one script per scenario.** 97 scripts: the 42 manual cases (one script each) and 55 extra scenarios found on the live screens. 2 are NOT EXECUTED and sit in `specs/Add Supplier/Not Executed/` (they would create a permanent supplier on every run); 18 are `@known-defect`.
Run: `npm run test -- --product=chrome --module="Add Supplier"` (add `--headed` to watch, `--scenario=<ID>` for one; `WORKERS=4` and the default login window are fine; the whole module takes about 4 minutes).
Account: Buyer from `.env` (`BUYER_EMAIL`, `BUYER_PASSWORD`, OTP is the UAT default 000000). One login is reused for the run.
**Data warning (owner decision 2026-10-21 to create real suppliers):** a supplier that has been created CANNOT be deleted in UAT (the delete answers "Mapping not found"). Therefore only **AS-ADD-02** creates a supplier, one new `QA-AUTO-SUP-...` supplier per run; every edit, delete and profile check uses the shared QA supplier `QA-AUTO-SUP-a-mvhpn835`, and the "accepted" cases answer the create request locally.

### TC-AS-TILE-01-SUPPLIERS-PAGE-LOADS-WITH-FOUR-SUMMARY-TILES — The Suppliers page opens with the tiles Total Suppliers, Healthy Suppliers, Need Attention and Critical Issues
- Priority: High
- Type: Positive
- Preconditions: User is logged in as Buyer entity (e.g. MILTON BUYERS DUBAI)
- Test Data: Buyer entity: MILTON BUYERS DUBAI
- Steps:
  1. Log in as Buyer
  2. Navigate to Suppliers module
- Expected Result: Page loads showing Total Suppliers, Healthy Suppliers, Need Attention, and Critical Issues tiles with correct counts
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-TILE-01-SUPPLIERS-PAGE-LOADS-WITH-FOUR-SUMMARY-TILES.spec.ts`
- Notes: Manual: TC-FUNC-001. Latest result: Passes.

### TC-AS-TILE-02-TOTAL-SUPPLIERS-MATCHES-THE-GRID-ROWS — The Total Suppliers tile equals the number of supplier rows in the grid
- Priority: High
- Type: Positive
- Preconditions: Suppliers module is loaded
- Test Data: N/A
- Steps:
  1. Navigate to Suppliers
  2. Count rows in grid
  3. Compare with Total Suppliers tile value
- Expected Result: Tile count equals number of supplier rows displayed in the grid
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-TILE-02-TOTAL-SUPPLIERS-MATCHES-THE-GRID-ROWS.spec.ts`
- Notes: Manual: TC-FUNC-002. Latest result: Passes.

### TC-AS-TILE-03-HEALTHY-SUPPLIERS-COUNTS-GOOD-ONLY — The Healthy Suppliers tile equals the number of suppliers with the GOOD badge
- Priority: Medium
- Type: Positive
- Preconditions: Suppliers module is loaded with mixed health statuses
- Test Data: N/A
- Steps:
  1. Navigate to Suppliers
  2. Filter/count suppliers with GOOD badge
  3. Compare with Healthy Suppliers tile
- Expected Result: Tile value equals number of suppliers with GOOD health badge
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-TILE-03-HEALTHY-SUPPLIERS-COUNTS-GOOD-ONLY.spec.ts`
- Notes: Manual: TC-FUNC-003. Latest result: Passes.

### TC-AS-TILE-04-NEED-ATTENTION-AND-CRITICAL-MATCH-THE-BADGES — Need Attention counts AVERAGE suppliers and Critical Issues counts POOR suppliers
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Sign in as the Buyer and open Suppliers from the side menu
  2. Read the four summary tiles and the supplier grid
  3. Compare them as the title says
- Expected Result: Need Attention counts AVERAGE suppliers and Critical Issues counts POOR suppliers.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-TILE-04-NEED-ATTENTION-AND-CRITICAL-MATCH-THE-BADGES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-TILE-05-SUPPLIERS-WITH-NO-DATA-ARE-ONLY-IN-THE-TOTAL — A supplier with no invoices counts in Total Suppliers but in none of the three health tiles
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Sign in as the Buyer and open Suppliers from the side menu
  2. Read the four summary tiles and the supplier grid
  3. Compare them as the title says
- Expected Result: A supplier with no invoices counts in Total Suppliers but in none of the three health tiles.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-TILE-05-SUPPLIERS-WITH-NO-DATA-ARE-ONLY-IN-THE-TOTAL.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-SEARCH-01-SEARCH-FILTERS-THE-GRID-BY-NAME — Typing PRODUBAI in Search Suppliers leaves only the matching supplier rows
- Priority: High
- Type: Positive
- Preconditions: Suppliers grid has multiple supplier rows
- Test Data: Search text: PRODUBAI
- Steps:
  1. Enter a valid supplier name (e.g. 'PRODUBAI') in Search Suppliers box
- Expected Result: Grid updates live to show only suppliers matching the entered name
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-01-SEARCH-FILTERS-THE-GRID-BY-NAME.spec.ts`
- Notes: Manual: TC-FUNC-004. Latest result: Passes.

### TC-AS-SEARCH-02-SEARCH-WITH-NO-MATCH-SHOWS-NO-ROWS — A supplier name that does not exist leaves no rows and raises no error
- Priority: Medium
- Type: Negative
- Preconditions: Suppliers grid is loaded
- Test Data: Search text: ZZZNOTAREALSUPPLIER
- Steps:
  1. Enter a supplier name that does not exist (e.g. 'ZZZNOTAREALSUPPLIER')
- Expected Result: Grid shows an empty state / no matching results, no error thrown
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-02-SEARCH-WITH-NO-MATCH-SHOWS-NO-ROWS.spec.ts`
- Notes: Manual: TC-FUNC-005. Latest result: Passes.

### TC-AS-SEARCH-03-SEARCH-IGNORES-UPPER-AND-LOWER-CASE — Searching in lower case and in upper case finds the same suppliers
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Type the text named in the title in Search Suppliers
  3. Read the rows and the page, then clear the box
- Expected Result: Searching in lower case and in upper case finds the same suppliers.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-03-SEARCH-IGNORES-UPPER-AND-LOWER-CASE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-SEARCH-04-CLEARING-THE-SEARCH-RESTORES-ALL-SUPPLIERS — Emptying the search box brings every supplier back
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Type the text named in the title in Search Suppliers
  3. Read the rows and the page, then clear the box
- Expected Result: Emptying the search box brings every supplier back.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-04-CLEARING-THE-SEARCH-RESTORES-ALL-SUPPLIERS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-SEARCH-05-NO-MATCH-MESSAGE-IS-NOT-MISLEADING — A search with no match does not tell the buyer they have not added any suppliers
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Type the text named in the title in Search Suppliers
  3. Read the rows and the page, then clear the box
- Expected Result: A search with no match does not tell the buyer they have not added any suppliers.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-05-NO-MATCH-MESSAGE-IS-NOT-MISLEADING.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). VERIFIED 2026-10-21: a search with no match shows "You haven’t added or mapped any suppliers yet" and all four tiles drop to 0. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-SEARCH-06-SCRIPT-AND-SQL-TEXT-IN-THE-SEARCH-IS-HARMLESS — Script text and SQL text typed in the search find nothing, raise no pop-up and the list comes back
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Type the text named in the title in Search Suppliers
  3. Read the rows and the page, then clear the box
- Expected Result: Script text and SQL text typed in the search find nothing, raise no pop-up and the list comes back.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-06-SCRIPT-AND-SQL-TEXT-IN-THE-SEARCH-IS-HARMLESS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-CRIT-01-STATUS-CRITERIA-LINK-OPENS-THE-HEALTH-CRITERIA-POPUP — The Status Criteria Reference link opens the Health Criteria Reference pop-up
- Priority: Medium
- Type: Positive
- Preconditions: Suppliers module is loaded
- Test Data: N/A
- Steps:
  1. Click 'Click here to know the Status Criteria Reference' link
- Expected Result: Health Criteria Reference popover opens displaying GOOD/AVERAGE/POOR threshold table
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-CRIT-01-STATUS-CRITERIA-LINK-OPENS-THE-HEALTH-CRITERIA-POPUP.spec.ts`
- Notes: Manual: TC-FUNC-006. Latest result: Passes.

### TC-AS-CRIT-02-POPUP-SHOWS-THE-GOOD-AVERAGE-POOR-THRESHOLDS — The pop-up lists GOOD, AVERAGE and POOR with their settlement, payment and pending thresholds
- Priority: Medium
- Type: Positive
- Preconditions: Health Criteria popover is open
- Test Data: N/A
- Steps:
  1. Review Overall Settlement, Payment in Threshold, Pending Payment, Pending Threshold columns for each status
- Expected Result: Values match documented thresholds (GOOD >80% settlement, etc.)
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-CRIT-02-POPUP-SHOWS-THE-GOOD-AVERAGE-POOR-THRESHOLDS.spec.ts`
- Notes: Manual: TC-FUNC-007. Latest result: Passes.

### TC-AS-GRID-01-ROW-ARROW-EXPANDS-THE-THREE-PANELS — Opening a supplier row shows Settlement Timeline, Pending Analysis and Health Overview
- Priority: High
- Type: Positive
- Preconditions: Suppliers grid has at least one supplier row
- Test Data: N/A
- Steps:
  1. Click on a supplier row
- Expected Result: Row expands inline showing all three sub-panels with correct data
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-01-ROW-ARROW-EXPANDS-THE-THREE-PANELS.spec.ts`
- Notes: Manual: TC-FUNC-008. LIVE: only the arrow at the start of the row opens it; clicking the supplier name does nothing (OQ-AS-2). Latest result: Passes.

### TC-AS-GRID-02-ROW-ARROW-AGAIN-COLLAPSES-THE-PANEL — Pressing the arrow of an open supplier row closes the panel again
- Priority: Low
- Type: Positive
- Preconditions: A supplier row is currently expanded
- Test Data: N/A
- Steps:
  1. Click the expanded supplier row again
- Expected Result: Panel collapses back to the standard grid row
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-02-ROW-ARROW-AGAIN-COLLAPSES-THE-PANEL.spec.ts`
- Notes: Manual: TC-FUNC-009. Latest result: Passes.

### TC-AS-GRID-03-SUPPLIER-WITHOUT-INVOICES-SHOWS-NO-DATA — A supplier with zero invoices has the health badge NO DATA
- Priority: Medium
- Type: Positive
- Preconditions: A supplier exists with zero invoices
- Test Data: Supplier with Total Invoices = 0
- Steps:
  1. Navigate to Suppliers grid
  2. Locate supplier with 0 invoices
- Expected Result: Health column shows 'NO DATA' badge instead of GOOD/AVERAGE/POOR
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-03-SUPPLIER-WITHOUT-INVOICES-SHOWS-NO-DATA.spec.ts`
- Notes: Manual: TC-FUNC-010. Latest result: Passes.

### TC-AS-GRID-04-BUYERS-OWN-ENTITY-IS-NOT-IN-ITS-SUPPLIER-GRID — The logged-in buyer’s own business does not appear as a supplier row
- Priority: Medium
- Type: Negative
- Preconditions: Buyer is logged into own entity (e.g. MILTON BUYERS DUBAI)
- Test Data: N/A
- Steps:
  1. Navigate to Suppliers grid
  2. Check for a row matching the logged-in buyer's own name
- Expected Result: Buyer's own entity should NOT appear as a supplier row (flagged as possible data-scoping defect if it does)
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-04-BUYERS-OWN-ENTITY-IS-NOT-IN-ITS-SUPPLIER-GRID.spec.ts`
- Notes: Manual: TC-FUNC-021. VERIFIED 2026-10-21: the grid has a row "MILTON BUYERS" (0 invoices, NO DATA), the buyer’s own business name shown in the page header. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-GRID-05-ACTION-ICONS-OPEN-THE-RIGHT-SCREEN — The View Details icon opens the supplier detail and the Edit icon opens the edit form of that supplier
- Priority: Medium
- Type: Positive
- Preconditions: Suppliers grid has at least one row
- Test Data: N/A
- Steps:
  1. Click the view/edit icon in the Actions column for a supplier
- Expected Result: Correct screen (Supplier Detail or Edit Supplier) opens for that supplier
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-05-ACTION-ICONS-OPEN-THE-RIGHT-SCREEN.spec.ts`
- Notes: Manual: TC-FUNC-022. VERIFIED 2026-10-21: the View icon works; the Edit icon opens an EMPTY Add New Supplier pop-up instead of an edit form. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-GRID-06-GRID-HAS-THE-DOCUMENTED-COLUMNS — The supplier grid has the columns Supplier, Total Invoices, Paid, Paid %, Pending, Overdue, Rejected, Health and Actions
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Use the grid as the title says (arrow, icons, rows)
  3. Read the result
- Expected Result: The supplier grid has the columns Supplier, Total Invoices, Paid, Paid %, Pending, Overdue, Rejected, Health and Actions.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-06-GRID-HAS-THE-DOCUMENTED-COLUMNS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-GRID-07-PAID-PERCENT-MATCHES-PAID-OVER-INVOICES — Paid % of a supplier equals Paid divided by Total Invoices, rounded
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Use the grid as the title says (arrow, icons, rows)
  3. Read the result
- Expected Result: Paid % of a supplier equals Paid divided by Total Invoices, rounded.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-07-PAID-PERCENT-MATCHES-PAID-OVER-INVOICES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-GRID-08-OPEN-ROW-SHOWS-THE-DETAIL-FIGURES — The open row shows the settlement, pending and health figures
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Use the grid as the title says (arrow, icons, rows)
  3. Read the result
- Expected Result: The open row shows the settlement, pending and health figures.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-08-OPEN-ROW-SHOWS-THE-DETAIL-FIGURES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-GRID-09-DELETE-ICON-ONLY-FOR-SUPPLIERS-WITHOUT-INVOICES — Only suppliers with zero invoices have the Delete icon
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Use the grid as the title says (arrow, icons, rows)
  3. Read the result
- Expected Result: Only suppliers with zero invoices have the Delete icon.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-09-DELETE-ICON-ONLY-FOR-SUPPLIERS-WITHOUT-INVOICES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-01-VIEW-DETAILS-OPENS-THE-SUPPLIER-DETAIL-PAGE — The View Details icon opens the detail page of that supplier with the six invoice tiles
- Priority: High
- Type: Positive
- Preconditions: Suppliers grid is loaded
- Test Data: Supplier: PRODUBAI AIRLINES
- Steps:
  1. Click on a supplier name or its action icon
- Expected Result: Detail view opens scoped to that supplier with Invoices Count, Total Invoice Amount, Total Settled Amount, Withdrawn Count/Amount, and Pending Amount tiles
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-01-VIEW-DETAILS-OPENS-THE-SUPPLIER-DETAIL-PAGE.spec.ts`
- Notes: Manual: TC-FUNC-011. LIVE: clicking the supplier name does nothing; the icon is the way in (OQ-AS-2). Latest result: Passes.

### TC-AS-DET-02-INVOICE-GRID-HAS-THE-SEVEN-COLUMNS-WITH-DATA — The supplier’s invoice grid shows Invoice Number, Date, Due Date, Amount, Currency, Overdue days and Payment Status, filled
- Priority: High
- Type: Positive
- Preconditions: Supplier Detail view is open
- Test Data: N/A
- Steps:
  1. Review the invoice grid below the tiles
- Expected Result: All listed columns are present and populated correctly for the selected supplier
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-02-INVOICE-GRID-HAS-THE-SEVEN-COLUMNS-WITH-DATA.spec.ts`
- Notes: Manual: TC-FUNC-012. Latest result: Passes.

### TC-AS-DET-03-INVOICE-FILTER-FINDS-THE-INVOICE — Typing an invoice number in the filter box leaves only that invoice, and clearing it brings the page back
- Priority: Medium
- Type: Positive
- Preconditions: Supplier Detail view is open with multiple invoices
- Test Data: Sample invoice number
- Steps:
  1. Enter an invoice number in the search/filter field
- Expected Result: Grid filters live to show only the matching invoice(s)
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-03-INVOICE-FILTER-FINDS-THE-INVOICE.spec.ts`
- Notes: Manual: TC-FUNC-013. Latest result: Passes.

### TC-AS-DET-04-INVOICE-PAGING-SHOWS-THE-NEXT-INVOICES-WITHOUT-DUPLICATES — Page 2 of the invoice grid shows rows 11 to 20 with no invoice repeated from page 1
- Priority: Medium
- Type: Positive
- Preconditions: Supplier has invoice count exceeding one page
- Test Data: N/A
- Steps:
  1. Navigate to next page in invoice grid
- Expected Result: Next set of invoices loads correctly without duplication or data loss
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-04-INVOICE-PAGING-SHOWS-THE-NEXT-INVOICES-WITHOUT-DUPLICATES.spec.ts`
- Notes: Manual: TC-FUNC-014. Latest result: Passes.

### TC-AS-DET-05-PROFILE-SHOWS-THE-SUPPLIER-DETAILS-READ-ONLY — The Profile tab shows Business Name, City, Licence, Country, TRN, Business Email and Supplier Unique ID without any input box
- Priority: High
- Type: Positive
- Preconditions: Suppliers grid is loaded
- Test Data: N/A
- Steps:
  1. Select a supplier
  2. Observe summary panel
- Expected Result: Read-only panel shows Business Name, City, Commercial License Number, Country, TRN Number, Business Email, Supplier Unique ID
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-05-PROFILE-SHOWS-THE-SUPPLIER-DETAILS-READ-ONLY.spec.ts`
- Notes: Manual: TC-FUNC-015. Latest result: Passes.

### TC-AS-DET-06-LICENCE-AND-TRN-ARE-MASKED-ON-THE-PROFILE — The Commercial License Number and TRN Number are masked except the last four characters
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: The Commercial License Number and TRN Number are masked except the last four characters.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-06-LICENCE-AND-TRN-ARE-MASKED-ON-THE-PROFILE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-07-INVOICES-COUNT-TILE-MATCHES-THE-GRID-TOTAL — The Invoices Count tile equals the total in "Showing x to y of N"
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: The Invoices Count tile equals the total in "Showing x to y of N".
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-07-INVOICES-COUNT-TILE-MATCHES-THE-GRID-TOTAL.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-08-INVOICE-PAGE-SIZE-SHOWS-THAT-MANY-ROWS — The page-size box offers 10, 20, 50 and 100 and choosing 50 shows 50 rows
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: The page-size box offers 10, 20, 50 and 100 and choosing 50 shows 50 rows.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-08-INVOICE-PAGE-SIZE-SHOWS-THAT-MANY-ROWS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-09-INVOICE-FILTER-WITH-NO-MATCH-SAYS-NO-DATA — A filter value that matches no invoice shows "No data available" and the page recovers
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: A filter value that matches no invoice shows "No data available" and the page recovers.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-09-INVOICE-FILTER-WITH-NO-MATCH-SAYS-NO-DATA.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-10-FILTER-UPDATES-THE-SHOWING-TOTAL — After filtering to one invoice, "Showing ... of N" says 1
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: After filtering to one invoice, "Showing ... of N" says 1.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-10-FILTER-UPDATES-THE-SHOWING-TOTAL.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). VERIFIED 2026-10-21: with one row left the label still reads "Showing 1 to 10 of 1201". Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-EDIT-01-EDIT-FORM-OPENS-PREFILLED-WITH-THE-SUPPLIER-DATA — Edit Supplier opens the Update Details form already filled with the supplier’s current values
- Priority: High
- Type: Positive
- Preconditions: Read-only supplier summary panel is open
- Test Data: N/A
- Steps:
  1. Click 'Edit Supplier >' link
- Expected Result: Editable form opens with all fields pre-populated with the supplier's current values
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-01-EDIT-FORM-OPENS-PREFILLED-WITH-THE-SUPPLIER-DATA.spec.ts`
- Notes: Manual: TC-FUNC-016. VERIFIED 2026-10-21: the form opens EMPTY. The call that should fill it, GET /auth/users/getBuyerDetailsByBuyerId, answers 403. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-EDIT-02-SAVING-THE-EDIT-FORM-PERSISTS-THE-CHANGE — Changing the mobile number and saving the supplier is accepted by the server
- Priority: High
- Type: Positive
- Preconditions: Edit Supplier form is open
- Test Data: New mobile number
- Steps:
  1. Modify a field (e.g. Mobile Number)
  2. Save the form
- Expected Result: Change is saved and reflected when the supplier record is reopened
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-02-SAVING-THE-EDIT-FORM-PERSISTS-THE-CHANGE.spec.ts`
- Notes: Manual: TC-FUNC-017. VERIFIED 2026-10-21 on the shared QA supplier: the save sends only {"buyerCode": ...} and the server answers 403 "This business does not match the requested business type."; step 2 (Update Relationship Manager) has empty, disabled fields. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-EDIT-03-CLEARED-BUSINESS-NAME-BLOCKS-THE-SAVE — Clearing Business Name in the edit form is refused with "Business Name is required"
- Priority: High
- Type: Negative
- Preconditions: Edit Supplier form is open with pre-filled data
- Test Data: Business Name: (cleared)
- Steps:
  1. Clear the Business Name field
  2. Attempt to save
- Expected Result: Required field validation error is displayed; save is blocked
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-03-CLEARED-BUSINESS-NAME-BLOCKS-THE-SAVE.spec.ts`
- Notes: Manual: TC-VAL-011. Latest result: Passes.

### TC-AS-EDIT-04-EMPTY-MOBILE-NUMBER-BLOCKS-THE-SAVE — Leaving Mobile Number empty is refused with "Mobile Number is required."
- Priority: High
- Type: Negative
- Preconditions: Edit Supplier form is open
- Test Data: Mobile Number: (blank)
- Steps:
  1. Clear Mobile Number field
  2. Attempt to save
- Expected Result: Required field validation error is displayed; save is blocked
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-04-EMPTY-MOBILE-NUMBER-BLOCKS-THE-SAVE.spec.ts`
- Notes: Manual: TC-VAL-012. Latest result: Passes.

### TC-AS-EDIT-05-VALID-COUNTRY-CODE-AND-MOBILE-ARE-ACCEPTED — Country code +971 with mobile 501234567 passes the first step of the edit form
- Priority: Medium
- Type: Positive
- Preconditions: Edit Supplier form is open
- Test Data: Mobile: +971 501234567
- Steps:
  1. Select a valid country code (e.g. +971)
  2. Enter a valid mobile number
  3. Save
- Expected Result: No validation error; mobile number saved successfully
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-05-VALID-COUNTRY-CODE-AND-MOBILE-ARE-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-013. Latest result: Passes.

### TC-AS-EDIT-06-NON-NUMERIC-AGREED-PAYDAYS-IS-REFUSED — Typing letters in Agreed Paydays is refused with a message that a number is needed
- Priority: Medium
- Type: Negative
- Preconditions: Edit Supplier form is open
- Test Data: Agreed Paydays: abc
- Steps:
  1. Enter a non-numeric value in Agreed Paydays (e.g. 'abc')
  2. Attempt to save
- Expected Result: Validation error indicating numeric value required is displayed; save is blocked
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-06-NON-NUMERIC-AGREED-PAYDAYS-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-014. VERIFIED 2026-10-21: "abc" stays in the box and the form moves to step 2 with no message. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-EDIT-07-NUMERIC-AGREED-PAYDAYS-IS-ACCEPTED — Agreed Paydays 30 passes the first step of the edit form
- Priority: Low
- Type: Positive
- Preconditions: Edit Supplier form is open
- Test Data: Agreed Paydays: 30
- Steps:
  1. Enter a valid numeric value in Agreed Paydays (e.g. 30)
  2. Save
- Expected Result: No validation error; value saved successfully
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-07-NUMERIC-AGREED-PAYDAYS-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-015. Latest result: Passes.

### TC-AS-EDIT-08-EMPTY-ADDRESS-LINE-1-BLOCKS-THE-SAVE — Leaving Address Line 1 empty is refused with "Address is required"
- Priority: Medium
- Type: Negative
- Preconditions: Edit Supplier form is open
- Test Data: Address Line 1: (blank)
- Steps:
  1. Clear Address Line 1 field
  2. Attempt to save
- Expected Result: Required field validation error is displayed; save is blocked
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-08-EMPTY-ADDRESS-LINE-1-BLOCKS-THE-SAVE.spec.ts`
- Notes: Manual: TC-VAL-016. Latest result: Passes.

### TC-AS-EDIT-09-EMPTY-CITY-BLOCKS-THE-SAVE — Leaving City empty is refused with "City is required"
- Priority: Medium
- Type: Negative
- Preconditions: Edit Supplier form is open
- Test Data: City: (blank)
- Steps:
  1. Clear City field
  2. Attempt to save
- Expected Result: Required field validation error is displayed; save is blocked
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-09-EMPTY-CITY-BLOCKS-THE-SAVE.spec.ts`
- Notes: Manual: TC-VAL-017. Latest result: Passes.

### TC-AS-EDIT-10-EDIT-FORM-DOES-NOT-CALL-A-SUPPLIER-A-BUYER — The form for editing a supplier is titled and labelled for a supplier, not for a buyer
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open a supplier’s details and press Edit Supplier
  2. Fill or clear the fields named in the title and press Update and Proceed
  3. Read the messages
- Expected Result: The form for editing a supplier is titled and labelled for a supplier, not for a buyer.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-10-EDIT-FORM-DOES-NOT-CALL-A-SUPPLIER-A-BUYER.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). VERIFIED 2026-10-21: the form is titled "Update Buyer Details" and its boxes are called Buyer Commercial License Number, Buyer TRN Number, Buyer Unique ID and Buyer Email. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-EDIT-11-MOBILE-NUMBER-TAKES-DIGITS-ONLY-AND-NINE-AT-MOST — Letters are not accepted in Mobile Number and no more than nine digits are kept
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open a supplier’s details and press Edit Supplier
  2. Fill or clear the fields named in the title and press Update and Proceed
  3. Read the messages
- Expected Result: Letters are not accepted in Mobile Number and no more than nine digits are kept.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-11-MOBILE-NUMBER-TAKES-DIGITS-ONLY-AND-NINE-AT-MOST.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-EDIT-12-COUNTRY-CODE-LIST-OFFERS-971-AND-THE-GULF-CODES — The country-code list offers +971 and the other listed codes
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open a supplier’s details and press Edit Supplier
  2. Fill or clear the fields named in the title and press Update and Proceed
  3. Read the messages
- Expected Result: The country-code list offers +971 and the other listed codes.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-12-COUNTRY-CODE-LIST-OFFERS-971-AND-THE-GULF-CODES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-EDIT-13-INVALID-EMAIL-IS-REFUSED — An email like abc@ is refused with "Please enter a valid email address"
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open a supplier’s details and press Edit Supplier
  2. Fill or clear the fields named in the title and press Update and Proceed
  3. Read the messages
- Expected Result: An email like abc@ is refused with "Please enter a valid email address".
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-13-INVALID-EMAIL-IS-REFUSED.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-EDIT-14-EMPTY-FORM-LISTS-EVERY-REQUIRED-FIELD — Pressing Update and Proceed on the empty form names every mandatory field
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open a supplier’s details and press Edit Supplier
  2. Fill or clear the fields named in the title and press Update and Proceed
  3. Read the messages
- Expected Result: Pressing Update and Proceed on the empty form names every mandatory field.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-14-EMPTY-FORM-LISTS-EVERY-REQUIRED-FIELD.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-01-ADD-SUPPLIER-BUTTON-OPENS-THE-ADD-NEW-SUPPLIER-POPUP — Add Supplier + opens the Add New Supplier pop-up with its six fields and the Add Supplier button
- Priority: High
- Type: Positive
- Preconditions: Suppliers module is loaded
- Test Data: N/A
- Steps:
  1. Click 'Add Supplier +' button
- Expected Result: Add New Supplier' modal opens with all required fields
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-01-ADD-SUPPLIER-BUTTON-OPENS-THE-ADD-NEW-SUPPLIER-POPUP.spec.ts`
- Notes: Manual: TC-FUNC-018. Latest result: Passes.

### TC-AS-ADD-02-VALID-SUPPLIER-IS-CREATED-AND-APPEARS-IN-THE-GRID — Adding a supplier with all mandatory fields creates it, shows it in the grid and opens its profile
- Priority: High
- Type: Positive
- Preconditions: Add New Supplier modal is open
- Test Data: Valid supplier business name, license no., TRN, unique ID, email, country
- Steps:
  1. Fill all mandatory fields with valid data
  2. Click 'Add Supplier >'
- Expected Result: New supplier is created and appears as a new row in the Suppliers grid
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-02-VALID-SUPPLIER-IS-CREATED-AND-APPEARS-IN-THE-GRID.spec.ts`
- Notes: Manual: TC-FUNC-019. REAL CREATION: a supplier cannot be deleted in UAT, so every run leaves one QA-AUTO-SUP-... supplier behind (owner decision 2026-10-21). The server message reads "New {} supplier created..." with an unfilled {} (KI-AS-010). Latest result: Passes.

### TC-AS-ADD-03-CLOSING-THE-POPUP-CREATES-NOTHING — Closing the pop-up with the X after typing creates no supplier
- Priority: Low
- Type: Negative
- Preconditions: Add New Supplier modal is open with partial data entered
- Test Data: Partial form data
- Steps:
  1. Click close/cancel on the modal
- Expected Result: Modal closes without creating a supplier record; no data is saved
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-03-CLOSING-THE-POPUP-CREATES-NOTHING.spec.ts`
- Notes: Manual: TC-FUNC-020. Latest result: Passes.

### TC-AS-ADD-04-POPUP-FIELDS-HAVE-MARKERS-AND-LIMITS — Every field of the pop-up is marked mandatory and Business Name, Licence and TRN stop at 80, 30 and 30 characters
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: Every field of the pop-up is marked mandatory and Business Name, Licence and TRN stop at 80, 30 and 30 characters.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-04-POPUP-FIELDS-HAVE-MARKERS-AND-LIMITS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-05-SIDE-MENU-ADD-SUPPLIER-OPENS-THE-SAME-POPUP — The Add Supplier link in the side menu opens the same Add New Supplier pop-up
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: The Add Supplier link in the side menu opens the same Add New Supplier pop-up.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-05-SIDE-MENU-ADD-SUPPLIER-OPENS-THE-SAME-POPUP.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-06-EMPTY-SUBMIT-LISTS-EVERY-MANDATORY-FIELD — Pressing Add Supplier on the empty pop-up names the six mandatory fields and sends nothing
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: Pressing Add Supplier on the empty pop-up names the six mandatory fields and sends nothing.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-06-EMPTY-SUBMIT-LISTS-EVERY-MANDATORY-FIELD.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-07-LICENCE-OR-TRN-OF-AN-EXISTING-SUPPLIER-IS-REFUSED — Adding a supplier whose Licence and TRN already exist is refused as an existing mapping and creates nothing
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: Adding a supplier whose Licence and TRN already exist is refused as an existing mapping and creates nothing.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-07-LICENCE-OR-TRN-OF-AN-EXISTING-SUPPLIER-IS-REFUSED.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). The licence 1234567890 and TRN 100123456700003 belong to the shared QA supplier created on 2026-10-21. Latest result: Passes.

### TC-AS-VAL-01-EMPTY-BUSINESS-NAME-IS-REFUSED — Leaving Supplier Business Name empty is refused with "Supplier Business Name is required." and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: Business Name: (blank)
- Steps:
  1. Leave Supplier Business Name blank
  2. Click 'Add Supplier >'
- Expected Result: Inline error 'Supplier Business Name is required.' is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-01-EMPTY-BUSINESS-NAME-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-001. Latest result: Passes.

### TC-AS-VAL-03-EMPTY-COMMERCIAL-LICENSE-IS-REFUSED — Leaving Supplier Commercial License No. empty is refused with "Supplier Commercial License Number is required." and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: License No.: (blank)
- Steps:
  1. Leave Commercial License No. blank
  2. Click 'Add Supplier >'
- Expected Result: Required field validation error is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-03-EMPTY-COMMERCIAL-LICENSE-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-003. Latest result: Passes.

### TC-AS-VAL-04-EMPTY-TRN-NUMBER-IS-REFUSED — Leaving Supplier TRN Number empty is refused with "Supplier TRN Number is required." and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: TRN Number: (blank)
- Steps:
  1. Leave TRN Number blank
  2. Click 'Add Supplier >'
- Expected Result: Required field validation error is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-04-EMPTY-TRN-NUMBER-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-004. Latest result: Passes.

### TC-AS-VAL-05-EMPTY-UNIQUE-ID-IS-REFUSED — Leaving Supplier Unique ID empty is refused with "Supplier Unique ID is required." and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: Unique ID: (blank)
- Steps:
  1. Leave Supplier Unique ID blank
  2. Click 'Add Supplier >'
- Expected Result: Required field validation error is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-05-EMPTY-UNIQUE-ID-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-005. Latest result: Passes.

### TC-AS-VAL-06-EMPTY-EMAIL-IS-REFUSED — Leaving Supplier Email empty is refused with "Supplier Email is required." and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: Email: (blank)
- Steps:
  1. Leave Supplier Email blank
  2. Click 'Add Supplier >'
- Expected Result: Required field validation error is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-06-EMPTY-EMAIL-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-006. Latest result: Passes.

### TC-AS-VAL-02-VALID-BUSINESS-NAME-IS-ACCEPTED — A valid Business Name (PRODUBAI AIRLINES) passes validation and is sent
- Priority: High
- Type: Positive
- Preconditions: Add New Supplier modal is open
- Test Data: Business Name: PRODUBAI AIRLINES
- Steps:
  1. Enter a valid Supplier Business Name
  2. Fill remaining mandatory fields
  3. Click 'Add Supplier >'
- Expected Result: No validation error for Business Name; field value accepted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-02-VALID-BUSINESS-NAME-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-002. Checked locally: the create request is answered by the test, so no (permanent) supplier is created. Latest result: Passes.

### TC-AS-VAL-08-VALID-EMAIL-IS-ACCEPTED — A valid email (contact@produbai.com) passes validation and is sent
- Priority: Medium
- Type: Positive
- Preconditions: Add New Supplier modal is open
- Test Data: Email: contact@produbai.com
- Steps:
  1. Enter a valid email (e.g. 'contact@produbai.com')
  2. Fill remaining mandatory fields
  3. Click 'Add Supplier >'
- Expected Result: No validation error for Email field; value accepted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-08-VALID-EMAIL-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-008. Checked locally: the create request is answered by the test, so no (permanent) supplier is created. Latest result: Passes.

### TC-AS-VAL-10-VALID-COUNTRY-IS-ACCEPTED — A recognised country (United Arab Emirates) passes validation and is sent
- Priority: Medium
- Type: Positive
- Preconditions: Add New Supplier modal is open
- Test Data: Country: United Arab Emirates
- Steps:
  1. Enter a valid country (e.g. 'United Arab Emirates')
  2. Fill remaining mandatory fields
  3. Click 'Add Supplier >'
- Expected Result: No validation error for Country field; value accepted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-10-VALID-COUNTRY-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-010. Checked locally: the create request is answered by the test, so no (permanent) supplier is created. Latest result: Passes.

### TC-AS-VAL-07-INVALID-EMAIL-FORMAT-IS-REFUSED — The email abc@ is refused with "Invalid Supplier Email." and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: Email: abc@
- Steps:
  1. Enter an invalid email format (e.g. 'abc@')
  2. Click 'Add Supplier >'
- Expected Result: Validation error indicating invalid email format is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-07-INVALID-EMAIL-FORMAT-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-007. Latest result: Passes.

### TC-AS-VAL-09-UNRECOGNISED-COUNTRY-IS-REFUSED — The country XYZLAND is refused with "Enter a valid country name" and no supplier is created
- Priority: High
- Type: Negative
- Preconditions: Add New Supplier modal is open
- Test Data: Country: XYZLAND
- Steps:
  1. Enter an invalid/unrecognized value in Country field
  2. Click 'Add Supplier >'
- Expected Result: Inline error 'Enter a valid country name' is displayed; form is not submitted
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-09-UNRECOGNISED-COUNTRY-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-009. VERIFIED 2026-10-21: the browser does not check the country; the server rejects it and the pop-up shows its message. Latest result: Passes.

### TC-AS-VAL-11-OVER-LONG-VALUES-ARE-CUT-IN-THE-BOXES — A 300-character Business Name is cut to 80 characters (and Licence and TRN to 30) instead of being accepted whole
- Priority: Low
- Type: Edge
- Preconditions: Add New Supplier modal is open
- Test Data: Business Name: 300-character string
- Steps:
  1. Enter a Business Name exceeding the field's max length (e.g. 300 characters)
  2. Click 'Add Supplier >'
- Expected Result: System should truncate or show a max-length validation error rather than accepting/crashing (to confirm with BA/Dev)
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-VAL-11-OVER-LONG-VALUES-ARE-CUT-IN-THE-BOXES.spec.ts`
- Notes: Manual: TC-VAL-020. Latest result: Passes.

### TC-AS-VAL-12-DUPLICATE-UNIQUE-ID-IS-REFUSED — A Unique ID that already belongs to a supplier is refused
- Priority: High
- Type: Negative
- Preconditions: not executed (see Notes).
- Test Data: Unique ID: (duplicate of existing supplier)
- Steps:
  1. Enter the same Unique ID as an existing supplier
  2. Click 'Add Supplier >'
- Expected Result: System should reject with a duplicate-ID validation error, or clearly define expected behaviour (to confirm with BA/Dev)
- Automation script path: `source/web/chrome/specs/Add Supplier/Not Executed/AS-VAL-12-DUPLICATE-UNIQUE-ID-IS-REFUSED.spec.ts`
- Notes: Manual: TC-VAL-018. NOT EXECUTED: NOT EXECUTED: when it fails the supplier is really created, and a created supplier cannot be deleted in UAT, so every run would add a permanent QA supplier. VERIFIED 2026-10-21 (once, by hand): a supplier with the Unique ID of an existing one and a new Licence and TRN was ACCEPTED and created (KI-AS-011). The server only refuses a repeated Licence/TRN. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Not executed.

### TC-AS-VAL-13-SPECIAL-CHARACTERS-IN-BUSINESS-NAME-ARE-REFUSED-OR-CLEANED — The name @@@### is refused or cleaned, not stored as typed
- Priority: Low
- Type: Negative
- Preconditions: not executed (see Notes).
- Test Data: Business Name: @@@###
- Steps:
  1. Enter special characters in Business Name (e.g. '@@@###')
  2. Click 'Add Supplier >'
- Expected Result: System should either reject invalid characters with a clear error, or sanitize input as per business rule (to confirm with BA/Dev)
- Automation script path: `source/web/chrome/specs/Add Supplier/Not Executed/AS-VAL-13-SPECIAL-CHARACTERS-IN-BUSINESS-NAME-ARE-REFUSED-OR-CLEANED.spec.ts`
- Notes: Manual: TC-VAL-019. NOT EXECUTED: NOT EXECUTED: when it fails the supplier is really created, and a created supplier cannot be deleted in UAT. VERIFIED 2026-10-21 (once, by hand): the name "@@@###mvhprwc7" was accepted and stored as typed (KI-AS-012). Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Not executed.

### TC-AS-DEL-01-DELETE-ICON-ASKS-FOR-CONFIRMATION-WITH-THE-NAME — The Delete icon asks "Delete Supplier?" and names the supplier
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Press the Delete icon of a supplier without invoices
  3. Answer the question as the title says and read the result
- Expected Result: The Delete icon asks "Delete Supplier?" and names the supplier.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DEL-01-DELETE-ICON-ASKS-FOR-CONFIRMATION-WITH-THE-NAME.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DEL-02-CANCEL-KEEPS-THE-SUPPLIER — Cancel in the Delete Supplier question keeps the supplier and sends no delete
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Press the Delete icon of a supplier without invoices
  3. Answer the question as the title says and read the result
- Expected Result: Cancel in the Delete Supplier question keeps the supplier and sends no delete.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DEL-02-CANCEL-KEEPS-THE-SUPPLIER.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-DEL-03-CONFIRMED-DELETE-REMOVES-THE-SUPPLIER — Confirming Delete on a supplier with no invoices removes it from the list
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Press the Delete icon of a supplier without invoices
  3. Answer the question as the title says and read the result
- Expected Result: Confirming Delete on a supplier with no invoices removes it from the list.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DEL-03-CONFIRMED-DELETE-REMOVES-THE-SUPPLIER.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). VERIFIED 2026-10-21: the delete answers HTTP 200 with {"code":500,"message":"Cannot delete supplier mapping. Mapping not found."} and the supplier stays. If this ever succeeds the shared QA supplier is gone and the edit scripts need a new one (AS-ADD-02 creates one). Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN — Opening the Suppliers page without being signed in goes to the login page
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open the Suppliers address without logging in
  2. Read the page that loads
- Expected Result: Opening the Suppliers page without being signed in goes to the login page.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-E2E-01-DASHBOARD-TO-SUPPLIER-PROFILE-AND-INVOICES — From the dashboard use the side menu to open Suppliers, find a supplier, open its profile and invoices and go back
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Sign in as the Buyer and start from the Dashboard
  2. Follow the journey in the title through the side menu and the Suppliers page
  3. Check each screen and the way back
- Expected Result: From the dashboard use the side menu to open Suppliers, find a supplier, open its profile and invoices and go back.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-E2E-01-DASHBOARD-TO-SUPPLIER-PROFILE-AND-INVOICES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-E2E-02-DASHBOARD-TO-ADD-SUPPLIER-POPUP-AND-BACK — From the dashboard the Add Supplier menu link opens the pop-up on the Suppliers page and the X closes it
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Sign in as the Buyer and start from the Dashboard
  2. Follow the journey in the title through the side menu and the Suppliers page
  3. Check each screen and the way back
- Expected Result: From the dashboard the Add Supplier menu link opens the pop-up on the Suppliers page and the X closes it.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-E2E-02-DASHBOARD-TO-ADD-SUPPLIER-POPUP-AND-BACK.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-E2E-03-EXPAND-OPEN-DETAIL-PAGE-INVOICES-AND-RETURN — Open a supplier row, open its detail, page through its invoices and return to the unchanged supplier list
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Sign in as the Buyer and start from the Dashboard
  2. Follow the journey in the title through the side menu and the Suppliers page
  3. Check each screen and the way back
- Expected Result: Open a supplier row, open its detail, page through its invoices and return to the unchanged supplier list.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-E2E-03-EXPAND-OPEN-DETAIL-PAGE-INVOICES-AND-RETURN.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-21)). Latest result: Passes.

### TC-AS-HDR-01-CURRENCY-MENU-OFFERS-AED-ONLY — The currency button on the Suppliers page lists AED as the only currency
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Click the currency button in the header
  3. Read the list
- Expected Result: The currency button on the Suppliers page lists AED as the only currency.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-HDR-01-CURRENCY-MENU-OFFERS-AED-ONLY.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-SEARCH-07-ARABIC-SYMBOL-SPACE-AND-LONG-SEARCHES-DO-NOT-BREAK-THE-PAGE — Arabic text, symbols, spaces only and 500 characters in the search leave the page working and the list comes back
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Type the text named in the title in Search Suppliers
  3. Read the rows and the page, then clear the box
- Expected Result: Arabic text, symbols, spaces only and 500 characters in the search leave the page working and the list comes back.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-SEARCH-07-ARABIC-SYMBOL-SPACE-AND-LONG-SEARCHES-DO-NOT-BREAK-THE-PAGE.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-CRIT-03-CRITERIA-POPUP-CLOSES — The Health Criteria Reference pop-up can be closed
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Click "Click here to know the Status Criteria Reference"
  3. Read the pop-up
- Expected Result: The Health Criteria Reference pop-up can be closed.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-CRIT-03-CRITERIA-POPUP-CLOSES.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-GRID-10-ROW-FIGURES-ARE-CONSISTENT — In every supplier row Paid and Pending do not exceed Total Invoices and Overdue does not exceed Pending
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Use the grid as the title says (arrow, icons, rows)
  3. Read the result
- Expected Result: In every supplier row Paid and Pending do not exceed Total Invoices and Overdue does not exceed Pending.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-10-ROW-FIGURES-ARE-CONSISTENT.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-GRID-11-OPEN-ROW-FIGURES-MATCH-THE-ROW — The Total Pending and Rejected figures of the open row equal the Pending and Rejected columns of the row
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers
  2. Use the grid as the title says (arrow, icons, rows)
  3. Read the result
- Expected Result: The Total Pending and Rejected figures of the open row equal the Pending and Rejected columns of the row.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-GRID-11-OPEN-ROW-FIGURES-MATCH-THE-ROW.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-11-SUPPLIER-WITHOUT-INVOICES-SHOWS-ZERO-TILES-AND-AN-EMPTY-MESSAGE — A supplier with no invoices shows all six invoice tiles as 0 and "No Invoices Found"
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: A supplier with no invoices shows all six invoice tiles as 0 and "No Invoices Found".
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-11-SUPPLIER-WITHOUT-INVOICES-SHOWS-ZERO-TILES-AND-AN-EMPTY-MESSAGE.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-12-EMPTY-INVOICE-LIST-SAYS-SHOWING-0-TO-0 — With no invoices the paging label reads "Showing 0 to 0 of 0"
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: With no invoices the paging label reads "Showing 0 to 0 of 0".
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-12-EMPTY-INVOICE-LIST-SAYS-SHOWING-0-TO-0.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). VERIFIED 2026-10-21: the label reads "Showing 1 to 0 of 0". Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-DET-13-MISSING-CITY-SHOWS-A-DASH-ON-THE-PROFILE — A supplier created without a City shows "-" for City on the profile
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: A supplier created without a City shows "-" for City on the profile.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-13-MISSING-CITY-SHOWS-A-DASH-ON-THE-PROFILE.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-14-INVOICE-DATES-AND-OVERDUE-DAYS-ARE-VALID — Invoice and due dates are written DD-Mon-YYYY and overdue days are never negative
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: Invoice and due dates are written DD-Mon-YYYY and overdue days are never negative.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-14-INVOICE-DATES-AND-OVERDUE-DAYS-ARE-VALID.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-15-PAYMENT-STATUS-IS-WRITTEN-IN-WORDS — The Payment Status column shows words such as "PARTIALLY PAID", not a code like PARTIALLY_PAID
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: The Payment Status column shows words such as "PARTIALLY PAID", not a code like PARTIALLY_PAID.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-15-PAYMENT-STATUS-IS-WRITTEN-IN-WORDS.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). VERIFIED 2026-10-21: the grid shows PARTIALLY_PAID (the Invoice Master and the reports write PARTIALLY PAID). Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-DET-16-INVOICE-HEADER-CLICK-SORTS-THE-GRID — Clicking the Invoice Number heading sorts the invoices ascending and a second click descending
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: Clicking the Invoice Number heading sorts the invoices ascending and a second click descending.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-16-INVOICE-HEADER-CLICK-SORTS-THE-GRID.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-DET-17-BROWSER-BACK-RETURNS-TO-THE-SUPPLIER-LIST — The browser Back button from the supplier detail returns to the supplier list
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press View Details on a supplier
  2. Use the Profile or Invoices tab as the title says
  3. Read the result
- Expected Result: The browser Back button from the supplier detail returns to the supplier list.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-DET-17-BROWSER-BACK-RETURNS-TO-THE-SUPPLIER-LIST.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-EDIT-15-CLOSE-X-LEAVES-THE-EDIT-FORM-WITHOUT-SAVING — The X on the edit form closes it, shows the profile again and sends no update
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open a supplier’s details and press Edit Supplier
  2. Fill or clear the fields named in the title and press Update and Proceed
  3. Read the messages
- Expected Result: The X on the edit form closes it, shows the profile again and sends no update.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-EDIT-15-CLOSE-X-LEAVES-THE-EDIT-FORM-WITHOUT-SAVING.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-08-POPUP-REOPENS-EMPTY-AFTER-CLOSING — After typing, getting errors and closing the X, the pop-up opens again empty and without messages
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: After typing, getting errors and closing the X, the pop-up opens again empty and without messages.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-08-POPUP-REOPENS-EMPTY-AFTER-CLOSING.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-09-ENTER-KEY-SUBMITS-THE-POPUP — Pressing Enter in the last field sends the Add Supplier request once
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: Pressing Enter in the last field sends the Add Supplier request once.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-09-ENTER-KEY-SUBMITS-THE-POPUP.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Checked locally: the create request is answered by the test, so no (permanent) supplier is created. Latest result: Passes.

### TC-AS-ADD-10-DOUBLE-CLICK-SENDS-ONE-CREATE-REQUEST — Double-clicking Add Supplier sends one create request, not two
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: Double-clicking Add Supplier sends one create request, not two.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-10-DOUBLE-CLICK-SENDS-ONE-CREATE-REQUEST.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). VERIFIED 2026-10-21: a double-click sends two requests. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-ADD-11-SPACES-ONLY-NAME-OR-UNIQUE-ID-ARE-REFUSED — A Business Name or Unique ID made only of spaces is refused as empty and nothing is sent
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: A Business Name or Unique ID made only of spaces is refused as empty and nothing is sent.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-11-SPACES-ONLY-NAME-OR-UNIQUE-ID-ARE-REFUSED.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-ADD-12-SPACES-AROUND-EMAIL-AND-COUNTRY-ARE-TRIMMED — Spaces typed around the email and the country are removed before the request is sent
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: Spaces typed around the email and the country are removed before the request is sent.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-12-SPACES-AROUND-EMAIL-AND-COUNTRY-ARE-TRIMMED.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Checked locally (nothing is created). VERIFIED 2026-10-21: the email is trimmed, but the Country is sent with the spaces that were typed. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-ADD-13-UNIQUE-ID-HAS-A-LENGTH-LIMIT — The Supplier Unique ID box stops long text (Business Name, Licence and TRN already do)
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: The Supplier Unique ID box stops long text (Business Name, Licence and TRN already do).
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-13-UNIQUE-ID-HAS-A-LENGTH-LIMIT.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). VERIFIED 2026-10-21: the box has no maxlength (Business Name 80, Licence 30, TRN 30 have one). Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-ADD-14-CREATE-FAILURE-SHOWS-THE-SERVER-MESSAGE-AND-CREATES-NOTHING — When the create request fails (HTTP 500) the server message is shown and the supplier list does not change
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers and press Add Supplier +
  2. Fill the pop-up as the title says and press Add Supplier
  3. Read the result and the supplier list
- Expected Result: When the create request fails (HTTP 500) the server message is shown and the supplier list does not change.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-ADD-14-CREATE-FAILURE-SHOWS-THE-SERVER-MESSAGE-AND-CREATES-NOTHING.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). The failure is simulated locally; nothing is written. Latest result: Passes.

### TC-AS-API-01-FAILING-SUPPLIER-LIST-SHOWS-AN-ERROR — When the supplier list cannot be loaded the page shows an error, not an empty supplier list
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Make the request named in the title fail with HTTP 500 (simulated locally, nothing is written)
  2. Open the page
  3. Read what the page shows
- Expected Result: When the supplier list cannot be loaded the page shows an error, not an empty supplier list.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-API-01-FAILING-SUPPLIER-LIST-SHOWS-AN-ERROR.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). VERIFIED 2026-10-21 with the failure simulated locally: the page shows Total Suppliers 0 and an Add Supplier button, no error. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-API-02-FAILING-INVOICE-LIST-SHOWS-AN-ERROR — When a supplier’s invoices cannot be loaded the page shows an error, not "No Invoices Found"
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Make the request named in the title fail with HTTP 500 (simulated locally, nothing is written)
  2. Open the page
  3. Read what the page shows
- Expected Result: When a supplier’s invoices cannot be loaded the page shows an error, not "No Invoices Found".
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-API-02-FAILING-INVOICE-LIST-SHOWS-AN-ERROR.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). VERIFIED 2026-10-21 with the failure simulated locally: all tiles read 0 and the grid says "No Invoices Found", no error. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-AS-RESP-01-SUPPLIERS-PAGE-FITS-A-PHONE-SCREEN — On a 390 x 844 screen the Suppliers page and the Add Supplier pop-up do not scroll sideways
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Open Suppliers on a 390 x 844 screen
  2. Open the Add Supplier pop-up
  3. Check for sideways scrolling
- Expected Result: On a 390 x 844 screen the Suppliers page and the Add Supplier pop-up do not scroll sideways.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-RESP-01-SUPPLIERS-PAGE-FITS-A-PHONE-SCREEN.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

### TC-AS-E2E-04-SEARCH-OPEN-ROW-VIEW-DETAILS-AND-RETURN — Search a supplier, open its row, open its details, check the profile and return to the full list
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI) and the Suppliers page open.
- Test Data: See the script (unique QA-AUTO values where a record is typed)
- Steps:
  1. Sign in as the Buyer and start from the Dashboard
  2. Follow the journey in the title through the side menu and the Suppliers page
  3. Check each screen and the way back
- Expected Result: Search a supplier, open its row, open its details, check the profile and return to the full list.
- Automation script path: `source/web/chrome/specs/Add Supplier/AS-E2E-04-SEARCH-OPEN-ROW-VIEW-DETAILS-AND-RETURN.spec.ts`
- Notes: No manual case (extra (page-level gap review 2026-10-21)). Latest result: Passes.

## Traceability: the 42 manual cases

| Manual case | Description (short) | Scenario script | Latest result |
|---|---|---|---|
| TC-FUNC-001 | Verify Suppliers page loads with all four summary tiles | AS-TILE-01-SUPPLIERS-PAGE-LOADS-WITH-FOUR-SUMMARY-TILES | Passes |
| TC-FUNC-002 | Verify Total Suppliers tile count matches number of rows in Suppliers grid | AS-TILE-02-TOTAL-SUPPLIERS-MATCHES-THE-GRID-ROWS | Passes |
| TC-FUNC-003 | Verify Healthy Suppliers tile reflects count of GOOD health suppliers only | AS-TILE-03-HEALTHY-SUPPLIERS-COUNTS-GOOD-ONLY | Passes |
| TC-FUNC-004 | Verify Search Suppliers box filters grid live by supplier name | AS-SEARCH-01-SEARCH-FILTERS-THE-GRID-BY-NAME | Passes |
| TC-FUNC-005 | Verify searching for a non-existent supplier name returns no rows | AS-SEARCH-02-SEARCH-WITH-NO-MATCH-SHOWS-NO-ROWS | Passes |
| TC-FUNC-006 | Verify 'Status Criteria Reference' link opens the Health Criteria popover | AS-CRIT-01-STATUS-CRITERIA-LINK-OPENS-THE-HEALTH-CRITERIA-POPUP | Passes |
| TC-FUNC-007 | Verify popover displays correct threshold values for GOOD, AVERAGE, POOR | AS-CRIT-02-POPUP-SHOWS-THE-GOOD-AVERAGE-POOR-THRESHOLDS | Passes |
| TC-FUNC-008 | Verify clicking a supplier row expands Settlement Timeline, Pending Analysis, and Health O | AS-GRID-01-ROW-ARROW-EXPANDS-THE-THREE-PANELS | Passes |
| TC-FUNC-009 | Verify clicking an expanded supplier row again collapses the panel | AS-GRID-02-ROW-ARROW-AGAIN-COLLAPSES-THE-PANEL | Passes |
| TC-FUNC-010 | Verify Health badge shows 'NO DATA' for a supplier with zero invoices | AS-GRID-03-SUPPLIER-WITHOUT-INVOICES-SHOWS-NO-DATA | Passes |
| TC-FUNC-011 | Verify selecting a supplier opens the Supplier Detail drill-down view | AS-DET-01-VIEW-DETAILS-OPENS-THE-SUPPLIER-DETAIL-PAGE | Passes |
| TC-FUNC-012 | Verify supplier-scoped invoice grid displays Invoice Number, Date, Due Date, Amount, Curre | AS-DET-02-INVOICE-GRID-HAS-THE-SEVEN-COLUMNS-WITH-DATA | Passes |
| TC-FUNC-013 | Verify search/filter within the supplier-scoped invoice grid works correctly | AS-DET-03-INVOICE-FILTER-FINDS-THE-INVOICE | Passes |
| TC-FUNC-014 | Verify pagination works correctly on the supplier-scoped invoice grid | AS-DET-04-INVOICE-PAGING-SHOWS-THE-NEXT-INVOICES-WITHOUT-DUPLICATES | Passes |
| TC-FUNC-015 | Verify selecting a supplier opens read-only summary panel before edit | AS-DET-05-PROFILE-SHOWS-THE-SUPPLIER-DETAILS-READ-ONLY | Passes |
| TC-FUNC-016 | Verify 'Edit Supplier >' link opens the editable Update Details form pre-filled with exist | AS-EDIT-01-EDIT-FORM-OPENS-PREFILLED-WITH-THE-SUPPLIER-DATA | Fails (known defect) |
| TC-FUNC-017 | Verify updating a supplier field and saving persists the change | AS-EDIT-02-SAVING-THE-EDIT-FORM-PERSISTS-THE-CHANGE | Fails (known defect) |
| TC-FUNC-018 | Verify 'Add Supplier +' button opens the 'Add New Supplier' modal | AS-ADD-01-ADD-SUPPLIER-BUTTON-OPENS-THE-ADD-NEW-SUPPLIER-POPUP | Passes |
| TC-FUNC-019 | Verify submitting Add Supplier form with all mandatory fields creates a new supplier and i | AS-ADD-02-VALID-SUPPLIER-IS-CREATED-AND-APPEARS-IN-THE-GRID | Passes |
| TC-FUNC-020 | Verify Add Supplier modal can be closed/cancelled without creating a record | AS-ADD-03-CLOSING-THE-POPUP-CREATES-NOTHING | Passes |
| TC-FUNC-021 | Verify the buyer's own entity does not appear as a self-referencing row in its own Supplie | AS-GRID-04-BUYERS-OWN-ENTITY-IS-NOT-IN-ITS-SUPPLIER-GRID | Fails (known defect) |
| TC-FUNC-022 | Verify Actions column icons (view/edit) are clickable and navigate to the correct screen | AS-GRID-05-ACTION-ICONS-OPEN-THE-RIGHT-SCREEN | Fails (known defect) |
| TC-VAL-001 | Verify error is shown when Supplier Business Name is left blank | AS-VAL-01-EMPTY-BUSINESS-NAME-IS-REFUSED | Passes |
| TC-VAL-002 | Verify Add Supplier is accepted when a valid Business Name is entered | AS-VAL-02-VALID-BUSINESS-NAME-IS-ACCEPTED | Passes |
| TC-VAL-003 | Verify error is shown when Supplier Commercial License No. is left blank | AS-VAL-03-EMPTY-COMMERCIAL-LICENSE-IS-REFUSED | Passes |
| TC-VAL-004 | Verify error is shown when Supplier TRN Number is left blank | AS-VAL-04-EMPTY-TRN-NUMBER-IS-REFUSED | Passes |
| TC-VAL-005 | Verify error is shown when Supplier Unique ID is left blank | AS-VAL-05-EMPTY-UNIQUE-ID-IS-REFUSED | Passes |
| TC-VAL-006 | Verify error is shown when Supplier Email is left blank | AS-VAL-06-EMPTY-EMAIL-IS-REFUSED | Passes |
| TC-VAL-007 | Verify error is shown when Supplier Email is entered in an invalid format | AS-VAL-07-INVALID-EMAIL-FORMAT-IS-REFUSED | Passes |
| TC-VAL-008 | Verify Add Supplier is accepted when a valid email format is entered | AS-VAL-08-VALID-EMAIL-IS-ACCEPTED | Passes |
| TC-VAL-009 | Verify error 'Enter a valid country name' is shown for an invalid/unrecognized Country val | AS-VAL-09-UNRECOGNISED-COUNTRY-IS-REFUSED | Passes |
| TC-VAL-010 | Verify Add Supplier is accepted when a valid, recognized Country is entered | AS-VAL-10-VALID-COUNTRY-IS-ACCEPTED | Passes |
| TC-VAL-011 | Verify error is shown when Business Name is cleared in the Update Details form | AS-EDIT-03-CLEARED-BUSINESS-NAME-BLOCKS-THE-SAVE | Passes |
| TC-VAL-012 | Verify error is shown when Mobile Number is left blank | AS-EDIT-04-EMPTY-MOBILE-NUMBER-BLOCKS-THE-SAVE | Passes |
| TC-VAL-013 | Verify Edit Supplier is accepted with a valid country code and mobile number | AS-EDIT-05-VALID-COUNTRY-CODE-AND-MOBILE-ARE-ACCEPTED | Passes |
| TC-VAL-014 | Verify error is shown when Agreed Paydays contains a non-numeric value | AS-EDIT-06-NON-NUMERIC-AGREED-PAYDAYS-IS-REFUSED | Fails (known defect) |
| TC-VAL-015 | Verify Agreed Paydays accepts a valid numeric value | AS-EDIT-07-NUMERIC-AGREED-PAYDAYS-IS-ACCEPTED | Passes |
| TC-VAL-016 | Verify error is shown when Address Line 1 is left blank | AS-EDIT-08-EMPTY-ADDRESS-LINE-1-BLOCKS-THE-SAVE | Passes |
| TC-VAL-017 | Verify error is shown when City is left blank | AS-EDIT-09-EMPTY-CITY-BLOCKS-THE-SAVE | Passes |
| TC-VAL-018 | Verify system behaviour when a duplicate Supplier Unique ID is entered | AS-VAL-12-DUPLICATE-UNIQUE-ID-IS-REFUSED | Not executed |
| TC-VAL-019 | Verify system behaviour when special characters are entered in Business Name field | AS-VAL-13-SPECIAL-CHARACTERS-IN-BUSINESS-NAME-ARE-REFUSED-OR-CLEANED | Not executed |
| TC-VAL-020 | Verify system behaviour when Business Name exceeds maximum allowed character length | AS-VAL-11-OVER-LONG-VALUES-ARE-CUT-IN-THE-BOXES | Passes |
