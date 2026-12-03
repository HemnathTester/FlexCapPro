import { test, expect, openSaved, openSchedule, timeInput } from './_support/report';

// Manual: TC_SCHED_TIME_04. VERIFIED 2026-10-16 with a real e-mail: the server runs the schedule on a UTC clock (a report set for 10:10 was generated at 10:10 UTC, 15:40 India time) and the pop-up says nothing about it.
test("BR-TIME-04-SCHEDULE-TIME-STATES-ITS-TIMEZONE The Create Schedule Report pop-up tells the user which timezone the Schedule Time is read in @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await d.locator('.ngx-material-timepicker-toggle').hover();
  const text = ((await d.innerText()) + ' ' + ((await timeInput(d).getAttribute('title')) ?? '') + ' ' + ((await timeInput(d).getAttribute('placeholder')) ?? '')).replace(/\s+/g, ' ');
  expect(text, 'the pop-up names the timezone used for the Schedule Time').toMatch(/UTC|GMT|GST|IST|time ?zone/i);
});
