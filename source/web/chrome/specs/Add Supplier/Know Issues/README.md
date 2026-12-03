# Know Issues — Add Supplier

Defects and observations found while building and running the Add Supplier suite on UAT (2026-10-21, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run where one helps, the manual test case it relates to and the automated script that reproduces it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-AS-` so they never clash with `KI-` (Help), `KI-SE-` (Entity) or `KI-BR-` (Buyer Report).
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the script and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Script (module-area-number) | Status |
|---|---|---|---|---|---|
| [KI-AS-001](KI-AS-001.md) | The Edit Supplier form opens empty instead of pre-filled | High | Supplier detail > Edit Supplier | AS-EDIT-01 | Open |
| [KI-AS-002](KI-AS-002.md) | Saving the Edit Supplier form fails with 403 and sends only the Unique ID | High | Supplier detail > Edit Supplier | AS-EDIT-02 | Open |
| [KI-AS-003](KI-AS-003.md) | The Edit icon of a supplier row opens an empty Add New Supplier pop-up | High | Suppliers grid > Edit icon | AS-GRID-05 | Open |
| [KI-AS-004](KI-AS-004.md) | The form for editing a supplier is titled and labelled for a Buyer | Low | Supplier detail > Edit Supplier | AS-EDIT-10 | Open |
| [KI-AS-005](KI-AS-005.md) | The buyer’s own business is listed as one of its suppliers | Medium | Suppliers grid | AS-GRID-04 | Open |
| [KI-AS-006](KI-AS-006.md) | A search with no match says the buyer has not added any suppliers and sets every tile to 0 | Low | Suppliers grid > search | AS-SEARCH-05 | Open |
| [KI-AS-007](KI-AS-007.md) | Deleting a supplier without invoices fails, so a created supplier can never be removed | High | Suppliers grid > Delete | AS-DEL-03 | Open |
| [KI-AS-008](KI-AS-008.md) | Filtering the invoice grid does not update "Showing ... of N" | Low | Supplier detail > Invoices | AS-DET-10 | Open |
| [KI-AS-009](KI-AS-009.md) | An empty invoice list says "Showing 1 to 0 of 0" | Low | Supplier detail > Invoices | AS-DET-12 | Open |
| [KI-AS-010](KI-AS-010.md) | Payment Status is shown as a code (PARTIALLY_PAID) | Low | Supplier detail > Invoices | AS-DET-15 | Open |
| [KI-AS-011](KI-AS-011.md) | The success message has an unfilled {} placeholder | Low | Add New Supplier pop-up > success message | AS-ADD-02 | Open |
| [KI-AS-012](KI-AS-012.md) | A Unique ID that already belongs to a supplier is accepted | Medium | Add New Supplier pop-up | AS-VAL-12 | Open |
| [KI-AS-013](KI-AS-013.md) | Special characters in the Business Name are accepted and stored as typed | Medium | Add New Supplier pop-up > Business Name | AS-VAL-13 | Open |
| [KI-AS-014](KI-AS-014.md) | A double-click on Add Supplier sends two create requests | Medium | Add New Supplier pop-up > Add Supplier button | AS-ADD-10 | Open |
| [KI-AS-015](KI-AS-015.md) | Spaces typed around the Country are sent to the server | Low | Add New Supplier pop-up > Country | AS-ADD-12 | Open |
| [KI-AS-016](KI-AS-016.md) | The Supplier Unique ID box has no length limit | Low | Add New Supplier pop-up > Supplier Unique ID | AS-ADD-13 | Open |
| [KI-AS-017](KI-AS-017.md) | When the supplier list cannot be loaded the page looks like the buyer has no suppliers | High | Suppliers page > list | AS-API-01 | Open |
| [KI-AS-018](KI-AS-018.md) | When the invoice list cannot be loaded the page says "No Invoices Found" | High | Supplier detail > Invoices | AS-API-02 | Open |
| [KI-AS-019](KI-AS-019.md) | Letters are accepted in Agreed Paydays | Medium | Edit Supplier form > Agreed Paydays | AS-EDIT-06 | Open |

## Open questions for the business analyst
- **OQ-AS-1:** Should a supplier created by mistake be removable? The Delete answers "Mapping not found" (KI-AS-007); until it works every test supplier stays in UAT.
- **OQ-AS-2:** Should clicking a supplier's name open the row or the detail? Today only the arrow opens the row and only the View Details icon opens the detail (the manual cases say "click the supplier row/name").
- **OQ-AS-3:** Should clicking a summary tile filter the grid, and should the Suppliers grid sort by heading? Today neither does anything (the invoice grid on the detail page does sort).
- **OQ-AS-4:** Should several supplier rows stay open together? Opening a second row closes the first.
- **OQ-AS-5:** What characters are allowed in Business Name, and what is the maximum length of the Unique ID (KI-AS-013, KI-AS-016)?
- **OQ-AS-6:** What identifies a supplier: the Licence/TRN pair or the Unique ID? The server refuses a repeated Licence/TRN but accepts a repeated Unique ID (KI-AS-012).
- **OQ-AS-7:** The Edit Supplier step 2 ("Update Relationship Manager") has empty, disabled boxes: is the supplier's relationship manager meant to be shown and editable here?

## Observations that are not defects
- An invalid country (XYZLAND) is refused by the server with "Enter a valid country name" (AS-VAL-09 passes); the browser does not check it.
- A repeated Licence/TRN is refused as "already mapped to this buyer" with HTTP 400 and a body code of 500 (AS-ADD-07 passes).
- The invoice grid, unlike the Invoice Master and the Suppliers grid, sorts when a heading is clicked (AS-DET-16).
- The supplier e-mail the system may send on creation could not be checked: yopmail shows a Cloudflare human check that automation must not bypass.
