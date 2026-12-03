# KI-BP-006 — The Quick View and the Invoice Tracker do not close with Esc or a click outside, and the tracker close icon has no name

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > supplier name / Action button
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BP-S1-GRID-03-QUICK-VIEW-CLOSES-WITH-ESC-OR-A-CLICK-OUTSIDE.spec.ts`, `BP-S5-TRK-07-TRACKER-CLOSES-WITH-ESC-AND-ITS-CLOSE-ICON-HAS-A-NAME.spec.ts`

## Steps to reproduce
Click a supplier name (Quick View) or the Action button (Invoice Tracker), then press Esc or click outside the dialog.

## Expected result
The dialog closes (a dialog should close with Esc) and every close control has an accessible name.

## Actual result
Both dialogs stay open; only their close button closes them. The Quick View button is named "Close"; the tracker X icon has no aria-label or title.

## Impact
Keyboard and screen-reader users have no standard way out. The reject dialogs and confirmation are checked separately and close with Cancel.

## What the run recorded
- BP-S1-GRID-03: closed with Esc | expect(received).toBe(expected) // Object.is equality
- BP-S5-TRK-07: the close icon has a name | expect(received).not.toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S1-GRID-03): `evidence/KI-BP-006-s1-grid-03-quick-view-closes-with-esc-or-a-click-outside.png`

![KI-BP-006](evidence/KI-BP-006-s1-grid-03-quick-view-closes-with-esc-or-a-click-outside.png)
