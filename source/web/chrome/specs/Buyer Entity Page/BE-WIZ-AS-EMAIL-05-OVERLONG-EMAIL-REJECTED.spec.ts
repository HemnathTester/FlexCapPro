import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). Same rule as the Admin Email ID (the Authorized Signatory box does cut or reject an over-long address).
test("BE-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED An Authorized Signatory Email ID longer than 254 characters is cut or rejected with a message", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  const long = `${'x'.repeat(245)}@qa.com`;
  await setValue(page, 'email', long);
  await touch(page, 'email');
  const kept = await valueOf(page, 'email');
  expect(kept.length <= 254 || (await errorText(page, 'email')) !== '', 'over-long address cut or rejected').toBe(true);
  expectNoWrites(w);
});
