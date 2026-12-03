import { test, expect, openSaved, card, cardsOf, scheduleReport } from './_support/report';

// Manual: TC_SCHED_NAME_06. LIVE: the Scheduled card shows the saved report name, not the schedule's Report Name.
test("BR-NAME-06-THE-REPORT-NAME-SHOWS-IN-THE-SCHEDULED-LIST After scheduling, the Report Name that was typed shows in the Scheduled Reports list @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'Weekly Milton Buyers Report' });
  await openSaved(page);
  const text = (await cardsOf(page, 'scheduled').allInnerTexts()).join(' | ');
  expect(text, 'the schedule name is shown on the scheduled card').toContain('Weekly Milton Buyers Report');
});
