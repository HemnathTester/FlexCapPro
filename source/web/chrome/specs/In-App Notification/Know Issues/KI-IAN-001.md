# KI-IAN-001 — The notification bell disappears after the page is refreshed on any page except the Dashboard

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Header bell, all pages
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_053, TC_IAN_054 (page-wise review)
- **Automated scripts:** `IAN-PAGE-B07-BUYER-REFRESH-ON-PAY-INVOICES-KEEPS-THE-BELL.spec.ts`, `IAN-PAGE-B08-BUYER-REFRESH-ON-HELP-KEEPS-THE-BELL.spec.ts`, `IAN-PAGE-S07-SUPPLIER-REFRESH-ON-INVOICE-KEEPS-THE-BELL.spec.ts`, `IAN-PAGE-S08-SUPPLIER-REFRESH-ON-ENTITY-KEEPS-THE-BELL.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Buyer (or Supplier) and open the Dashboard: the bell and its badge are shown.
2. Click "Pay invoices" (Supplier: "Invoice") in the left menu: the bell is still shown.
3. Press F5 (refresh) on that page, or open its address directly.

## Expected result
The bell and the unread badge are shown on every page of the portal, also after a refresh.

## Actual result
After a refresh the header has no bell at all (also on Suppliers, Reports, Admin, Help and Entity). The bell comes back only after the user returns to the Dashboard. The list is still requested every 12 seconds in the background, so the data is loaded but cannot be seen.

## Impact
A user who refreshes (or bookmarks) any page other than the Dashboard cannot open notifications and cannot see the unread count. Code level: the header starts with the bell switched off and only the Dashboard switches it on.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-001-ian-page-b07-buyer-refresh-on-pay-invoices-keeps-the-bell.png`

![KI-IAN-001](evidence/KI-IAN-001-ian-page-b07-buyer-refresh-on-pay-invoices-keeps-the-bell.png)
