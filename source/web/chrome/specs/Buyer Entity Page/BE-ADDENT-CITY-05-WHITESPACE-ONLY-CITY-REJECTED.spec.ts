import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). A City made only of spaces is the same as an empty one and must be rejected.
// KNOWN DEFECT (UAT): "   " is accepted, no message is shown and Add Entity is enabled (see KI-BE-009).
test('BE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED A City made only of spaces is rejected like an empty one @known-defect', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', type: 'Supplier' });
  await addField(page, 'city').fill('   ');
  await touch(page, 'city');
  expect((await addErrors(page)).length, 'a "required" message is shown for the blank City').toBeGreaterThan(0);
  await expect(addSubmit(page), 'the pop-up cannot be submitted').toBeDisabled();
});
