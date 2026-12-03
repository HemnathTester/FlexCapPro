import { test, expect, scheduleReport, MAIL_INBOX, utcAhead, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_BR_05.
test("BR-RULE-05-EACH-MAIL-HAS-EXACTLY-THE-CHOSEN-FORMAT Three reports scheduled as .pdf, .xlsx and .csv each arrive with exactly that format, never a fallback @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(20 * 60 * 1000);
  const names = await qa.make(3);
  const formats = ['.pdf', '.xlsx', '.csv'] as const;
  const known = await yopmail.snapshot(browser, MAIL_INBOX);
  const target = utcAhead(6);
  for (let i = 0; i < 3; i++) await scheduleReport(page, names[i], { headline: `Mail format ${i}`, format: formats[i], time: { h: target.h, m: target.m, ap: target.ap } });
  for (let i = 0; i < 3; i++) {
    const mail = await waitForScheduledMail(browser, names[i], known, 6);
    expect(mail.file, `${formats[i]} schedule sends a ${formats[i]} file`).toMatch(new RegExp(`\\\\${formats[i]}$`));
  }
});
