import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017).
test("SE-WIZ-BIZ-MONTHVOL-06-DECIMAL-EXPECTED-MONTHLY-TRANS-VOLUME-NOT-SILENTLY-CHANGED A decimal point typed in Expected Monthly Trans Volume is not silently dropped (1000.50 must not become 100050) @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "expectedMonthlyTransVolume", "1000.50");
  await touch(page, "expectedMonthlyTransVolume");
  const shown = await valueOf(page, "expectedMonthlyTransVolume");
  expect(shown !== "100050" || (await errorText(page, "expectedMonthlyTransVolume")) !== '', `1000.50 must be kept, cut or refused with a message, not turned into 100050 (the box shows "${shown}")`).toBe(true);
  expectNoWrites(w);
});
