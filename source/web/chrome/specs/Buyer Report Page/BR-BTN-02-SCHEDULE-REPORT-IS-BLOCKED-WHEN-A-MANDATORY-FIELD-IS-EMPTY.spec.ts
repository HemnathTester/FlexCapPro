import { test, expect, openSaved, titlesIn, openSchedule, submitSchedule, cancelSchedule, setTime } from './_support/report';

// Manual: TC_SCHEDBTN_02. LIVE: only the Report Name can be empty (frequency and format are preselected). The empty time is BR-TIME-02.
test("BR-BTN-02-SCHEDULE-REPORT-IS-BLOCKED-WHEN-A-MANDATORY-FIELD-IS-EMPTY With the Report Name empty nothing is scheduled and the name is called out", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await setTime(page, d, 9, 30, 'AM');
  let sent = 0;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent++; });
  await submitSchedule(d).click();
  await expect(d).toContainText('Report Name is required');
  await page.waitForTimeout(800);
  expect(sent, 'no schedule is created').toBe(0);
  await cancelSchedule(d).click();
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled'), 'still not scheduled').not.toContain(n);
});
