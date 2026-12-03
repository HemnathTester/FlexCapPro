# KI-AS-016 — The Supplier Unique ID box has no length limit

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Supplier pop-up > Supplier Unique ID
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-ADD-13-UNIQUE-ID-HAS-A-LENGTH-LIMIT.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Type 300 characters in Supplier Unique ID.

## Expected result
The box stops at a maximum (Business Name 80, Licence 30 and TRN 30 do).

## Actual result
All 300 characters are kept.

## Impact
Over-long values can reach the server.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-016-add-13-unique-id-has-a-length-limit.png`

![KI-AS-016](evidence/KI-AS-016-add-13-unique-id-has-a-length-limit.png)
