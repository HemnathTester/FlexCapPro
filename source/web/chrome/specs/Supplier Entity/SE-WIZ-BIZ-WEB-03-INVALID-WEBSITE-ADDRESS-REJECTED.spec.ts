import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_WEB_03.
test("SE-WIZ-BIZ-WEB-03-INVALID-WEBSITE-ADDRESS-REJECTED An invalid Website Address (wwrehanairlines) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { websiteAddress: "wwrehanairlines" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "websiteAddress"), 'a message for wwrehanairlines').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
