import { test, expect, scheduleForMail, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_EMAIL_04.
test("BR-MAIL-04-MAIL-WITHOUT-A-MESSAGE-IS-STILL-SENT-AND-CLEAN With no Message typed the e-mail is still sent, with no empty or broken text @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const { known } = await scheduleForMail(page, browser, n, { headline: 'Mail no message', message: '' });
  const mail = await waitForScheduledMail(browser, n, known);
  expect(mail.text, 'the report is attached').toMatch(/ScheduledReport_\d{8}_\d{6}\.pdf/);
  expect(mail.text, 'no broken placeholders').not.toMatch(/undefined|null|NaN|\{\{|\[object/i);
  expect(mail.text).toContain('Mail no message');
});
