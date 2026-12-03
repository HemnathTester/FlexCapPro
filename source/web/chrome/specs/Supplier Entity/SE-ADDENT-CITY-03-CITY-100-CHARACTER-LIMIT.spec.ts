import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit, addErrors, touch } from './_support/entity';

// New (live-UI review 2026-10-14). The City box takes at most 100 characters (maxlength 100): exactly 100 is accepted, a 101st is not accepted.
test('SE-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT City accepts 100 characters and cuts anything longer at 100', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', type: 'Supplier' });
  const exactly100 = 'X'.repeat(100);
  await addField(page, 'city').fill(exactly100);
  await touch(page, 'city');
  await expect(addField(page, 'city')).toHaveValue(exactly100);
  expect(await addErrors(page), 'no message at 100 characters').toEqual([]);
  await expect(addSubmit(page)).toBeEnabled();

  await addField(page, 'city').fill('X'.repeat(101));
  expect((await addField(page, 'city').inputValue()).length, 'the 101st character is not accepted').toBe(100);
  await expect(addField(page, 'city')).toHaveAttribute('maxlength', '100');
});
