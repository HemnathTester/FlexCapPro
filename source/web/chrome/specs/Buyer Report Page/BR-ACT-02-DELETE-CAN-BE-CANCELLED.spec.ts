import { test, expect, openSaved, card, titlesIn, deleteDialog } from './_support/report';

// Manual: TC_ACTION_02.
test("BR-ACT-02-DELETE-CAN-BE-CANCELLED Cancel on the delete confirmation keeps the report", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  await card(page, n).locator('i[title="Delete"]').click();
  await expect(deleteDialog(page)).toContainText('Delete Report?');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(deleteDialog(page)).toHaveCount(0);
  await expect(card(page, n), 'the report is still listed').toHaveCount(1);
  await openSaved(page);
  expect(await titlesIn(page, 'saved'), 'still listed after a reload').toContain(n);
});
