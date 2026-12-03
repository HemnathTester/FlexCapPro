import { test, expect, openSaved, card, titlesIn, scheduleReport } from './_support/report';

// Manual: TC_ACTION_03.
test("BR-ACT-03-DELETING-A-SCHEDULED-REPORT-REMOVES-IT-AND-ITS-SCHEDULE Deleting a scheduled report removes it from both panels, also after a reload (the e-mail side is in BR-MAIL-08)", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'QA schedule' });
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled'), 'it is scheduled').toContain(n);
  await card(page, n).locator('i[title="Delete"]').click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expect(card(page, n)).toHaveCount(0, { timeout: 15000 });
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled'), 'not scheduled any more').not.toContain(n);
  expect(await titlesIn(page, 'saved'), 'not saved any more').not.toContain(n);
});
