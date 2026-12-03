# KI-BHS-004 — Download action on a ticket always downloads a file named invoice.pdf

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-004).
- **Area:** Help > Support > Query Status
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_QSTATUS_05 (related)
- **Automated script:** `BHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Raise a ticket with an attachment named bhs-clean.pdf.
2. Open Query Status and click the Download icon on that ticket.
3. Check the downloaded file name.

## Expected result
The file attached to the ticket is downloaded, with its own name (bhs-clean.pdf).

## Actual result
The browser saves "invoice.pdf" for every ticket, including older tickets with other attachments or none. The name looks hard-coded.

## Impact
Wrong or misleading file name; possibly the wrong file. Content was not compared.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-004-qs-download-filename-matches-attachment.png`

![KI-BHS-004](evidence/KI-BHS-004-qs-download-filename-matches-attachment.png)
