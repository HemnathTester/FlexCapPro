import { test, expect, openSaved, titlesIn, openSchedule, scheduleDialog, nameInput } from './_support/report';

// Manual: extra (live-UI review).
test("BR-POP-06-THE-X-AND-CANCEL-CLOSE-THE-SCHEDULE-POPUP The red X closes the Create Schedule Report pop-up without scheduling", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('QA closed with x');
  let sent = 0;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent++; });
  await d.locator('.pi-times').click();
  await expect(scheduleDialog(page)).toHaveCount(0);
  expect(sent).toBe(0);
  expect(await titlesIn(page, 'saved')).toContain(n);
});
