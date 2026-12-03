import { test, expect, openSaved, openSchedule, nameInput, timeInput, submitSchedule } from './_support/report';

// Manual: TC_SCHED_TIME_02. LIVE: with the time box empty the schedule is created with 00:00 and no message.
test("BR-TIME-02-AN-UNSET-SCHEDULE-TIME-IS-REFUSED Scheduling without choosing a time shows \"Schedule Time is required\" and creates nothing @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  expect(await timeInput(d).inputValue(), 'time box is empty').toBe('');
  await nameInput(d).fill('QA no time');
  let sent = false;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent = true; });
  await submitSchedule(d).click();
  await page.waitForTimeout(2000);
  expect(sent, 'no schedule is created without a time').toBe(false);
  await expect(d).toContainText(/Schedule Time is required|time is required/i);
});
