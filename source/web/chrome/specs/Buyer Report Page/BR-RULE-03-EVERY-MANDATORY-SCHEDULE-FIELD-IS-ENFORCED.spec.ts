import { test, expect, openSaved, openSchedule, nameInput, submitSchedule, cancelSchedule, setTime } from './_support/report';

// Manual: TC_BR_03. LIVE: the Report Name is enforced; an empty Schedule Time is accepted (see BR-TIME-02). Frequency and Attachment Format are always preselected.
test("BR-RULE-03-EVERY-MANDATORY-SCHEDULE-FIELD-IS-ENFORCED Leaving out the Report Name or the Schedule Time (one at a time) blocks the schedule @known-defect", async ({ page, qa }) => {
  const [a, b] = await qa.make(2);
  await openSaved(page);
  let d = await openSchedule(page, a);
  let sent = 0;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent++; });
  await setTime(page, d, 8, 0, 'AM');
  await submitSchedule(d).click();
  await page.waitForTimeout(1500);
  expect(sent, 'no Report Name: blocked').toBe(0);
  await cancelSchedule(d).click();
  d = await openSchedule(page, b);
  await nameInput(d).fill('QA only name');
  await submitSchedule(d).click();
  await page.waitForTimeout(1500);
  expect(sent, 'no Schedule Time: blocked').toBe(0);
});
