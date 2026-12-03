# KI-BE-001 — A corrupted file with a valid extension is accepted and attached in every upload

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > uploads
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`, `BE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED.spec.ts`, `BE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED.spec.ts`, `BE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED.spec.ts`, `BE-WIZ-PAY-U06-PAYMENT-FILE-TEMPLATE-CORRUPT-FILE-REJECTED.spec.ts`, `BE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`

## Steps to reproduce
Choose a file named .pdf/.csv/.png whose content is not a real file (be-corrupt.pdf).

## Expected result
The upload is refused with a clear message and no file stays attached (the scan/format check fails).

## Actual result
The file is attached and shown in the box; Business Logo shows no message either.

## Impact
Same defect as KI-SE (the Supplier wizard).

## What the run recorded
- BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED: the corrupted file is not attached
- BE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED: the corrupted file is not attached
- BE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED: a message explains the rejection
- BE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED: the corrupted file is not attached
- BE-WIZ-PAY-U06-PAYMENT-FILE-TEMPLATE-CORRUPT-FILE-REJECTED: the corrupted file is not attached
- BE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED: the corrupted file is not attached

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED): `evidence/KI-BE-001-wiz-admin-eidcopy-u06-emirates-id-copy-corrupt-file-rejec.png`

![KI-BE-001](evidence/KI-BE-001-wiz-admin-eidcopy-u06-emirates-id-copy-corrupt-file-rejec.png)
