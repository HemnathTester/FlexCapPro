import { test, expect, openSaved, card, titlesIn, openSchedule, nameInput, submitSchedule } from './_support/report';

// Manual: TC_SCHEDBTN_04.
test("BR-BTN-04-DOUBLE-CLICK-ON-SCHEDULE-REPORT-CREATES-ONE-SCHEDULE A double-click on Schedule Report sends one request and creates one schedule", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('QA double click');
  let sent = 0;
  page.on('request', (r) => { if (/save-schedule/.test(r.url()) && r.method() === 'POST') sent++; });
  await submitSchedule(d).dblclick();
  await page.waitForTimeout(3000);
  expect(sent, 'one schedule request').toBe(1);
  await openSaved(page);
  expect((await titlesIn(page, 'scheduled')).filter((t) => t === n).length, 'one scheduled card').toBe(1);
});
