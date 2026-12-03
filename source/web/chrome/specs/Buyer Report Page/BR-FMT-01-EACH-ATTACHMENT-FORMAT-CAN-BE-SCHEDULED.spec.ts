import { test, expect, scheduleReport } from './_support/report';

// Manual: TC_SCHED_FORMAT_01.
test("BR-FMT-01-EACH-ATTACHMENT-FORMAT-CAN-BE-SCHEDULED .pdf, .xlsx and .csv are each accepted and sent as chosen", async ({ page, qa }) => {
  const names = await qa.make(3);
  const wanted = [['.pdf', 'pdf'], ['.xlsx', 'xlsx'], ['.csv', 'csv']] as const;
  for (let i = 0; i < 3; i++) {
    const r = await scheduleReport(page, names[i], { format: wanted[i][0], headline: `QA ${wanted[i][1]}` });
    expect(r.status, `${wanted[i][0]} accepted`).toBe(201);
    expect(r.body.attachmentType, `${wanted[i][0]} sent`).toBe(wanted[i][1]);
  }
});
