# KI-BP-004 — Bulk upload: the file is listed at 100% and Generate is enabled before the malware scan has finished

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Pay Invoices in Bulk > upload
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_068, TC_PAY_071
- **Automated scripts (tagged @known-defect):** `BP-S4-UPL-04-SCAN-PROGRESS-IS-SHOWN-WHILE-THE-FILE-IS-CHECKED.spec.ts`, `BP-S4-UPL-10-GENERATE-STAYS-DISABLED-WHILE-THE-SCAN-IS-STILL-RUNNING.spec.ts`

## Steps to reproduce
Choose a CSV while the scan answer is slow (answered 4 seconds late for the check).

## Expected result
A scanning message is shown and Generate Payment File stays disabled until the scan says the file is safe.

## Actual result
The file appears at once with "100%" and no scanning message, and Generate Payment File is already enabled.

## Impact
A file that has not been scanned could be sent for processing. Generate Payment File was never pressed.

## What the run recorded
- BP-S4-UPL-04: a scanning message or progress is shown | expect(received).toMatch(expected)
- BP-S4-UPL-10: Generate must wait for the scan | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S4-UPL-04): `evidence/KI-BP-004-s4-upl-04-scan-progress-is-shown-while-the-file-is-checke.png`

![KI-BP-004](evidence/KI-BP-004-s4-upl-04-scan-progress-is-shown-while-the-file-is-checke.png)
