import { test, expect, openSaved, openSchedule, freqPill, formatPill, nameInput, messageBox, timeInput, submitSchedule, cancelSchedule } from './_support/report';

// Manual: TC_SCHEDPOPUP_01.
test("BR-POP-01-SCHEDULE-ICON-OPENS-THE-CREATE-SCHEDULE-REPORT-POPUP The Schedule icon of a saved report opens Create Schedule Report with frequency, time, name, message and attachment choices", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await expect(d).toContainText('Create Schedule Report');
  await expect(d).toContainText('Report Time and Frequency');
  for (const f of ['Daily', 'Weekly', 'Monthly'] as const) await expect(freqPill(d, f)).toBeVisible();
  await expect(timeInput(d)).toBeVisible();
  await expect(nameInput(d)).toBeVisible();
  await expect(messageBox(d)).toBeVisible();
  for (const f of ['.pdf', '.xlsx', '.csv'] as const) await expect(formatPill(d, f)).toBeVisible();
  await expect(submitSchedule(d)).toBeVisible();
  await expect(cancelSchedule(d)).toBeVisible();
});
