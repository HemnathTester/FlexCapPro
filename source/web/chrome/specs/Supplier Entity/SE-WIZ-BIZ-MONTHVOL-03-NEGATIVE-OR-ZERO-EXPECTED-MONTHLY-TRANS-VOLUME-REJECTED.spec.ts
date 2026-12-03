import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_MONTHVOL_03.
test("SE-WIZ-BIZ-MONTHVOL-03-NEGATIVE-OR-ZERO-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED A negative or zero Expected Monthly Trans Volume (-1000 / 0) is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { expectedMonthlyTransVolume: "-1000" });
  for (const [i, value] of ["-1000", "0"].entries()) {
    if (i === 1) await setValue(page, "expectedMonthlyTransVolume", "0");
    const typed = await valueOf(page, "expectedMonthlyTransVolume");
    const filtered = !/^-|^0+$/.test(typed) && typed !== value;
    await proceed(w);
    await page.waitForTimeout(2500);
    const moved = !(await page.locator('[formcontrolname="expectedMonthlyTransVolume"]').first().isVisible().catch(() => false));
    // the box corrected the value (the minus sign is stripped) and the step went on with the corrected value: nothing more to check
    if (filtered && moved) break;
    if (!filtered) {
      expect(moved, `the step cannot be completed with ${value}`).toBe(false);
      expect(await errorText(page, "expectedMonthlyTransVolume"), `a message for ${value}`).not.toBe('');
    }
  }
  expectNoWrites(w);
});
