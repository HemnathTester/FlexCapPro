import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). A Business Name made only of spaces is the same as an empty one and must be rejected.
// KNOWN DEFECT (UAT): "   " is accepted, no message is shown and Add Entity is enabled (see KI-BE-009).
test('BE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED A Business Name made only of spaces is rejected like an empty one @known-defect', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await addField(page, 'businessLegalName').fill('   ');
  await touch(page, 'businessLegalName');
  expect((await addErrors(page)).length, 'a "required" message is shown for the blank Business Name').toBeGreaterThan(0);
  await expect(addSubmit(page), 'the pop-up cannot be submitted').toBeDisabled();
});
