import { test, expect, openSaved, openSchedule, freqPill, nameInput, submitSchedule } from './_support/report';

// Manual: extra (live-UI review).
test("BR-FREQ-07-MONTHLY-SCHEDULE-SENDS-THE-CHOSEN-MONTH-AND-DAY A Monthly schedule for 15 March is sent with that month and day", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await freqPill(d, 'Monthly').click();
  await d.locator('select').nth(0).selectOption('March');
  await d.locator('select').nth(1).selectOption('15');
  await nameInput(d).fill('QA monthly march 15');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()));
  await submitSchedule(d).click();
  const res = await wait;
  expect(res.status()).toBe(201);
  const body = JSON.parse(res.request().postData() ?? '{}');
  expect(body.scheduleType).toBe('Monthly');
  expect(body.scheduleMonth, 'the chosen month').toBe('March');
  expect(Number(body.scheduleDate), 'the chosen day of the month').toBe(15);
});
