# KI-BHS-006 — A file of exactly 1 MB is accepted although the rule is "less than 1 MB"

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-006).
- **Area:** Help > Support > Raise Query > upload
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_UPLOAD_06 (related)
- **Automated script:** `BHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Raise Query.
2. Attach a PDF of exactly 1,048,576 bytes.

## Expected result
Rejected with "File must be less than 1 MB." (owner decision 2026-10-09: the limit is less than 1 MB).

## Actual result
The file is accepted and attached. Files of 1 MB plus 1 KB and above are rejected correctly.

## Impact
Boundary off by one.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-006-rq-upload-exactly-1mb-rejected.png`

![KI-BHS-006](evidence/KI-BHS-006-rq-upload-exactly-1mb-rejected.png)
