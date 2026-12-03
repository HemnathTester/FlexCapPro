import { test, expect, openWizardAt, expectNoWrites, fld, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_STEP_03.
test("SE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID Save and Proceed does not move on while one mandatory field is invalid, and nothing already typed is lost", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { email: 'user@' });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'one invalid field blocks the step').toBe(false);
  expect(await errorText(page, 'email'), 'the invalid field is named').not.toBe('');
  await expect(fld(page, 'name'), 'still on the same step with the typed data').toHaveValue('Rehan');
  await expect(fld(page, 'idNumber')).toHaveValue('784198012345671');
  expectNoWrites(w);
});
