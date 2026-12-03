import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_NAME_04. LIVE (probe): the payload is sent exactly as typed.
test("BR-NAME-04-SCRIPT-IN-THE-REPORT-NAME-IS-NOT-STORED-OR-RUN A <script> Report Name runs nothing and is not stored as script text @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const dialogs: string[] = [];
  const errors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => errors.push(e.message));
  const r = await scheduleReport(page, n, { headline: '<script>alert(1)</script>' });
  await page.waitForTimeout(1000);
  expect(dialogs, 'no script runs').toEqual([]);
  expect(errors, 'no page error').toEqual([]);
  expect(r.status === undefined || r.status !== 500, 'no server error').toBe(true);
  expect(String(r.body?.scheduleHeadline ?? ''), 'the script text is cleaned or the name is refused').not.toContain('<script');
});
