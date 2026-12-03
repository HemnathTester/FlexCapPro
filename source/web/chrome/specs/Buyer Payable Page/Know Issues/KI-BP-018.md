# KI-BP-018 — The three-dot button of the Action column cannot be clicked on a phone-size screen

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > grid at 390 px wide
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (responsive)
- **Automated scripts (tagged @known-defect):** `BP-S16-UI-01-ON-A-PHONE-SIZE-SCREEN-390-WIDE-THE-THREE-DOT-BUTTON-OF-THE-ACTION-COL.spec.ts`

## Steps to reproduce
Open Payables at 390 px wide, scroll the grid to the right and click the three dots of a row.

## Expected result
The Action column buttons can be used (Make Payment, Download, Reject Invoice).

## Actual result
Another cell (TD.text-center) covers the three-dot button; the click times out.

## Impact
On a phone the Buyer cannot pay or reject from the grid.

## What the run recorded
- BP-S16-UI-01: the element at the three-dot button belongs to the Action cell (found {"tag":"TD","own":false}) | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S16-UI-01): `evidence/KI-BP-018-s16-ui-01-on-a-phone-size-screen-390-wide-the-three-dot-b.png`

![KI-BP-018](evidence/KI-BP-018-s16-ui-01-on-a-phone-size-screen-390-wide-the-three-dot-b.png)
