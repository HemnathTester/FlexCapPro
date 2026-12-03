# KI-AS-013 — Special characters in the Business Name are accepted and stored as typed

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Supplier pop-up > Business Name
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-VAL-019
- **Automated script:** `AS-VAL-13-SPECIAL-CHARACTERS-IN-BUSINESS-NAME-ARE-REFUSED-OR-CLEANED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Add New Supplier.
2. Type @@@###<id> as Business Name with valid other fields and press Add Supplier.

## Expected result
The characters are refused or cleaned (to confirm with the BA).

## Actual result
The supplier "@@@###mvhprwc7" was created and appears first in the list. Script NOT EXECUTED (it would create a permanent supplier each run).

## Impact
Junk names reach the list; the BA has to define the allowed characters.

## Evidence
No screenshot: the finding is a message or a request that a screenshot does not show (or the script is not executed).
