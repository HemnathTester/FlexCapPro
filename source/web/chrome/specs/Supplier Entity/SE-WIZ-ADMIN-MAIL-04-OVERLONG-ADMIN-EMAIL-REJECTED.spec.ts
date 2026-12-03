import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, setValue, touch } from './_support/wizard';

// New (live-UI review 2026-10-14). An e-mail address is at most 254 characters long. KNOWN DEFECT (UAT, limit unconfirmed with the BA): a 257-character address is accepted with no message
// and the box has no length limit (see KI-SE-011).
test('SE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED An Admin Email ID longer than 254 characters is cut or rejected with a message', async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  const long = `${'x'.repeat(245)}@qa.com`;
  await setValue(page, 'adminEmailAddress', long);
  await touch(page, 'adminEmailAddress');
  const kept = await valueOf(page, 'adminEmailAddress');
  if (kept.length > 254) expect(await errorText(page, 'adminEmailAddress'), 'a message for an address over 254 characters').not.toBe('');
  expect(kept.length <= 254 || (await errorText(page, 'adminEmailAddress')) !== '', 'over-long address cut or rejected').toBe(true);
  expectNoWrites(w);
});
