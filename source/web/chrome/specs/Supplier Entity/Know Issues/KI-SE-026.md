# KI-SE-026 — Every upload accepts a corrupted file that only has a valid extension

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > uploads
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, confirmed 2026-10-22, Supplier "PRODUBAI AIRLINES - Dubai"
- **Automated scripts (tagged @known-defect):** `SE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-BANK-LETTER-U06-BANK-LETTER-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-INV-CSV-TEMPLATE-U06-INVOICE-CSV-TEMPLATE-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-INV-PDF-TEMPLATE-U06-INVOICE-PDF-TEMPLATE-CORRUPT-FILE-REJECTED.spec.ts`, `SE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`

## Steps to reproduce
Choose a file named .pdf/.csv/.png whose content is not a real file (be-corrupt.pdf).

## Expected result
The upload is refused with a clear message and no file stays attached.

## Actual result
The file is attached and shown in the box (the Business Logo gives no message either).

## Impact
A broken Commercial License, Articles, ID copy, Emirates ID copy, bank letter or invoice template is accepted. Same defect as KI-BE-001 on the Buyer wizard.

## What the run recorded
- SE-WIZ-ADMIN-EIDCOPY: the corrupted file is not attached
- SE-WIZ-AOA-U06: the corrupted file is not attached
- SE-WIZ-BANK-LETTER: the corrupted file is not attached
- SE-WIZ-BIZ-LOGO: a message explains the rejection
- SE-WIZ-CLIC-U06: the corrupted file is not attached
- SE-WIZ-INV-CSV: the corrupted file is not attached
- SE-WIZ-INV-PDF: the corrupted file is not attached
- SE-WIZ-SH-IDCOPY: the corrupted file is not attached

## Evidence
Screenshot taken by the run at the point of failure (SE-WIZ-ADMIN-EIDCOPY): `evidence/KI-SE-026-wiz-admin-eidcopy-u06-emirates-id-copy-corrupt-file-rejec.png`

![KI-SE-026](evidence/KI-SE-026-wiz-admin-eidcopy-u06-emirates-id-copy-corrupt-file-rejec.png)
