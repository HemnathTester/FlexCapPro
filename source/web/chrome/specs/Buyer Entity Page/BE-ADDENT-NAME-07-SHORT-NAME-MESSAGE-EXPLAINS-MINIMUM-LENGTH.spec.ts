import { test, expect, openAddEntity, fillAddEntity, addField, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). A Business Name that is too short must be told why. KNOWN DEFECT (UAT): "AB" shows "Business Name is required" although a value was typed (see KI-BE-010).
test('BE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH A too-short Business Name shows a message about its length, not "is required" @known-defect', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'AB', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await touch(page, 'businessLegalName');
  await expect(addField(page, 'businessLegalName')).toHaveValue('AB');
  const messages = (await addErrors(page)).join(' | ');
  expect(messages, 'a message is shown').not.toBe('');
  expect(messages, 'the message must not claim the field is empty').not.toMatch(/is required/i);
  expect(messages, 'the message names the length rule').toMatch(/at least|minimum|characters|too short|3/i);
});
