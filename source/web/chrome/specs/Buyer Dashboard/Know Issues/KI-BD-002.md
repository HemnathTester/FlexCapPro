# KI-BD-002 — A failing statistics or Payables service shows zeros / an empty grid, not an error

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard and Payables
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** none (page-level gap review)
- **Automated scripts (tagged @known-defect):** `BD-API-01-FAILING-STATISTICS-SHOWS-AN-ERROR-NOT-ZEROS.spec.ts`, `BD-API-02-FAILING-PAYABLES-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-GRID.spec.ts`

## Steps to reproduce
Make the statistics (or the invoice list) request fail with a server error (answered locally) and open the page.

## Expected result
An error message tells the Buyer the data could not be loaded.

## Actual result
The Dashboard shows zeros and Payables shows "Showing 0 to 0 of 0": a failure looks like a business with no data.

## Impact
Wrong figures can be read as real.

## What the run recorded
- BD-API-01: an error message is shown | expect(received).toMatch(expected)
- BD-API-02: an error message is shown | expect(received).toMatch(expected)

## Evidence
Screenshot taken by the run at the point of failure (BD-API-01): `evidence/KI-BD-002-api-01-failing-statistics-shows-an-error-not-zeros.png`

![KI-BD-002](evidence/KI-BD-002-api-01-failing-statistics-shows-an-error-not-zeros.png)
