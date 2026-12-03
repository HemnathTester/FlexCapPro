# KI-AS-019 — Letters are accepted in Agreed Paydays

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Edit Supplier form > Agreed Paydays
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-VAL-014
- **Automated script:** `AS-EDIT-06-NON-NUMERIC-AGREED-PAYDAYS-IS-REFUSED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Edit Supplier form and fill the mandatory fields.
2. Type abc in Agreed Paydays and press Update and Proceed.

## Expected result
A message that a number is needed; the form does not move on.

## Actual result
"abc" stays in the box and the form moves on to step 2 with no message.

## Impact
A non-numeric value could be sent as the payment days.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-019-edit-06-non-numeric-agreed-paydays-is-refused.png`

![KI-AS-019](evidence/KI-AS-019-edit-06-non-numeric-agreed-paydays-is-refused.png)
