import { test, expect, openSaved, openSchedule, scheduleDialog, submitSchedule } from './_support/report';

// Manual: TC_SCHED_NAME_02.
test("BR-NAME-02-AN-EMPTY-REPORT-NAME-IS-REFUSED An empty Report Name shows \"Report Name is required\" and creates nothing", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  let sent = false;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent = true; });
  await submitSchedule(d).click();
  await expect(d).toContainText('Report Name is required');
  await page.waitForTimeout(800);
  expect(sent, 'nothing sent').toBe(false);
  await expect(scheduleDialog(page), 'the pop-up stays open').toBeVisible();
});
