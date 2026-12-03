# KI-BP-005 — Choosing a second file removes the first one although the page says to clear it first

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Pay Invoices in Bulk > upload
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BP-S4-UPL-06-SECOND-FILE-IS-REFUSED-UNTIL-THE-FIRST-IS-CLEARED.spec.ts`

## Steps to reproduce
Choose one CSV, then choose a second CSV.

## Expected result
The message "A file is already selected. Clear it before adding a new one." appears and the first file stays selected.

## Actual result
The message appears, the first file disappears from the list and Generate Payment File becomes disabled.

## Impact
The message and the page disagree.

## What the run recorded
- BP-S4-UPL-06: expect(locator).toBeVisible() failed | Locator: getByText('qa-one.csv')

## Evidence
Screenshot taken by the run at the point of failure (BP-S4-UPL-06): `evidence/KI-BP-005-s4-upl-06-second-file-is-refused-until-the-first-is-clear.png`

![KI-BP-005](evidence/KI-BP-005-s4-upl-06-second-file-is-refused-until-the-first-is-clear.png)
