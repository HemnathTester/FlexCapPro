# Not Executed — Supplier Entity

These 19 test cases are valid, but they are **skipped on purpose** (each calls `test.fixme`), so a run reports them as "not executed". Running them for real needs the server to receive a saved entity, and entities and drafts **cannot be deleted in UAT**, so they would leave undeletable data behind. They were moved here on 2026-10-15 so they can be reviewed in one place. They are still inside the Supplier Entity module, so a normal run still lists them as skipped.

## What would be needed to run them
- A throw-away test account or environment, **or** a way to delete test entities in UAT (a back-office route or a clean-up job).
- For the draft cases, also a second login or a long wait.

## Options (owner to decide)
1. Convert the final-submit case to a screen-only check (safe: the helper blocks every real write).
2. Convert the duplicate cases to screen-only checks (they would repeat SE-WIZ-SAVE-02).
3. Delete these cases.
4. Leave them here.

## Duplicate value rejected (9)

| Script | Manual case | What it should check | Why it is skipped |
|---|---|---|---|
| [SE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED](SE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED.spec.ts) | TC_ADMIN_EIDNUM_04 | A Emirates ID Number that is already used is rejected (needs a real save) | whether a repeated Emirates ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED](SE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED.spec.ts) | TC_AS_IDNUM_04 | A ID Number that is already used is rejected (needs a real save) | whether a repeated ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-BANK-ACCNUM-04-DUPLICATE-ACCOUNT-NUMBER-REJECTED](SE-WIZ-BANK-ACCNUM-04-DUPLICATE-ACCOUNT-NUMBER-REJECTED.spec.ts) | TC_BANK_ACCNUM_04 | A Account Number that is already used is rejected (needs a real save) | whether a repeated Account Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-BANK-IBAN-04-DUPLICATE-IBAN-REJECTED](SE-WIZ-BANK-IBAN-04-DUPLICATE-IBAN-REJECTED.spec.ts) | TC_BANK_IBAN_04 | A IBAN that is already used is rejected (needs a real save) | whether a repeated IBAN is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED](SE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts) | TC_BIZ_TRADE_04 | A Commercial License Number that is already used is rejected (needs a real save) | whether a repeated Commercial License Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED](SE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED.spec.ts) | TC_BIZ_TRN_04 | A TRN that is already used is rejected (needs a real save) | whether a repeated TRN is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-BIZ-VAT-04-DUPLICATE-VAT-REGISTRATION-NUMBER-REJECTED](SE-WIZ-BIZ-VAT-04-DUPLICATE-VAT-REGISTRATION-NUMBER-REJECTED.spec.ts) | TC_BIZ_VAT_04 | A VAT Registration Number that is already used is rejected (needs a real save) | whether a repeated VAT Registration Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED](SE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED.spec.ts) | TC_BIZ_ZIP_04 | A ZIP Code that is already used is rejected (needs a real save) | whether a repeated ZIP Code is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |
| [SE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED](SE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED.spec.ts) | TC_SH_IDNUM_04 | A ID Number that is already used is rejected (needs a real save) | whether a repeated ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.) |

## Draft and resume (8)

| Script | Manual case | What it should check | Why it is skipped |
|---|---|---|---|
| [SE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED](SE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED.spec.ts) | TC_DRAFT_01 | Complete three steps, log out and resume at the next incomplete step with the data intact | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED](SE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED.spec.ts) | TC_DRAFT_02 | A partially filled step behaves consistently on resume | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED](SE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED.spec.ts) | TC_DRAFT_03 | Uploaded files are still attached after resuming in a new session | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED](SE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED.spec.ts) | TC_DRAFT_04 | Resuming does not duplicate stakeholders or bank accounts | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED](SE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED.spec.ts) | TC_DRAFT_05 | Another user logging in never sees this user's draft | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED](SE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED.spec.ts) | TC_DRAFT_06 | The draft resumes at the right step after a long period of inactivity | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED](SE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED.spec.ts) | TC_DRAFT_07 | A browser refresh in the middle of a step keeps the steps already saved | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |
| [SE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED](SE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED.spec.ts) | TC_DRAFT_08 | Resuming lands on the next incomplete step wherever the user stopped | Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data. |

## CSV formula injection (1)

| Script | Manual case | What it should check | Why it is skipped |
|---|---|---|---|
| [SE-WIZ-INVTEMP-INJ01-CSV-FORMULA-INJECTION-BLOCKED](SE-WIZ-INVTEMP-INJ01-CSV-FORMULA-INJECTION-BLOCKED.spec.ts) | TC_INVTEMP_INJ01 | A CSV formula/command injection payload is sanitised or rejected with a warning | Whether a CSV formula or command payload is sanitised happens on the server when the file is stored. The screen cannot show it, and storing a file needs a real draft save (a real entity). Not testable without creating data. |

## Final submit (1)

| Script | Manual case | What it should check | Why it is skipped |
|---|---|---|---|
| [SE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED](SE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED.spec.ts) | TC_REVIEW_05 | A complete onboarding submits successfully and shows a confirmation | A successful final submit creates a real entity and sends it to back-office verification. Entities cannot be deleted from UAT, so the final submit is never pressed against the server. (The review page itself is covered by TC_REVIEW_01..04.) |

