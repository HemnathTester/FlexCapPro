# KI-IAN-009 — Clicking the bell a second time does not close the notification panel

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** extra (page-level review)
- **Automated script:** `IAN-BELL-06-BELL-CLICK-TOGGLES-THE-PANEL.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Click the bell: the panel opens.
2. Click the bell again.

## Expected result
The panel closes (the bell toggles it).

## Actual result
The panel stays open; it only closes when the user clicks outside it.

## Impact
Minor usability. Code level: the bell click calls "show" every time, which cancels the toggle of the dropdown.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-009-ian-bell-06-bell-click-toggles-the-panel.png`

![KI-IAN-009](evidence/KI-IAN-009-ian-bell-06-bell-click-toggles-the-panel.png)
