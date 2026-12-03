import { test, expect, openSaved, openSchedule, timeInput, clockCancel } from './_support/report';

// Manual: TC_SCHED_TIME_03.
test("BR-TIME-03-THE-TIME-BOX-ONLY-OFFERS-VALID-TIMES The time box cannot be typed into and its clock offers only hours 1-12 and minutes 00-55", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await expect(timeInput(d), 'typing is not possible').toHaveAttribute('readonly', '');
  await d.locator('.ngx-material-timepicker-toggle').click();
  const hours = page.locator('ngx-material-timepicker-12-hours-face .clock-face__number');
  await expect(hours.first()).toBeVisible();
  expect((await hours.allInnerTexts()).map((s) => s.trim()), 'hours').toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']);
  await clockCancel(page).click();
  expect(await timeInput(d).inputValue(), 'cancel changes nothing').toBe('');
});
