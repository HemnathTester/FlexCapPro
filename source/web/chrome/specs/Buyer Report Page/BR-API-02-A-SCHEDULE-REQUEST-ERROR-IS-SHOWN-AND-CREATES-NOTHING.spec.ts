import { test, expect, openSaved, titlesIn, openSchedule, nameInput, submitSchedule } from './_support/report';

// Manual: extra (live-UI review). The failure is simulated locally; nothing is written. LIVE: the pop-up shows no message at all when the schedule request fails.
test("BR-API-02-A-SCHEDULE-REQUEST-ERROR-IS-SHOWN-AND-CREATES-NOTHING When the server fails (HTTP 500) while scheduling, a message is shown and the report stays unscheduled @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('QA server error');
  await page.route(/save-schedule/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: 'Internal error', data: null }) }));
  await submitSchedule(d).click();
  await page.waitForTimeout(2500);
  const text = ((await page.locator('body').innerText()) + '').replace(/\s+/g, ' ');
  expect(text, 'a readable error message').toMatch(/unable|failed|error|try again|something went wrong/i);
  await page.unroute(/save-schedule/);
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled')).not.toContain(n);
});
