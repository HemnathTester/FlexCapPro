import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017).
test("SE-WIZ-BIZ-YEARS-05-DECIMAL-YEARS-IN-BUSINESS-NOT-SILENTLY-CHANGED A decimal point typed in Years in Business is not silently dropped (7.5 must not become 75) @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "yearsInBusiness", "7.5");
  await touch(page, "yearsInBusiness");
  const shown = await valueOf(page, "yearsInBusiness");
  expect(shown !== "75" || (await errorText(page, "yearsInBusiness")) !== '', `7.5 must be kept, cut or refused with a message, not turned into 75 (the box shows "${shown}")`).toBe(true);
  expectNoWrites(w);
});
