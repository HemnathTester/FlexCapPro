import { test, expect, scheduleForMail, mailSubjectOf, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_EMAIL_03. The pop-up has no recipient field: the mail goes to the e-mail of the logged-in buyer. Only one other inbox can be checked.
test("BR-MAIL-03-MAIL-GOES-ONLY-TO-THE-BUYER-INBOX The mail reaches the buyer account's inbox and not the supplier account's inbox @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const other = 'produbaiairlines';
  const otherKnown = await yopmail.snapshot(browser, other);
  const { known } = await scheduleForMail(page, browser, n, { headline: 'Mail recipient' });
  const mail = await waitForScheduledMail(browser, n, known);
  expect(mail.text, 'addressed to the buyer').toContain('MILTON BUYERS');
  await expect(yopmail.waitForNew(browser, other, { subject: mailSubjectOf(n), known: otherKnown, timeoutMs: 20000 }), 'nothing reached the supplier inbox').rejects.toThrow();
});
