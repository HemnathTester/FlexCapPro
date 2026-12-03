import { test, expect, openSaved, openSchedule, freqPill, nameInput, submitSchedule } from './_support/report';

// Manual: extra (live-UI review).
test("BR-FREQ-06-WEEKLY-SCHEDULE-SENDS-THE-CHOSEN-DAY A Weekly schedule for Friday is sent with the day Friday", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await freqPill(d, 'Weekly').click();
  await d.locator('select').first().selectOption('Friday');
  await nameInput(d).fill('QA weekly friday');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()));
  await submitSchedule(d).click();
  const res = await wait;
  expect(res.status()).toBe(201);
  const body = JSON.parse(res.request().postData() ?? '{}');
  expect(body.scheduleType).toBe('Weekly');
  expect(body.scheduleDay, 'the chosen day').toBe('Friday');
});
