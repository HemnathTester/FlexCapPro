import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_YEARS_04.
test("SE-WIZ-BIZ-YEARS-04-NON-NUMERIC-YEARS-IN-BUSINESS-REJECTED Letters in Years in Business are not accepted", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { yearsInBusiness: "abc" });
  const shown = await valueOf(page, "yearsInBusiness");
  if (/[a-z]/i.test(shown)) {
    const before = w.saves.length;
  await proceed(w);
    expect(await errorText(page, "yearsInBusiness"), 'letters need a message').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
