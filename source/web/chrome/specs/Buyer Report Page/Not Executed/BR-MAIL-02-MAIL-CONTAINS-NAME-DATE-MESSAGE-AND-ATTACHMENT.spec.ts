import { test, expect, scheduleForMail, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_EMAIL_02. VERIFIED 2026-10-16: the e-mail has the Report Name, the date and the PDF, but NOT the time and NOT the typed Message.
test("BR-MAIL-02-MAIL-CONTAINS-NAME-DATE-MESSAGE-AND-ATTACHMENT The e-mail carries the Report Name, the generated date and time, the typed Message and the attachment in the chosen format @slow @known-defect", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const message = 'Please review this weeks outstanding invoices';
  const { known } = await scheduleForMail(page, browser, n, { headline: 'Mail contents', message });
  const mail = await waitForScheduledMail(browser, n, known);
  expect(mail.subject, 'subject names the report').toContain('Scheduled Report');
  expect(mail.text, 'the Report Name typed in the pop-up').toContain('Mail contents');
  expect(mail.text, 'the generated date').toMatch(/Generated on \d{1,2} \w{3} \d{4}/);
  expect(mail.file, 'an attachment in the chosen format (.pdf)').toMatch(/\.pdf$/);
  expect(mail.text, 'the generated TIME as well as the date').toMatch(/Generated on \d{1,2} \w{3} \d{4}[ ,]+(at )?\d{1,2}:\d{2}/);
  expect(mail.text, 'the Message typed in the pop-up').toContain(message);
});
