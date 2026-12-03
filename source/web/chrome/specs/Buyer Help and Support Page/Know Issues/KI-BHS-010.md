# KI-BHS-010 — When the ticket list cannot be loaded Query Status says "No Tickets has been raised"

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Help > Support > Query Status
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** extra (no manual case)
- **Automated script:** `BHS-QS-FAILING-TICKET-LIST-SHOWS-AN-ERROR.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Make `GET /auth/ticket/raised-by/me` answer HTTP 500 (simulated locally, nothing is written).
2. Open Help > Support > Query Status.

## Expected result
An error message.

## Actual result
The page shows the empty state "No Tickets has been raised.", as if the buyer had never raised a ticket.

## Impact
A buyer may think their tickets are gone and raise the same query again (same pattern as KI-SE-006, KI-BR-015 and KI-AS-017).

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-010-qs-failing-ticket-list-shows-an-error.png`

![KI-BHS-010](evidence/KI-BHS-010-qs-failing-ticket-list-shows-an-error.png)
