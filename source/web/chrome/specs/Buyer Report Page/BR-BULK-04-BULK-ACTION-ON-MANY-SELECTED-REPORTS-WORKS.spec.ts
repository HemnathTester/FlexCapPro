import { test, expect, openSaved, card, cardsOf, selectAllBox, bulkAction, isChecked, mutateReports, bulkItems } from './_support/report';

// Manual: TC_BULK_04. The list is answered locally with 25 reports and nothing is applied (the reports do not exist).
test("BR-BULK-04-BULK-ACTION-ON-MANY-SELECTED-REPORTS-WORKS Select All on a list of 25 reports switches on Bulk Action (Delete, Schedule) and every card is ticked", async ({ page }) => {
  await mutateReports(page, (rows) => Array.from({ length: 25 }, (_, i) => ({ ...rows[rows.length - 1], id: 910000 + i, reportName: `QA-BULK-${i + 1}`, name: `QA-BULK-${i + 1}`, reportTitle: `QA-BULK-${i + 1}`, title: `QA-BULK-${i + 1}` })));
  await openSaved(page);
  const n = await cardsOf(page, 'saved').count();
  expect(n, 'the 25 reports are listed').toBeGreaterThanOrEqual(25);
  await selectAllBox(page, 'saved').click();
  for (let i = 0; i < n; i++) expect(await isChecked(cardsOf(page, 'saved').nth(i)), `card ${i + 1}`).toBe(true);
  await bulkAction(page, 'saved').click();
  expect((await bulkItems(page, 'saved').allInnerTexts()).map((s) => s.trim())).toEqual(['Delete', 'Schedule']);
});
