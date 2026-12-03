# KI-BD-007 — Choosing a Relationship Manager or supplier without data raises a script error ("createPopper is not a function")

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > pill filters
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_BPAID_RM_02, TC_BREJ_FILTER_02
- **Automated scripts (tagged @known-defect):** `BD-PAID-03-RELATIONSHIP-MANAGER-WITHOUT-INVOICES-SHOWS-AN-EMPTY-CHART.spec.ts`, `BD-REJ-03-SUPPLIER-WITHOUT-REJECTIONS-SHOWS-AN-EMPTY-CHART.spec.ts`

## Steps to reproduce
On Invoice Pending choose the Relationship Manager "gayu", or on Rejected choose a supplier with no rejections.

## Expected result
An empty chart and no script error.

## Actual result
The chart is empty but the browser logs "le.createPopper is not a function".

## Impact
A hidden error the Buyer does not see; it may break the pill menu.

## What the run recorded
- BD-PAID-03: expect(received).toEqual(expected) // deep equality | - Expected - 1
- BD-REJ-03: expect(received).toEqual(expected) // deep equality | - Expected - 1

## Evidence
Screenshot taken by the run at the point of failure (BD-PAID-03): `evidence/KI-BD-007-paid-03-relationship-manager-without-invoices-shows-an-em.png`

![KI-BD-007](evidence/KI-BD-007-paid-03-relationship-manager-without-invoices-shows-an-em.png)
