# KI-BC-006 — "No card has been saved." is shown while the cards load and when the list fails to load

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Cards panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BC-S2-API-01-FAILED-CARD-LIST-SHOWS-AN-ERROR-NOT-EMPTY-STATE.spec.ts`, `BC-S2-API-02-EMPTY-MESSAGE-IS-NOT-SHOWN-WHILE-CARDS-LOAD.spec.ts`

## Steps to reproduce
Open Payment Methods (or make the cards request fail / answer slowly).

## Expected result
While loading nothing (or a loader) is shown; a failed request shows an error.

## Actual result
The empty message appears at once, even for an account that has a card, and also when the request returns a server error.

## Impact
A failure or a slow answer looks like "no card", so the Buyer may add a second card.

## What the run recorded
- BC-S2-API-01: a failure must not look like an account with no cards
- BC-S2-API-02: a card that exists must not be reported as missing while loading

## Evidence
Screenshot taken by the run at the point of failure (BC-S2-API-01): `evidence/KI-BC-006-s2-api-01-failed-card-list-shows-an-error-not-empty-state.png`

![KI-BC-006](evidence/KI-BC-006-s2-api-01-failed-card-list-shows-an-error-not-empty-state.png)
