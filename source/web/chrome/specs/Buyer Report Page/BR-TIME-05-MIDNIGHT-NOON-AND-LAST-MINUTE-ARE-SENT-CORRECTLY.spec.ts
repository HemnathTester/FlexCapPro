import { test, expect, scheduleReport } from './_support/report';

// Manual: extra (live-UI review).
test("BR-TIME-05-MIDNIGHT-NOON-AND-LAST-MINUTE-ARE-SENT-CORRECTLY 12:00 AM, 12:00 PM and 11:59 PM are sent as 00:00, 12:00 and 23:59", async ({ page, qa }) => {
  const names = await qa.make(3);
  const cases = [[12, 0, 'AM', '00:00'], [12, 0, 'PM', '12:00'], [11, 59, 'PM', '23:59']] as const;
  for (let i = 0; i < 3; i++) {
    const [h, m, ap, want] = cases[i];
    const r = await scheduleReport(page, names[i], { time: { h, m, ap }, headline: `QA time ${want}` });
    expect(r.body.scheduleTime, `${h}:${String(m).padStart(2, '0')} ${ap}`).toBe(want);
  }
});
