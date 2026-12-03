import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_IDNUM_03.
test("BE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED An invalid ID Number (784-abc-###) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { idNumber: "784-abc-###" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "idNumber"), 'a message for 784-abc-###').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
