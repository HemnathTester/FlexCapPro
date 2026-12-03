# KI-BHS-011 — A line break typed in the query is turned into a space

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Help > Support > Raise Query
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** extra (no manual case)
- **Automated script:** `BHS-RQ-LINE-BREAKS-IN-THE-QUERY-ARE-KEPT.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Help > Support > Raise Query.
2. In "Add your query" type "line1", press Enter, type "line2".

## Expected result
The two lines stay on two lines (the box is a multi-line text area).

## Actual result
The box shows "line1 line2": the line break is removed.

## Impact
Multi-paragraph queries reach support as one block. **OQ-BHS-3:** confirm with the BA whether line breaks should be kept.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-011-rq-line-breaks-in-the-query-are-kept.png`

![KI-BHS-011](evidence/KI-BHS-011-rq-line-breaks-in-the-query-are-kept.png)
