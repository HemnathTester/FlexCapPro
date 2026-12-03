import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). Real business names and addresses contain & . , ( ) # - ' and non-English letters (ñ, Arabic): they are kept as typed and raise no message.
test('SE-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED Business Name, Address and City accept punctuation, accented letters and Arabic text', async ({ page }) => {
  await openAddEntity(page);
  const v = { name: "O'Neil & Sons (Pty) Ltd. - Sao Paulo ñ", address: 'Unit #5, Al Wasl Rd., 2nd Floor / Bldg 7 شارع الشيخ زايد', city: 'دبي' };
  await fillAddEntity(page, { ...v, type: 'Supplier' });
  for (const f of ['businessLegalName', 'address', 'city'] as const) await touch(page, f);
  await expect(addField(page, 'businessLegalName')).toHaveValue(v.name);
  await expect(addField(page, 'address')).toHaveValue(v.address);
  await expect(addField(page, 'city')).toHaveValue(v.city);
  expect(await addErrors(page), 'no validation message').toEqual([]);
  await expect(addSubmit(page)).toBeEnabled();
});
