import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_MSG_02.
test("BR-MSG-02-THE-MESSAGE-IS-OPTIONAL Scheduling with an empty message succeeds", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const r = await scheduleReport(page, n, { headline: 'QA no message' });
  expect(r.status).toBe(201);
  expect(r.body.message, 'empty message sent').toBe('');
});
