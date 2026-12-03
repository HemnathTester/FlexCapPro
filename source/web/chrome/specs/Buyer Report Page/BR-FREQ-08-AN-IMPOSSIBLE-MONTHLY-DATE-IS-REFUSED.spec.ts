import { test, expect, openSaved, openSchedule, freqPill, nameInput, submitSchedule } from './_support/report';

// Manual: extra (live-UI review). Checks only the request that is sent; a schedule for 31 February would never run.
test("BR-FREQ-08-AN-IMPOSSIBLE-MONTHLY-DATE-IS-REFUSED A Monthly schedule for 31 February (a date that never comes) is refused or corrected, not silently saved @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await freqPill(d, 'Monthly').click();
  await d.locator('select').nth(0).selectOption('February');
  await d.locator('select').nth(1).selectOption('31');
  await nameInput(d).fill('QA monthly february 31');
  let sentBody: any = null;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sentBody = JSON.parse(r.postData() ?? '{}'); });
  await submitSchedule(d).click();
  await page.waitForTimeout(2500);
  const refused = sentBody === null;
  const corrected = sentBody !== null && !(sentBody.scheduleMonth === 'February' && Number(sentBody.scheduleDate) > 29);
  expect(refused || corrected, 'February 31 is refused or changed to a real date').toBe(true);
});
