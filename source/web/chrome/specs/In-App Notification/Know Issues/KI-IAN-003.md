# KI-IAN-003 — "Load More" stays visible on the last page and asks for a page that does not exist

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** extra (page-level review)
- **Automated script:** `IAN-PANEL-15-LOAD-MORE-DISAPPEARS-ON-THE-LAST-PAGE.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Answer the list with 2 pages (totalPages = 2).
2. Open the bell, click Load More once (page 1 is the last page).

## Expected result
Load More disappears once the last page has been loaded.

## Actual result
Load More is still shown; clicking it again would ask for page 2, which does not exist.

## Impact
Dormant today: the UAT server sends the whole history on page 0 with no total pages, so the button never shows. It will appear as soon as the back end starts paging. Code level: the button is hidden when totalPages equals the page number, but page numbers start at 0.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-003-ian-panel-15-load-more-disappears-on-the-last-page.png`

![KI-IAN-003](evidence/KI-IAN-003-ian-panel-15-load-more-disappears-on-the-last-page.png)
