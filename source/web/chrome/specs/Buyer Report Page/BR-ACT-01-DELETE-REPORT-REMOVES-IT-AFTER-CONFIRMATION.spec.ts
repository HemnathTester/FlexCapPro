import { test, expect, openSaved, card, titlesIn, deleteDialog } from './_support/report';

// Manual: TC_ACTION_01.
test("BR-ACT-01-DELETE-REPORT-REMOVES-IT-AFTER-CONFIRMATION Delete asks \"Delete Report?\" first and, after Yes, Delete, the report is gone for good", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  await card(page, n).locator('i[title="Delete"]').click();
  const box = deleteDialog(page);
  await expect(box).toContainText('Delete Report?');
  await expect(box).toContainText(`Do you want to delete ${n}?`);
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expect(card(page, n)).toHaveCount(0, { timeout: 15000 });
  await openSaved(page);
  expect(await titlesIn(page, 'saved'), 'still gone after a reload').not.toContain(n);
});
