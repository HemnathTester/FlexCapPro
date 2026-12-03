import { test, expect, openSaved, openSchedule, formatPill } from './_support/report';

// Manual: TC_SCHED_FORMAT_02.
test("BR-FMT-02-ONLY-ONE-ATTACHMENT-FORMAT-IS-SELECTED-AT-A-TIME Choosing another format clears the previous one", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  const state = async () => Promise.all((['.pdf', '.xlsx', '.csv'] as const).map(async (f) => (await formatPill(d, f).getAttribute('class')) ?? ''));
  const base = await state();
  await formatPill(d, '.xlsx').click();
  const afterX = await state();
  await formatPill(d, '.csv').click();
  const afterC = await state();
  expect(afterX[1], '.xlsx looks selected').not.toBe(base[1]);
  expect(afterX[0], '.pdf no longer looks selected').not.toBe(base[0]);
  expect(afterC[2], '.csv looks selected').toBe(afterX[1]);
  expect(afterC[1], '.xlsx no longer looks selected').toBe(base[1]);
});
