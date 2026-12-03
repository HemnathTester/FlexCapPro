import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, proceed, advanced, fillBiz, setValue } from './_support/wizard';

// New (live-UI review 2026-10-14). LIVE: the box only keeps digits: letters, a minus sign and a decimal point are removed as they are typed.
// Accepted either way: the characters are filtered out, or a message is shown and the step cannot be completed.
test("SE-WIZ-BIZ-EMPLOYEES-03-NON-NUMERIC-OR-NEGATIVE-EMPLOYEES-NOT-ACCEPTED Letters, a minus sign and a decimal point in Number of Employees are not accepted", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  for (const bad of ["abc", "-5", "1.5"]) {
    await setValue(page, "numberOfEmployees", bad);
    const shown = await valueOf(page, "numberOfEmployees");
    if (/[^0-9]/.test(shown)) {
      await fillBiz(w, { numberOfEmployees: bad });
      const before = w.saves.length;
      await proceed(w);
      expect(await errorText(page, "numberOfEmployees"), `a message for "${bad}"`).not.toBe('');
      expect(advanced(w, before), `the step cannot be completed with "${bad}"`).toBe(false);
    }
  }
  expectNoWrites(w);
});
