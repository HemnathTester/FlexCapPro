import { test, expect, openAddEntity, fillAddEntity, addDialog, cards } from './_support/entity';

// Manual: TC_ADDENT_CANCEL_01. LIVE: the pop-up has an x (and closes with Esc), no Cancel button. Closing creates no entity and sends nothing to the server.
test('BE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY Closing the pop-up with the x or Esc creates no entity and sends nothing to the server', async ({ page }) => {
  const writes: string[] = [];
  page.on('request', (r) => { if (r.method() !== 'GET' && /flexcappro/.test(r.url())) writes.push(`${r.method()} ${r.url()}`); });
  await openAddEntity(page);
  const before = await cards(page).count();

  await fillAddEntity(page, { name: 'SHOULD NOT BE CREATED', address: 'Nowhere 1', city: 'Dubai', type: 'Supplier' });
  await addDialog(page).locator('.p-dialog-header button').last().click();
  await expect(addDialog(page)).toHaveCount(0);

  await page.locator('button', { hasText: 'Add Entity' }).first().click();
  await expect(addDialog(page)).toBeVisible();
  await fillAddEntity(page, { name: 'SHOULD NOT BE CREATED EITHER' });
  await page.keyboard.press('Escape');
  await expect(addDialog(page)).toHaveCount(0);

  await expect(cards(page)).toHaveCount(before);
  await expect(page.locator('body')).not.toContainText('SHOULD NOT BE CREATED');
  expect(writes, 'nothing is written to UAT').toEqual([]);
});
