import { test, expect, scheduleReport } from './_support/report';

// Manual: extra (live-UI review).
test("BR-NAME-08-SPECIAL-CHARACTERS-AND-ARABIC-IN-THE-REPORT-NAME-ARE-ACCEPTED A name with punctuation and Arabic letters is accepted and sent unchanged", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const name = "Al-Amin & Sons (Q4) #1 تقرير";
  const r = await scheduleReport(page, n, { headline: name });
  expect(r.status).toBe(201);
  expect(r.body.scheduleHeadline).toBe(name);
});
