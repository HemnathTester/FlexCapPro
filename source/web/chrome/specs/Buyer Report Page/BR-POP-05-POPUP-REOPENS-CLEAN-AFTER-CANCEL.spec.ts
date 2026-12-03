import { test, expect, openSaved, openSchedule, scheduleDialog, freqPill, formatPill, nameInput, messageBox, cancelSchedule } from './_support/report';

// Manual: TC_SCHEDPOPUP_05.
test("BR-POP-05-POPUP-REOPENS-CLEAN-AFTER-CANCEL After typing and cancelling, the pop-up opens again with the default form", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  let d = await openSchedule(page, n);
  await freqPill(d, 'Weekly').click();
  await formatPill(d, '.xlsx').click();
  await nameInput(d).fill('half typed');
  await messageBox(d).fill('half message');
  await cancelSchedule(d).click();
  await expect(scheduleDialog(page)).toHaveCount(0);
  d = await openSchedule(page, n);
  expect(await nameInput(d).inputValue(), 'name is empty').toBe('');
  expect(await messageBox(d).inputValue(), 'message is empty').toBe('');
  await expect(freqPill(d, 'Daily'), 'Daily is selected again').toHaveClass(/active|selected|primary|btn-dark|filled/);
});
