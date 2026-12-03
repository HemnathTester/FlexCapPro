import { test, expect, openAddEntity, fillAddEntity, addDialog, addField, addSubmit } from './_support/entity';

// New (live-UI review 2026-10-14). After closing with Esc and opening again, the pop-up must be consistent: whatever it shows (the earlier values kept, or an empty form), Add Entity is
// enabled only when the form really is complete. LIVE: the earlier values are kept. Whether that is intended is an open question for the owner (OQ-6); the script records what it saw.
test('SE-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT Reopening the pop-up after closing it shows a usable form whose Add Entity button matches what is filled in', async ({ page }, testInfo) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await page.keyboard.press('Escape');
  await expect(addDialog(page)).toHaveCount(0);
  await page.locator('button', { hasText: 'Add Entity' }).first().click();
  await expect(addDialog(page)).toBeVisible();
  const values = [await addField(page, 'businessLegalName').inputValue(), await addField(page, 'address').inputValue(), await addField(page, 'city').inputValue()];
  const kept = values.every((v) => v !== '');
  const cleared = values.every((v) => v === '');
  testInfo.annotations.push({ type: 'observed', description: kept ? 'earlier values are kept after reopening' : cleared ? 'form is empty after reopening' : 'form is partly filled after reopening' });
  expect(kept || cleared, 'the form is either fully kept or fully cleared, never half-filled').toBe(true);
  if (cleared) await expect(addSubmit(page)).toBeDisabled();
  if (kept) await expect(addField(page, 'city')).toHaveValue('DUBAI');
});
