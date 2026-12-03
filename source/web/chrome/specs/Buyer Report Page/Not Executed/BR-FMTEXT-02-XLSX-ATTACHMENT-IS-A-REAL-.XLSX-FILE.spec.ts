import { test, expect, scheduleForMail, waitForScheduledMail } from '../_support/report';
import { yopmail } from '../../../utils/yopmail';

// Manual: TC_SCHED_FORMAT_EXT02.
test("BR-FMTEXT-02-XLSX-ATTACHMENT-IS-A-REAL-.XLSX-FILE Choosing .xlsx sends an attachment that is a real .xlsx file @slow", async ({ page, qa, browser }) => {
  test.fixme(true, "Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare \"Verify you are human\" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.");
  test.skip(process.env.RUN_SLOW !== '1', 'Slow scenario (about 5 to 8 minutes, reads a real e-mail in yopmail). Run with --slow to include it.');
  test.setTimeout(15 * 60 * 1000);
  const [n] = await qa.make(1);
  const { known } = await scheduleForMail(page, browser, n, { headline: 'Mail .xlsx', format: '.xlsx' as const });
  const mail = await waitForScheduledMail(browser, n, known, 3, { attachments: true });
  expect(mail.file, 'attachment name ends with .xlsx').toMatch(/\.xlsx$/);
  const f = mail.files?.[0];
  expect(f, 'the attachment can be downloaded from the mail').toBeTruthy();
  test.info().annotations.push({ type: 'observed', description: 'download status ' + f!.status + ', ' + f!.length + ' bytes' });
  expect(f!.status === 200 && f!.length > 0, 'the attachment downloads and is not empty').toBe(true);
  expect(f!.head.startsWith('PK'), 'an xlsx file is a zip package (starts with PK)').toBe(true);
});
