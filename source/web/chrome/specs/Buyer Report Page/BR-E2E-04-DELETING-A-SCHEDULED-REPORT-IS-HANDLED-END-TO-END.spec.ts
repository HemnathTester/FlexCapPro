import { test, expect, openSaved, card, titlesIn, scheduleReport } from './_support/report';

// Manual: TC_E2E_04.
test("BR-E2E-04-DELETING-A-SCHEDULED-REPORT-IS-HANDLED-END-TO-END Deleting a report that is scheduled removes it from both panels and the server confirms the delete", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'QA e2e delete' });
  await openSaved(page);
  const calls: string[] = [];
  page.on('response', (r) => { if (r.request().method() === 'DELETE') calls.push(`${r.status()} ${new URL(r.url()).pathname}`); });
  await card(page, n).locator('i[title="Delete"]').click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expect(card(page, n)).toHaveCount(0, { timeout: 15000 });
  expect(calls.some((c) => /^200 \/auth\/report\/delete-report\//.test(c)), `the delete was confirmed by the server (${calls.join(', ')})`).toBe(true);
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled')).not.toContain(n);
  expect(await titlesIn(page, 'saved')).not.toContain(n);
});
