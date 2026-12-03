# KI-BHS-003 — Query Status "Query Type" column shows N/A for every ticket

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-003).
- **Area:** Help > Support > Query Status
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_QSTATUS_07
- **Automated script:** `BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Help > Support > Query Status.
2. Look at the "Query Type" column of every ticket.
3. Raise a new ticket with a chosen type (for example "Invoice Related Queries") and look at its row.

## Expected result
Each row shows the query type the ticket was raised with.

## Actual result
Every row shows "N/A". Older tickets show the type name under the Subject column instead (for example ticket 1: Subject "Transaction Error").

## Impact
Users cannot see which type a ticket belongs to; the column data looks mis-mapped.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-003-qs-query-type-column-shows-type.png`

![KI-BHS-003](evidence/KI-BHS-003-qs-query-type-column-shows-type.png)
