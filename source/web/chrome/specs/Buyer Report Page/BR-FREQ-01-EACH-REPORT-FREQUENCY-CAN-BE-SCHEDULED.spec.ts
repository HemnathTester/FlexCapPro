import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_FREQ_01.
test("BR-FREQ-01-EACH-REPORT-FREQUENCY-CAN-BE-SCHEDULED Daily, Weekly and Monthly are each accepted and sent as chosen", async ({ page, qa }) => {
  const names = await qa.make(3);
  const wanted = ['Daily', 'Weekly', 'Monthly'] as const;
  for (let i = 0; i < 3; i++) {
    const r = await scheduleReport(page, names[i], { freq: wanted[i], headline: `QA ${wanted[i]}` });
    expect(r.status, `${wanted[i]} accepted`).toBe(201);
    expect(r.body.scheduleType, `${wanted[i]} sent`).toBe(wanted[i]);
  }
});
