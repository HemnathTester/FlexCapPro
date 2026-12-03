import { test, expect, openSaved, card, bulkAction, cardCheck, isChecked, bulkItems } from './_support/report';

// Manual: TC_BULK_01.
test("BR-BULK-01-SEVERAL-REPORTS-CAN-BE-SELECTED-AND-BULK-ACTION-BECOMES-AVAILABLE Selecting three reports marks all three and switches Bulk Action on (Delete and Schedule)", async ({ page, qa }) => {
  const names = await qa.make(3);
  await openSaved(page);
  const bulk = bulkAction(page, 'saved');
  await expect(bulk, 'greyed out before any selection').toHaveCSS('opacity', '0.5');
  for (const n of names) await cardCheck(card(page, n)).click();
  for (const n of names) expect(await isChecked(card(page, n)), n).toBe(true);
  await expect(bulk, 'available after selecting').not.toHaveCSS('opacity', '0.5');
  await bulk.click();
  expect((await bulkItems(page, 'saved').allInnerTexts()).map((s) => s.trim())).toEqual(['Delete', 'Schedule']);
});
