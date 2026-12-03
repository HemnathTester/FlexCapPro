import { test, expect, openSaved, openSchedule, freqPill } from './_support/report';

// Manual: TC_SCHED_FREQ_02.
test("BR-FREQ-02-ONLY-ONE-FREQUENCY-IS-SELECTED-AT-A-TIME Choosing another frequency clears the previous one", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  const state = async () => Promise.all((['Daily', 'Weekly', 'Monthly'] as const).map(async (f) => (await freqPill(d, f).getAttribute('class')) ?? ''));
  const base = await state();
  await freqPill(d, 'Weekly').click();
  const afterWeekly = await state();
  await freqPill(d, 'Monthly').click();
  const afterMonthly = await state();
  expect(afterWeekly[1], 'Weekly looks selected').not.toBe(base[1]);
  expect(afterWeekly[0], 'Daily no longer looks selected').not.toBe(base[0]);
  expect(afterMonthly[2], 'Monthly looks selected').toBe(afterWeekly[1]);
  expect(afterMonthly[1], 'Weekly no longer looks selected').toBe(base[1]);
});
