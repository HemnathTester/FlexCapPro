import { test, expect, openSaved, openSchedule } from './_support/report';

// Manual: TC_SCHED_FREQ_04.
test("BR-FREQ-04-ALL-THREE-FREQUENCY-OPTIONS-ARE-LISTED The frequency choices are exactly Daily, Weekly, Monthly, no duplicates", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  expect((await d.locator('.pill-option-new').allInnerTexts()).map((s) => s.trim())).toEqual(['Daily', 'Weekly', 'Monthly']);
});
