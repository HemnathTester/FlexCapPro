import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_MSG_01.
test("BR-MSG-01-THE-MESSAGE-IS-SENT-WITH-THE-SCHEDULE A message typed in the pop-up is saved with the schedule (and appears in the e-mail, see BR-MAIL-02)", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const r = await scheduleReport(page, n, { headline: 'QA message', message: "Please review this week's outstanding invoices." });
  expect(r.status).toBe(201);
  expect(r.body.message).toBe("Please review this week's outstanding invoices.");
});
