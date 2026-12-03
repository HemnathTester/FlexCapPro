import { test, expect, openSaved, titlesIn, openSchedule, scheduleDialog, nameInput, submitSchedule, setTime, popupText } from './_support/report';

// Manual: TC_SCHEDBTN_01.
test("BR-BTN-01-SCHEDULE-REPORT-SUCCEEDS-WITH-VALID-DATA With valid data Schedule Report closes the pop-up, shows a success message and moves the report to the Scheduled panel", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('QA button success');
  await setTime(page, d, 9, 30, 'AM');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()));
  const msg = popupText(page);
  await submitSchedule(d).click();
  expect((await wait).status()).toBe(201);
  expect(await msg, 'a success message').toMatch(/success|schedul/i);
  await expect(scheduleDialog(page), 'the pop-up closes').toHaveCount(0);
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled'), 'the report is in the Scheduled panel').toContain(n);
  expect(await titlesIn(page, 'saved'), 'and no longer in the Saved panel').not.toContain(n);
});
