import { test, expect, SHARED, editField, EDIT, openEdit } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-EDIT-15-CLOSE-X-LEAVES-THE-EDIT-FORM-WITHOUT-SAVING The X on the edit form closes it, shows the profile again and sends no update", async ({ page }) => {
  const puts: string[] = [];
  page.on('request', (r) => { if (r.method() === 'PUT') puts.push(r.url()); });
  await openEdit(page, SHARED);
  await editField(page, EDIT.city).fill('Changed');
  await page.locator('.close-icon').first().click();
  await expect(editField(page, EDIT.name)).toHaveCount(0);
  await expect(page.getByText('Supplier Unique ID')).toBeVisible();
  expect(puts).toEqual([]);
});
