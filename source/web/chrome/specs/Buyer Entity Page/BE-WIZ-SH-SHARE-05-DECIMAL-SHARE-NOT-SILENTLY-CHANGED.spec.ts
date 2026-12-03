import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). Same family as KI-BE-017 if the share box strips the point; the script records what the box does.
test("BE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED A decimal point typed in Share Percentage is not silently dropped (33.5 must not become 335)", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, 'sharePercentage', '33.5');
  await touch(page, 'sharePercentage');
  const shown = await valueOf(page, 'sharePercentage');
  expect(shown !== '335' || (await errorText(page, 'sharePercentage')) !== '', `33.5 must be kept, cut or refused with a message, not turned into 335 (the box shows "${shown}")`).toBe(true);
  expectNoWrites(w);
});
