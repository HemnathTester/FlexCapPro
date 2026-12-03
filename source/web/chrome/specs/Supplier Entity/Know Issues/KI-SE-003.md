# KI-SE-003 — The Customer ID of the approved entity PRODUBAI AIRLINES is empty

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet). May be a UAT data gap rather than a code defect: confirm with the dev team.
- **Area:** Entity page > card > Basic Information
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-13, Supplier "PRODUBAI AIRLINES - Dubai"
- **Related manual test case:** TC_ENT_CARD_03
- **Automated script:** `SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Supplier and open Entity.
2. Read Basic Information on the first card (APPROVED).

## Expected result
All eight fields (Customer ID, License Number, Mobile, Location, Address, Currency, Created, Updated) have values.

## Actual result
"Customer ID :" is blank. The API returns `customerUniqueId: null` for this entity. The other seven fields are filled; the BPSP entity shows FCP-UAE-38 and the third entity FCP-ARE-000843.

## Impact
An approved entity has no customer identifier on screen.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-SE-003-ent-card-basic-info-fields-complete.png`

![KI-SE-003](evidence/KI-SE-003-ent-card-basic-info-fields-complete.png)
