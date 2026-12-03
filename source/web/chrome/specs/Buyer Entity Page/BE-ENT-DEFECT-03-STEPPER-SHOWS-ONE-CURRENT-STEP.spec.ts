import { test, expect, openWizard, stepTitles } from './_support/entity';

// Manual: TC_ENT_DEFECT_03. The wizard stepper must not show several steps as active or complete at once for a brand-new entity. Only the current step is highlighted.
// The stepper lists a "Business Details" group heading and nine steps (Business Info ... Review & Submit; the Buyer wizard has no Bank step).
test('BE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP For a new entity the wizard stepper highlights only Business Info; every other step looks pending', async ({ page }) => {
  await openWizard(page);
  await expect(stepTitles(page)).toHaveCount(10);
  const titles = await stepTitles(page).evaluateAll((els) => els.map((e) => ({ text: (e.textContent ?? '').trim(), cls: e.className })));
  const current = titles.filter((t) => /current-title/.test(t.cls));
  expect(current.map((t) => t.text), 'exactly one current step').toEqual(['Business Info']);
  const lookDone = titles.filter((t) => /complete|done|success|finished/i.test(t.cls));
  expect(lookDone.map((t) => t.text), 'no step looks complete').toEqual([]);
  const muted = titles.filter((t) => /\bmuted\b/.test(t.cls)).map((t) => t.text);
  expect(muted, 'the eight later steps are muted').toEqual(expect.arrayContaining(['Commercial License', 'Articles of Association', 'Stakeholder Details', 'Authorized Signatory Details', 'Account Admin', 'Payment file', 'Compliance', 'Review & Submit']));
});
