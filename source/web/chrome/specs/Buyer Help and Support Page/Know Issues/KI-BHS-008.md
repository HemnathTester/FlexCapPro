# KI-BHS-008 — Leading/trailing spaces are trimmed in the Subject but sent untrimmed in the query

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-008).
- **Area:** Help > Support > Raise Query
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_QUERY_05
- **Automated script:** `BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Raise Query.
2. Enter Subject "  Spaces check  " and query "   sample query   ", attach a PDF.
3. Press Send Request and look at the request body (the test captures it and aborts it, so no ticket is created).

## Expected result
Whitespace is trimmed before saving, or consistently flagged, for both fields.

## Actual result
The Subject is trimmed (a leading space typed at the start is even dropped) but the query is sent with its padding "   sample query   ".

## Impact
Inconsistent handling. UNCONFIRMED on the server side: the server may trim afterwards, which cannot be seen without creating a ticket.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-008-rq-query-leading-trailing-spaces-trimmed.png`

![KI-BHS-008](evidence/KI-BHS-008-rq-query-leading-trailing-spaces-trimmed.png)
