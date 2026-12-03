import { test, expect, openSaved, card, bulkAction, cardCheck, titlesIn, deleteDialog, bulkItems } from './_support/report';

// Manual: TC_BULK_02.
test("BR-BULK-02-BULK-ACTION-TOUCHES-ONLY-THE-SELECTED-REPORTS Bulk Delete of 2 selected reports removes those 2 and leaves the third", async ({ page, qa }) => {
  const [a, b, c] = await qa.make(3);
  await openSaved(page);
  await cardCheck(card(page, a)).click();
  await cardCheck(card(page, b)).click();
  await bulkAction(page, 'saved').click();
  await bulkItems(page, 'saved').filter({ hasText: 'Delete' }).click();
  await expect(deleteDialog(page)).toContainText('delete all selected reports');
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expect(card(page, a)).toHaveCount(0, { timeout: 15000 });
  await expect(card(page, b)).toHaveCount(0);
  await openSaved(page);
  const saved = await titlesIn(page, 'saved');
  expect(saved, 'the unselected report is untouched').toContain(c);
  expect(saved).not.toContain(a);
  expect(saved).not.toContain(b);
});
