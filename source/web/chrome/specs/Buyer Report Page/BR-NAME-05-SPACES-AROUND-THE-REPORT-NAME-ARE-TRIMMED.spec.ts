import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_NAME_05. LIVE (probe): the name is sent with its spaces.
test("BR-NAME-05-SPACES-AROUND-THE-REPORT-NAME-ARE-TRIMMED Spaces at the start and end of the name are removed before saving @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const r = await scheduleReport(page, n, { headline: '  Weekly Milton Buyers Report  ' });
  expect(r.body.scheduleHeadline, 'trimmed').toBe('Weekly Milton Buyers Report');
});
