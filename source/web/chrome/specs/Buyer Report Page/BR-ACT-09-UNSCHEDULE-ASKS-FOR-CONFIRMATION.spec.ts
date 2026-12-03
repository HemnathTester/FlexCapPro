import { test, expect, openSaved, card, scheduleReport } from './_support/report';

// Manual: extra (live-UI review). LIVE: Unschedule runs at once (no question) while Delete asks "Delete Report?".
test("BR-ACT-09-UNSCHEDULE-ASKS-FOR-CONFIRMATION Unschedule asks to be confirmed, as Delete does @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'QA unschedule confirm' });
  await openSaved(page);
  await card(page, n).locator('i[title="Unschedule"]').click();
  await page.waitForTimeout(700);
  expect(await page.locator('[role=dialog], .p-dialog').filter({ hasText: /sure|confirm|do you want/i }).count(), 'a confirmation is asked before the schedule is removed').toBeGreaterThan(0);
});
