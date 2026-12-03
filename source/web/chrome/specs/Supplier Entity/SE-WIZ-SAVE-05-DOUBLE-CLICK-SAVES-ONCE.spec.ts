import { test, expect, openWizardAt, expectNoWrites, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). The save is answered locally and counted.
test("SE-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE Double-clicking Save and Proceed sends one save, not two", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w);
  const before = w.saves.length;
  await page.getByRole('button', { name: /Save and Proceed/ }).dblclick();
  await page.waitForTimeout(2500);
  expect(w.saves.length - before, 'one save request').toBe(1);
  expectNoWrites(w);
});
