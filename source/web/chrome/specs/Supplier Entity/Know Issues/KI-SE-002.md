# KI-SE-002 — An entity that is not approved has no status badge on its card

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Entity page > entity card header
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-13, Supplier "PRODUBAI AIRLINES - Dubai"
- **Related manual test case:** TC_ENT_CARD_02
- **Automated script:** `SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Supplier and open Entity.
2. Look at the header of card 3 (entity id 843, `backofficeVerificationStatus` KYC_PENDING, PSP verified: false).

## Expected result
Every card shows a badge that matches the entity's real status: APPROVED for approved entities, BPSP SUPPLIER for BPSP entities, and a clear status (for example PENDING) for an entity that is not approved yet.

## Actual result
Cards 1 and 2 show APPROVED (card 2 also BPSP SUPPLIER). Card 3 shows only the name: no badge at all, so the user cannot tell from the list that this entity is waiting for verification.

## Impact
A supplier cannot see which of their businesses is not yet approved.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-SE-002-ent-card-badge-matches-actual-status.png`

![KI-SE-002](evidence/KI-SE-002-ent-card-badge-matches-actual-status.png)
