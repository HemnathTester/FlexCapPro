# KI-BHS-005 — Upload hint lists DOC and DOCX as allowed, but DOCX files are rejected

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-005).
- **Area:** Help > Support > Raise Query > upload
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_UPLOAD_05 (related)
- **Automated script:** `BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Raise Query and read the upload field hint: "Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX".
2. Attach a .docx file.

## Expected result
The DOCX file is accepted, as the hint says.

## Actual result
The file is refused with "This file type isn't supported. Accepted formats: JPG, PDF, PNG." The hint and the validation disagree (the file input's accept list also includes .doc and .docx).

## Impact
Users are told Word files are fine, then blocked. Either the hint or the rule is wrong.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-005-rq-upload-doc-docx-hint-mismatch.png`

![KI-BHS-005](evidence/KI-BHS-005-rq-upload-doc-docx-hint-mismatch.png)
