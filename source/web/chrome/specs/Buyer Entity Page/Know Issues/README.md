# Know Issues — Buyer Entity Page

Defects found while building and running the Buyer Entity Page suite on UAT (2026-10-22, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run, and the automated scripts that reproduce it.
The scripts are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-BE-`. Most are the same defects as on the Supplier Entity page (`KI-SE-`): the Buyer and the Supplier share the same Entity page and onboarding wizard code.
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the scripts and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Scripts | Status |
|---|---|---|---|---|---|
| [KI-BE-001](KI-BE-001.md) | A corrupted file with a valid extension is accepted and attached in every upload | Medium | Onboarding wizard > uploads | 6 | Open |
| [KI-BE-002](KI-BE-002.md) | Business Info: empty or blank required fields and invalid values show no inline message | Medium | Onboarding wizard > Business Info | 7 | Open |
| [KI-BE-003](KI-BE-003.md) | Script text typed in Business Name or Address Lines is kept as typed | Low | Onboarding wizard > Business Info | 3 | Open |
| [KI-BE-004](KI-BE-004.md) | Stakeholder and Signatory: invalid ID numbers, implausible birth dates and e-mails without a domain are accepted | Medium | Onboarding wizard > Stakeholder / Authorized Signatory | 5 | Open |
| [KI-BE-005](KI-BE-005.md) | Stakeholder shares adding up to 120% are accepted | High | Onboarding wizard > Stakeholder Details | 1 | Open |
| [KI-BE-006](KI-BE-006.md) | Accented names are altered or truncated (José Müller) | Low | Onboarding wizard > Admin / Signatory / Stakeholder name | 3 | Open |
| [KI-BE-007](KI-BE-007.md) | Payment file: clearing the file does not make the field required again | Low | Onboarding wizard > Payment file | 1 | Open |
| [KI-BE-008](KI-BE-008.md) | Profile completion percentage does not rise at the Payment file step (stays at 60%) | Low | Onboarding wizard > stepper | 1 | Open |
| [KI-BE-009](KI-BE-009.md) | Add New Entity pop-up: blank, one-character, numeric names and trailing spaces are accepted as they are | Medium | Add New Entity pop-up | 7 | Open |
| [KI-BE-010](KI-BE-010.md) | Add Entity submit: the new entity does not appear on the list and a double click is not handled | High | Add New Entity pop-up > after submit | 4 | Open |
| [KI-BE-011](KI-BE-011.md) | Entity page: Pending KYC tile, empty Customer ID, broken document link and failed list | Medium | Entity page | 4 | Open |
| [KI-BE-012](KI-BE-012.md) | A lost network connection while saving a wizard step shows no readable message | Medium | Onboarding wizard > save | 1 | Open |

43 scripts are tagged `@known-defect` and fail on purpose.

## Open questions for the business analyst

- **OQ-BE-1:** The Entity page tile is labelled "Pending KYC" for the Buyer and "Pending PSP" for the Supplier. Is the Buyer rule "entities that are not KYC verified"? Today the tile counts entities that are not PSP verified (KI-BE-011).
- **OQ-BE-2:** Is the Payment file step mandatory for a Buyer? It shows "Skip & Continue" (KI-BE-007), and the stepper lists "Payment file" twice.
- **OQ-BE-3:** Should "Connected Suppliers" on the Buyer card open the Suppliers page with a SEE ALL button (as the Supplier card does with buyers)? The buyer has one connected supplier, so it was not seen.
- **OQ-BE-4:** Customer ID is empty on the Buyer card (KI-BE-011): is it assigned later?

## Observations (not defects)

- The Buyer wizard has no Bank Account step and no Compliance bank data: the manual cases for bank fields and the supplier-only Business Info fields (VAT, website, volumes...) do not apply (see the traceability table).
- The Buyer card shows four masked values (licence, mobile, date of birth, ID number) instead of nine.
