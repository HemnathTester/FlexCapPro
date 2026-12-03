import { test, expect, openSaved, openSchedule } from './_support/report';

// Manual: TC_SCHED_FORMAT_04.
test("BR-FMT-04-ALL-THREE-ATTACHMENT-FORMATS-ARE-LISTED The attachment choices are exactly .pdf, .xlsx, .csv, no duplicates", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  expect((await d.locator('.attachment-option-new').allInnerTexts()).map((s) => s.trim())).toEqual(['.pdf', '.xlsx', '.csv']);
});
