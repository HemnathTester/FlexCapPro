import { test, expect, openSaved, createReport, removeReport, uniqueName, titlesIn, scheduleReport } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-E2E-03-SAVE-SCHEDULE-AND-DELETE-A-REPORT-FROM-INVOICE-MASTER Save a trimmed Invoice Master report, schedule it, see it in the Scheduled panel and delete it", async ({ page }) => {
  const n = uniqueName('IM');
  try {
    await createReport(page, n, { columnsOff: ['Email', 'Currency'] });
    await scheduleReport(page, n, { headline: 'QA im flow', time: { h: 11, m: 50, ap: 'PM' } });
    await openSaved(page);
    expect(await titlesIn(page, 'scheduled'), 'the schedule moved it to the Scheduled panel').toContain(n);
    expect(await titlesIn(page, 'saved')).not.toContain(n);
  } finally {
    await removeReport(page, n).catch(() => undefined);
  }
});
