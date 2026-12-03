# KI-SE-001 — "Pending PSP" tile shows 2 although only one entity is not PSP verified

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Entity page > summary tiles
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-13, Supplier "PRODUBAI AIRLINES - Dubai" (3 entities)
- **Related manual test case:** TC_ENT_STATS_01
- **Automated script:** `SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Supplier and open Entity.
2. Read the tiles: Total Businesses 3, Approved 2, Pending PSP 2.
3. Compare with the businesses returned by `GET /auth/users/businesses` (and the cards): two are PSP verified, one (id 843, `KYC_PENDING`) is not.

## Expected result
Pending PSP = the number of entities waiting for PSP verification (1). Total Businesses and Approved match the cards (they do: 3 and 2).

## Actual result
Pending PSP shows 2.

## Impact
The tile overstates the work waiting on the PSP. The rule behind this tile is not written down: if "Pending PSP" is meant to include something else (for example entities pending KYC), the label or the rule needs confirming with the BA before this is raised.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-SE-001-ent-stats-summary-tiles-match-cards.png`

![KI-SE-001](evidence/KI-SE-001-ent-stats-summary-tiles-match-cards.png)
