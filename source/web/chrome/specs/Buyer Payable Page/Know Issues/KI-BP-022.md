# KI-BP-022 — On the Pay Invoices in Bulk page no side menu entry is highlighted

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Side menu > Pay Invoices in Bulk
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (gap review 2026-10-31: page shell, columns, faults, layout)
- **Automated scripts (tagged @known-defect):** `BP-S23-NAV-05-ON-THE-PAY-INVOICES-IN-BULK-PAGE-THE-SIDE-MENU-KEEPS-PAY-INVOICES-HIGHLI.spec.ts`

## Steps to reproduce
Open Pay Invoices in Bulk from the side menu and look at the side menu.

## Expected result
The menu keeps Pay invoices highlighted, as it does on Pay invoices and on Beyond Threshold.

## Actual result
No entry is highlighted on the bulk page.

## Impact
The user loses the sense of where they are.

## What the run recorded
- BP-S23-NAV-05: highlighted menu entries | expect(received).toEqual(expected) // deep equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S23-NAV-05): `evidence/KI-BP-022-s23-nav-05-on-the-pay-invoices-in-bulk-page-the-side-menu.png`

![KI-BP-022](evidence/KI-BP-022-s23-nav-05-on-the-pay-invoices-in-bulk-page-the-side-menu.png)
