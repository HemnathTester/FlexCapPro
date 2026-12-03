import { test, expect, scheduleForMail, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_EMAIL_01. Real mail from the buyer inbox in yopmail; the Schedule Time is read on a UTC clock.
test("BR-MAIL-01-SCHEDULED-REPORT-MAIL-ARRIVES-AT-THE-CONFIGURED-TIME The e-mail is generated in the configured minute and delivered right after it, not earlier and not late @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const { known, target } = await scheduleForMail(page, browser, n, { headline: 'Mail timing' });
  const mail = await waitForScheduledMail(browser, n, known);
  expect(mail.stamp, 'the attachment name carries the generation time').toBeDefined();
  expect(mail.stamp!, 'not generated before the configured minute').toBeGreaterThanOrEqual(target.epoch);
  expect(mail.stamp! - target.epoch, 'generated within 2 minutes of the configured time').toBeLessThan(2 * 60000);
  expect(mail.arrivedAt, 'delivered after the configured time').toBeGreaterThanOrEqual(target.epoch);
});
