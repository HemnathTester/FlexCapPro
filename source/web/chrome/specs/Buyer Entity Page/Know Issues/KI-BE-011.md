# KI-BE-011 — Entity page: Pending KYC tile, empty Customer ID, broken document link and failed list

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Entity page
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE.spec.ts`, `BE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE.spec.ts`, `BE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR.spec.ts`, `BE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS.spec.ts`

## Steps to reproduce
Open Entity. Compare the tiles with the card, read Basic Information, click a broken document, make the entity list call fail.

## Expected result
Tiles match the cards, every Basic Information field has a value, a broken document shows "File not found" and a failed list shows an error.

## Actual result
The Pending KYC tile counts entities that are not PSP verified (1), Customer ID is empty, a broken document shows nothing and a failed list looks like an account with no entities.

## Impact
See the "Pending KYC" label open question in the README.

## What the run recorded
- BE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE: a failure must not look like an account with no entities
- BE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE: empty Basic Information fields on the first card: Customer ID
- BE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR: a clear message such as "File not found" is shown
- BE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS: Pending KYC tile = entities that are not PSP verified (1)

## Evidence
Screenshot taken by the run at the point of failure (BE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE): `evidence/KI-BE-011-ent-api-01-list-failure-shows-error-not-empty-state.png`

![KI-BE-011](evidence/KI-BE-011-ent-api-01-list-failure-shows-error-not-empty-state.png)
