import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). The Business Name box takes at most 100 characters (maxlength 100): exactly 100 is accepted, a 101st is not accepted.
test('BE-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT Business Name accepts 100 characters and cuts anything longer at 100', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  const exactly100 = 'X'.repeat(100);
  await addField(page, 'businessLegalName').fill(exactly100);
  await touch(page, 'businessLegalName');
  await expect(addField(page, 'businessLegalName')).toHaveValue(exactly100);
  expect(await addErrors(page), 'no message at 100 characters').toEqual([]);
  await expect(addSubmit(page)).toBeEnabled();

  await addField(page, 'businessLegalName').fill('X'.repeat(101));
  expect((await addField(page, 'businessLegalName').inputValue()).length, 'the 101st character is not accepted').toBe(100);
  await expect(addField(page, 'businessLegalName')).toHaveAttribute('maxlength', '100');
});
