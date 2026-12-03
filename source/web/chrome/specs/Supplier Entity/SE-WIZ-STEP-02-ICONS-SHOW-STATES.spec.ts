import { test, expect, openWizardAt, expectNoWrites, stepStates } from './_support/wizard';

// Manual: TC_STEP_02.
test("SE-WIZ-STEP-02-ICONS-SHOW-STATES The stepper shows one current step, completed steps and pending steps differently", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  const states = await stepStates(page);
  test.info().annotations.push({ type: 'observed', description: JSON.stringify(states) });
  const current = states.filter((s) => s.current);
  expect(current.length, 'exactly one current step').toBe(1);
  const pending = states.filter((s) => /Authorized Signatory|Bank Account|Account Admin|Upload Invoice|Compliance|Review/.test(s.text));
  expect(pending.length, 'later steps are listed').toBeGreaterThanOrEqual(5);
  expect(new Set(pending.map((s) => s.look)).size, 'pending steps look alike').toBe(1);
  expect(pending[0].look, 'pending steps look different from the current step').not.toBe(current[0].look);
  const done = states.filter((s) => /Business Details|Business Info/.test(s.text));
  expect(done.some((s) => s.look !== pending[0].look), 'completed steps look different from pending steps').toBe(true);
  expectNoWrites(w);
});
