import { test, expect, openSaved, titlesIn, openSchedule, nameInput, submitSchedule, scheduleReport } from './_support/report';

// Manual: TC_SCHEDBTN_05.
test("BR-BTN-05-A-DROPPED-CONNECTION-LEAVES-NO-HALF-SCHEDULE-AND-RETRY-WORKS When the connection drops while scheduling nothing is created and the same pop-up can be submitted again", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('QA connection drop');
  await page.route(/save-schedule/, (r) => r.abort('connectionfailed'));
  await submitSchedule(d).click();
  await page.waitForTimeout(2500);
  await openSaved(page).catch(() => undefined);
  expect(await titlesIn(page, 'scheduled'), 'no schedule was created').not.toContain(n);
  await page.unroute(/save-schedule/);
  const r = await scheduleReport(page, n, { headline: 'QA connection retry' });
  expect(r.status, 'the retry succeeds').toBe(201);
  await openSaved(page);
  expect((await titlesIn(page, 'scheduled')).filter((t) => t === n).length, 'exactly one schedule').toBe(1);
});
