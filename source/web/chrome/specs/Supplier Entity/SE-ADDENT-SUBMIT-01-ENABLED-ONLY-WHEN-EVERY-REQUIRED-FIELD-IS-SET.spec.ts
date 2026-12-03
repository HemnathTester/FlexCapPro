import { test, expect, openAddEntity, fillAddEntity, addField, addSubmit } from './_support/entity';

// New (live-UI review 2026-10-14). Add Entity is enabled only when Business Name, Address, City and Business Type are all set (Currency always has AED).
test('SE-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET Add Entity is disabled whenever any one required field is empty and enabled when all are set', async ({ page }) => {
  await openAddEntity(page);
  await expect(addSubmit(page), 'empty form').toBeDisabled();
  const all = { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI' };
  await fillAddEntity(page, { ...all, type: 'Supplier' });
  await expect(addSubmit(page), 'everything set').toBeEnabled();
  for (const [key, field] of [['name', 'businessLegalName'], ['address', 'address'], ['city', 'city']] as const) {
    await addField(page, field).fill('');
    await expect(addSubmit(page), `${key} empty`).toBeDisabled();
    await addField(page, field).fill(all[key]);
    await expect(addSubmit(page), `${key} set again`).toBeEnabled();
  }
});
