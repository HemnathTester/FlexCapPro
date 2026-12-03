import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). The Address box takes at most 100 characters (maxlength 100): exactly 100 is accepted, a 101st is not accepted.
test('BE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT Address accepts 100 characters and cuts anything longer at 100', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', city: 'DUBAI', type: 'Supplier' });
  const exactly100 = 'X'.repeat(100);
  await addField(page, 'address').fill(exactly100);
  await touch(page, 'address');
  await expect(addField(page, 'address')).toHaveValue(exactly100);
  expect(await addErrors(page), 'no message at 100 characters').toEqual([]);
  await expect(addSubmit(page)).toBeEnabled();

  await addField(page, 'address').fill('X'.repeat(101));
  expect((await addField(page, 'address').inputValue()).length, 'the 101st character is not accepted').toBe(100);
  await expect(addField(page, 'address')).toHaveAttribute('maxlength', '100');
});
