import { test, expect, openSaved, card, titlesIn, iconsOf, scheduleReport, popupText } from './_support/report';

// Manual: extra (live-UI review).
test("BR-ACT-08-UNSCHEDULE-MOVES-THE-REPORT-BACK-TO-SAVED Unschedule moves a scheduled report back to the Saved panel and says \"Report Unscheduled successfully\"", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'QA unschedule' });
  await openSaved(page);
  await card(page, n).locator('i[title="Unschedule"]').click();
  expect(await popupText(page), 'success message').toContain('Report Unscheduled successfully');
  await openSaved(page);
  expect(await titlesIn(page, 'saved'), 'back in Saved').toContain(n);
  expect(await titlesIn(page, 'scheduled')).not.toContain(n);
  expect(await iconsOf(card(page, n))).toContain('Schedule');
});
