# KI-AS-012 — A Unique ID that already belongs to a supplier is accepted

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Supplier pop-up
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-VAL-018
- **Automated script:** `AS-VAL-12-DUPLICATE-UNIQUE-ID-IS-REFUSED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Add New Supplier.
2. Use the Unique ID of an existing supplier with a new Licence number and TRN, and press Add Supplier.

## Expected result
A duplicate-ID error.

## Actual result
The supplier is created. Only a repeated Licence/TRN is refused ("already mapped to this buyer"). Found once by hand (a supplier QA-AUTO-SUP-dup-mvhpzysi was created); the script is NOT EXECUTED because it would create a permanent supplier on every run.

## Impact
Two suppliers can share one Unique ID, which the buyer uses to identify them.

## Evidence
No screenshot: the finding is a message or a request that a screenshot does not show (or the script is not executed).
