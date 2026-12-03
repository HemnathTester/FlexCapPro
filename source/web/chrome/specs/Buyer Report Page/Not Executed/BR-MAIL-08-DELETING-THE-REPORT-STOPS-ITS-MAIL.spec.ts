import { test, expect, openSaved, card, MAIL_INBOX, scheduleForMail, mailSubjectOf } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_ACTION_03 and TC_E2E_04 (e-mail side). Waits past the scheduled minute and checks that nothing arrives.
test("BR-MAIL-08-DELETING-THE-REPORT-STOPS-ITS-MAIL A report that is scheduled and then deleted sends no mail at the scheduled time @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const { known } = await scheduleForMail(page, browser, n, { headline: 'Mail then delete', minutes: 3 });
  await openSaved(page);
  await card(page, n).locator('i[title="Delete"]').click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expect(card(page, n)).toHaveCount(0, { timeout: 15000 });
  await expect(yopmail.waitForNew(browser, MAIL_INBOX, { subject: mailSubjectOf(n), known, timeoutMs: 5.5 * 60 * 1000 }), 'no mail arrives after the report was deleted').rejects.toThrow();
});
