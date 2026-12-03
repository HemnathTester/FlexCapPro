# Buyer Entity Page — Locator Map

Captured from the live UAT screens 2026-10-21/22 (Buyer MILTON BUYERS DUBAI). Same components as the Supplier Entity page (see `Supplier-Entity-Elements.md`); only the differences are listed first.

## Differences from the Supplier page
| Item | Buyer |
|---|---|
| Route | `/entity` (list), `/freightForwarders/onBoarding` (wizard) |
| Summary tile 3 | Pending KYC |
| Verification Status | `KYC Verified :` only |
| Connected list | `Connected Suppliers (n)`, chips and SEE ALL |
| Masked values | `sensitiveValues` helper: 4 on the first card |
| Documents | Commercial License Proof, Articles of Association |
| Wizard steps (stepper `.timeline-row .title`) | Business Info, Commercial License, Articles of Association, Stakeholder Details, Authorized Signatory Details, Account Admin, Payment file, Compliance, Review & Submit |
| Payment file input | `#invoiceCsvTemplate` (CSV) |
| Business Info fields | `businessLegalName`, `commercialLicenseNumber`, `businessTrn`, `address1`, `address2`, `city`, `zipCode`, `country`, `mobileNumber`, `#businessLogoInput` |
| Upload file name | a link (`a`) inside the field wrapper; the logo shows it in a read-only text box |
| Edit button of a stakeholder | `button[title=Edit]`, the form button reads UPDATE STAKEHOLDER while editing |
| Invalid Admin mobile | a pop-up "Incomplete Admin Details" (`.swal2-popup`, OK `.swal2-confirm`) instead of an inline message |

## Shared locators
| Element | Locator |
|---|---|
| Entity card | `.entity-container-new` (header and expandable body) |
| Add Entity button | role button "Add Entity" (page and left menu) |
| Add New Entity pop-up | `mat-dialog-container` / `[role=dialog]` |
| Business Name / Address / City | `input[formcontrolname=businessLegalName|address|city]` |
| Wizard Business Name | `#businessLegalNameInput` |
| Save and Proceed | role button /Save and Proceed/ |
| Previous | text "Previous" |
| Review edit links | `a.edit-link` with text Edit |
| Stakeholder rows | `table.stakeholder-custom-table tbody tr:not(.empty-row)` |
| Draft in the session | `sessionStorage.newEntityDraft` |
