import { test, expect, openAddEntity, fillAddEntity, addSubmit, openEntityWithData, cards, readStats } from './_support/entity';

// Manual: TC_ENT_DEFECT_04. Starting Add New Entity and abandoning the wizard must leave no orphaned entity or draft record on the account.
// The submit only stores a browser draft, so the check is: after abandoning, the account's entity count and API data are unchanged.
test('BE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY After submitting the pop-up and abandoning the wizard the entity list, tiles and account data are unchanged', async ({ page }) => {
  const first = await openEntityWithData(page);
  const statsBefore = await readStats(page);

  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA AUTOMATION ABANDONED', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await addSubmit(page).click();
  await page.waitForTimeout(1500);
  await page.goto('/freightForwarders/dashboard');

  const after = await openEntityWithData(page);
  expect(after.map((b) => b.id), 'same businesses on the account').toEqual(first.map((b) => b.id));
  await expect(cards(page)).toHaveCount(first.length);
  expect(await readStats(page)).toEqual(statsBefore);
  await expect(page.locator('body')).not.toContainText('QA AUTOMATION ABANDONED');
});
