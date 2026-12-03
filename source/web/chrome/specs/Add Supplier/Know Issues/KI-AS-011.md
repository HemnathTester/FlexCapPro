# KI-AS-011 — The success message has an unfilled {} placeholder

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Supplier pop-up > success message
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-FUNC-019
- **Automated script:** `AS-ADD-02-VALID-SUPPLIER-IS-CREATED-AND-APPEARS-IN-THE-GRID.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Create a supplier with valid data (AS-ADD-02 does this) and read the server message.

## Expected result
"New supplier created and mapped successfully".

## Actual result
The response message is "New {} supplier created and mapped successfully". (AS-ADD-02 passes and records the text as an observed note; this wording is not asserted.)

## Impact
Cosmetic; the {} should hold the supplier type.

## Evidence
No screenshot: the finding is a message or a request that a screenshot does not show (or the script is not executed).
