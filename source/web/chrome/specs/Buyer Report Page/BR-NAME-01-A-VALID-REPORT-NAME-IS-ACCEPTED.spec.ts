import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_NAME_01.
test("BR-NAME-01-A-VALID-REPORT-NAME-IS-ACCEPTED A normal Report Name is accepted and sent", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const r = await scheduleReport(page, n, { headline: 'Weekly Milton Buyers Report' });
  expect(r.status).toBe(201);
  expect(r.body.scheduleHeadline).toBe('Weekly Milton Buyers Report');
});
