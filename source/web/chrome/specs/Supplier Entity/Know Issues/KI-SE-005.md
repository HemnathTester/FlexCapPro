# KI-SE-005 — Add New Entity opens the full onboarding wizard instead of adding the entity to the list

- **Severity:** High (needs the BA/Product to confirm the intended behaviour)
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Entity page > Add New Entity pop-up
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-13 (first seen in the manual recording), Supplier "PRODUBAI AIRLINES - Dubai"
- **Related manual test case:** TC_ENT_DEFECT_01 (related: TC_ENT_DEFECT_02..05, which pass)
- **Automated script:** `SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Entity and click Add Entity.
2. Fill Business Name (QA AUTOMATION SUPPLIER 01), Address, City, keep AED, choose Supplier.
3. Click Add Entity in the pop-up.

## Expected result
The user stays on the Entity list and the new entity appears as a card (or a scoped flow opens for that entity only). Per the manual case, the expected behaviour is to be confirmed with the BA/Product.

## Actual result
The app opens `/airlines/onBoarding`, the full multi-step wizard ("Hi Produbai Airlines! Welcome to AmpliFi! Let's get started."), the screen used for a brand-new supplier registration. The pop-up data is carried into Business Info; nothing is created until a wizard step is saved (so an abandoned attempt leaves no entity: SE-ENT-DEFECT-04 passes).

## Impact
Adding a second business feels like re-registering from scratch.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-SE-005-ent-defect-submit-adds-entity-on-list.png`

![KI-SE-005](evidence/KI-SE-005-ent-defect-submit-adds-entity-on-list.png)
