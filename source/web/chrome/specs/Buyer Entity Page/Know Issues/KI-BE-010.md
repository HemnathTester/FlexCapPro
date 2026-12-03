# KI-BE-010 — Add Entity submit: the new entity does not appear on the list and a double click is not handled

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Entity pop-up > after submit
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE.spec.ts`, `BE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING.spec.ts`, `BE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST.spec.ts`, `BE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP.spec.ts`

## Steps to reproduce
Press Add Entity with valid data (as Buyer or Supplier type), double-click it, or use "Add New Entity" from the entity selection.

## Expected result
The user stays on the Entity list and sees the new entity; the button submits once; the selection list opens the same pop-up.

## Actual result
The onboarding wizard opens instead and no entity is listed; a double click behaves like one click only by accident; the pop-up does not open from the selection.

## Impact
Same defect as KI-SE-005 (the Supplier page).

## What the run recorded
- BE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE: the wizard opens, as after a single click
- BE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING: after a Buyer submit the user is taken into onboarding or sees the new entity (url: https://uat.freightpay.flexcappro.com/entity)
- BE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST: expect(locator).toHaveCount(expected) failed
- BE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP: the Add New Entity pop-up opens

## Evidence
Screenshot taken by the run at the point of failure (BE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE): `evidence/KI-BE-010-addent-submit-02-double-click-submits-once.png`

![KI-BE-010](evidence/KI-BE-010-addent-submit-02-double-click-submits-once.png)
