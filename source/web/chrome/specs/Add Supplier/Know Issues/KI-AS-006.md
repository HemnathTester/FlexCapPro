# KI-AS-006 — A search with no match says the buyer has not added any suppliers and sets every tile to 0

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Suppliers grid > search
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-SEARCH-05-NO-MATCH-MESSAGE-IS-NOT-MISLEADING.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Suppliers.
2. Type ZZZNOTAREALSUPPLIER in Search Suppliers.

## Expected result
A "no matching suppliers" state; the tiles do not change.

## Actual result
The page says "You haven’t added or mapped any suppliers yet" with an Add Supplier button, and Total Suppliers, Healthy, Need Attention and Critical Issues all show 0.

## Impact
Misleading: the buyer may think their suppliers are gone.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-006-search-05-no-match-message-is-not-misleading.png`

![KI-AS-006](evidence/KI-AS-006-search-05-no-match-message-is-not-misleading.png)
