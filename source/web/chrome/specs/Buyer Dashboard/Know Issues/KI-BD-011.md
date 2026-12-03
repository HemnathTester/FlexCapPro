# KI-BD-011 — A period with no invoices shows 100.00% in the comparison row

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > Stats table
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_BDASH_STATS_04
- **Automated scripts (tagged @known-defect):** `BD-STA-04-PERIOD-WITHOUT-INVOICES-SHOWS-ZEROS-AND-NO-PLACEHOLDER-DATE.spec.ts`

## Steps to reproduce
Answer the statistics request with zeros (local) and read the comparison row.

## Expected result
0.00% everywhere.

## Actual result
At least one comparison cell shows 100.00%.

## Impact
A wrong percentage when both periods are zero.

## What the run recorded
- BD-STA-04: expect(received).toBe(expected) // Object.is equality | Expected: "0.00%"

## Evidence
Screenshot taken by the run at the point of failure (BD-STA-04): `evidence/KI-BD-011-sta-04-period-without-invoices-shows-zeros-and-no-placeho.png`

![KI-BD-011](evidence/KI-BD-011-sta-04-period-without-invoices-shows-zeros-and-no-placeho.png)
