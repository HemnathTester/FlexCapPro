import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// Manual: TC_ADMIN_EIDNUM_03. LIVE: The live field is numeric (letters cannot be typed), so a too-short number is used for the invalid case.
test("BE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED An invalid Emirates ID Number (784) is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminCivilId: "784" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "adminCivilId"), 'a message for 784').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
