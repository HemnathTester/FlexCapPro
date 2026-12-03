import { test, expect, openSaved, titlesIn, openSchedule, nameInput, submitSchedule, setTime, popupText, masterTab, savedTab, MAIL_INBOX, utcAhead, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_E2E_01.
test("BR-E2E-01-FULL-FLOW-DASHBOARD-TO-MAIL Dashboard, side menu Reports, Saved Reports, Schedule, success message, report moves to Scheduled and the mail arrives with the attachment @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const known = await yopmail.snapshot(browser, MAIL_INBOX);
  const target = utcAhead(3);
  await page.goto('/freightForwarders/dashboard');
  await page.locator('aside a', { hasText: 'Reports' }).first().click();
  await expect(masterTab(page)).toBeVisible({ timeout: 20000 });
  await savedTab(page).click();
  await expect(page.locator('.report-header-controls')).toHaveCount(2, { timeout: 20000 });
  const d = await openSchedule(page, n);
  await setTime(page, d, target.h, target.m, target.ap);
  await nameInput(d).fill('Weekly Milton Buyers Report');
  const msg = popupText(page);
  await submitSchedule(d).click();
  expect(await msg, 'success message').toMatch(/schedul|success/i);
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled'), 'the report moved to the Scheduled panel').toContain(n);
  const mail = await waitForScheduledMail(browser, n, known);
  expect(mail.text, 'mail names the schedule').toContain('Weekly Milton Buyers Report');
  expect(mail.file, 'with the attachment').toMatch(/\.pdf$/);
});
