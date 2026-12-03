import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, proceed, advanced, fillBiz } from './_support/wizard';

// New (live-UI review 2026-10-14). A business has at least one entity, so 0 in "Number of Entities" should be rejected (same rule as the manual case for Years in Business).
// LIVE: 0 is accepted with no message. The rule is not confirmed with the BA (OQ-7); KNOWN DEFECT until then (see KI-SE-013).
test('SE-WIZ-BIZ-OUTLETS-05-ZERO-NUMBER-OF-ENTITIES-REJECTED Zero in Number of Entities is rejected with a message and the step cannot be completed @known-defect', async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { numberOfOutlets: '0' });
  const shown = await valueOf(page, 'numberOfOutlets');
  const before = w.saves.length;
  await proceed(w);
  if (shown === '0') {
    expect(await errorText(page, 'numberOfOutlets'), 'a message for 0').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed with 0').toBe(false);
  }
  void setValue;
  expectNoWrites(w);
});
