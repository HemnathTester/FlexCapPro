import { test, expect, MAIL_INBOX, scheduleForMail, mailSubjectOf, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_BR_04.
test("BR-RULE-04-REPORT-IS-NOT-GENERATED-BEFORE-THE-CONFIGURED-TIME No mail arrives before the configured minute; the report is generated in it @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const { known, target } = await scheduleForMail(page, browser, n, { headline: 'Mail not early', minutes: 5 });
  const wait = Math.max(0, target.epoch - Date.now() - 30000);
  await page.waitForTimeout(wait);
  await expect(yopmail.waitForNew(browser, MAIL_INBOX, { subject: mailSubjectOf(n), known, timeoutMs: 15000 }), 'no mail before the configured time').rejects.toThrow();
  const mail = await waitForScheduledMail(browser, n, known, 5);
  expect(mail.stamp!, 'generated at or after the configured minute').toBeGreaterThanOrEqual(target.epoch);
});
