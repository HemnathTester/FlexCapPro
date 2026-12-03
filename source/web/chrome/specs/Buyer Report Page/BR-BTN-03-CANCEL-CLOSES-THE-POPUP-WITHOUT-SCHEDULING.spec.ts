import { test, expect, openSaved, titlesIn, openSchedule, scheduleDialog, freqPill, nameInput, cancelSchedule, setTime } from './_support/report';

// Manual: TC_SCHEDBTN_03.
test("BR-BTN-03-CANCEL-CLOSES-THE-POPUP-WITHOUT-SCHEDULING Cancel closes the pop-up, sends nothing and leaves the report unscheduled", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await freqPill(d, 'Monthly').click();
  await nameInput(d).fill('QA cancelled');
  await setTime(page, d, 10, 15, 'PM');
  let sent = 0;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent++; });
  await cancelSchedule(d).click();
  await expect(scheduleDialog(page)).toHaveCount(0);
  expect(sent, 'nothing was sent').toBe(0);
  await openSaved(page);
  expect(await titlesIn(page, 'saved'), 'still saved').toContain(n);
  expect(await titlesIn(page, 'scheduled'), 'not scheduled').not.toContain(n);
});
