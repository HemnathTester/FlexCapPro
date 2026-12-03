# KI-BHS-007 — A corrupted file with a .pdf extension is accepted and attached

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-007).
- **Area:** Help > Support > Raise Query > upload
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_UPLOAD_07
- **Automated script:** `BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Raise Query.
2. Attach a 6-byte file named bhs-corrupt.pdf whose content is not a PDF (bytes 00 01 02 03 FF FE).

## Expected result
Rejected with a clear message; nothing attached.

## Actual result
The malware scan answers "File is safe." and the file is attached with its name shown, so it would be sent with the ticket.

## Impact
The scan only checks for malware, not that the file is a valid PDF or image. Invalid attachments reach support.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-007-rq-upload-corrupt-file-rejected.png`

![KI-BHS-007](evidence/KI-BHS-007-rq-upload-corrupt-file-rejected.png)
