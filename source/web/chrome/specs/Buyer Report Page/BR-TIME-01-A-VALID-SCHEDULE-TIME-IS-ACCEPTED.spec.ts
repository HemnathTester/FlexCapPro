import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_TIME_01.
test("BR-TIME-01-A-VALID-SCHEDULE-TIME-IS-ACCEPTED Choosing 9:00 AM on the clock fills the time box and is sent as 09:00", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const r = await scheduleReport(page, n, { time: { h: 9, m: 0, ap: 'AM' }, headline: 'QA time 9am' });
  expect(r.status).toBe(201);
  expect(r.body.scheduleTime, 'the chosen time is sent').toBe('09:00');
});
