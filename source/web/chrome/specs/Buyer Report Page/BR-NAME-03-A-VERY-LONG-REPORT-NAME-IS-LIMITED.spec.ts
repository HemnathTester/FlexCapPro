import { test, expect, openSaved, openSchedule, scheduleDialog, nameInput, submitSchedule } from './_support/report';

// Manual: TC_SCHED_NAME_03. LIVE (probe): the box has no length limit.
test("BR-NAME-03-A-VERY-LONG-REPORT-NAME-IS-LIMITED A 300-character Report Name is cut or refused @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('N'.repeat(300));
  const kept = (await nameInput(d).inputValue()).length;
  const max = await nameInput(d).getAttribute('maxlength');
  test.info().annotations.push({ type: 'observed', description: `kept ${kept} of 300 characters, maxlength attribute: ${max}` });
  if (kept >= 300) {
    await submitSchedule(d).click();
    await page.waitForTimeout(1500);
    await expect(d, 'a message refuses the long name').toContainText(/maximum|too long|characters|limit/i);
  }
  expect(kept < 300 || (await scheduleDialog(page).count()) > 0, 'a 300-character name is not simply accepted').toBe(true);
});
