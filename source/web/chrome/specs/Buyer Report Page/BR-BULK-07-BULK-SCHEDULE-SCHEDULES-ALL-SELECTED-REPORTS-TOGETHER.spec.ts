import { test, expect, openSaved, card, bulkAction, cardCheck, titlesIn, scheduleDialog, nameInput, submitSchedule, bulkItems } from './_support/report';

// Manual: extra (live-UI review).
test("BR-BULK-07-BULK-SCHEDULE-SCHEDULES-ALL-SELECTED-REPORTS-TOGETHER Bulk Schedule opens the pop-up once and schedules both selected reports with one request", async ({ page, qa }) => {
  const [a, b] = await qa.make(2);
  await openSaved(page);
  await cardCheck(card(page, a)).click();
  await cardCheck(card(page, b)).click();
  await bulkAction(page, 'saved').click();
  await bulkItems(page, 'saved').filter({ hasText: 'Schedule' }).click();
  const d = scheduleDialog(page);
  await expect(d).toBeVisible();
  await nameInput(d).fill('QA bulk schedule');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()));
  await submitSchedule(d).click();
  const res = await wait;
  expect(res.status()).toBe(201);
  expect(JSON.parse(res.request().postData() ?? '{}').reportId.length, 'both reports in one schedule request').toBe(2);
  await page.waitForTimeout(2500);
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled')).toEqual(expect.arrayContaining([a, b]));
});
