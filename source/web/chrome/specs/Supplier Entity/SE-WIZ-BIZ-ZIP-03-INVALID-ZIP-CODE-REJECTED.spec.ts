import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_ZIP_03. LIVE: The field holds at most 10 characters.
test("SE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED An invalid ZIP Code (AB!!) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { zipCode: "AB!!" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "zipCode"), 'a message for AB!!').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
