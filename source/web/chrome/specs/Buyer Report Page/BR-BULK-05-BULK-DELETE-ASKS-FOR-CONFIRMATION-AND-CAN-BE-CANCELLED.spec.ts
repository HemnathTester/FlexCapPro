import { test, expect, openSaved, card, bulkAction, cardCheck, titlesIn, deleteDialog, bulkItems } from './_support/report';

// Manual: TC_BULK_05.
test("BR-BULK-05-BULK-DELETE-ASKS-FOR-CONFIRMATION-AND-CAN-BE-CANCELLED Bulk Delete asks \"Do you want to delete all selected reports?\" and Cancel keeps every selected report", async ({ page, qa }) => {
  const [a, b] = await qa.make(2);
  await openSaved(page);
  await cardCheck(card(page, a)).click();
  await cardCheck(card(page, b)).click();
  await bulkAction(page, 'saved').click();
  await bulkItems(page, 'saved').filter({ hasText: 'Delete' }).click();
  await expect(deleteDialog(page)).toContainText('Do you want to delete all selected reports?');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(deleteDialog(page)).toHaveCount(0);
  await openSaved(page);
  const saved = await titlesIn(page, 'saved');
  expect(saved, 'both are still listed').toEqual(expect.arrayContaining([a, b]));
});
