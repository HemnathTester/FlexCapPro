import { test, expect, openSaved, openSchedule, freqPill } from './_support/report';

// Manual: extra (live-UI review).
test("BR-FREQ-05-WEEKLY-AND-MONTHLY-ASK-WHICH-DAY Weekly offers the seven days of the week and Monthly offers the 12 months and the days 1 to 31", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  expect(await d.locator('select').count(), 'Daily has no day choice').toBe(0);
  await freqPill(d, 'Weekly').click();
  const week = (await d.locator('select').first().locator('option').allInnerTexts()).map((s) => s.trim());
  expect(week, 'days of the week').toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
  await freqPill(d, 'Monthly').click();
  const month = (await d.locator('select').nth(0).locator('option').allInnerTexts()).map((s) => s.trim());
  const days = (await d.locator('select').nth(1).locator('option').allInnerTexts()).map((s) => s.trim());
  expect(month.length, '12 months').toBe(12);
  expect(month[0]).toBe('January');
  expect(days, 'days 1 to 31').toEqual(Array.from({ length: 31 }, (_, i) => String(i + 1)));
});
