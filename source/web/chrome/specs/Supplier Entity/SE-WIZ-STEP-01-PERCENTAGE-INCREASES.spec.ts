import { test, expect, openWizardAt, expectNoWrites, proceed, fillBiz, fillDoc, fillStakeholders, fillSignatory, fillBanks, fillAdmin, fillInvoices, fillCompliance } from './_support/wizard';

// Manual: TC_STEP_01.
test("SE-WIZ-STEP-01-PERCENTAGE-INCREASES The profile completion percentage rises with every completed step and reaches 100% at Review & Submit @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const seen: number[] = [];
  const read = async () => { const t = (await page.locator('.timeline-row').allInnerTexts()).join(' ').match(/(\d+)%/); return t ? Number(t[1]) : NaN; };
  seen.push(await read());
  const steps: [string, () => Promise<void>][] = [
    ['biz', () => fillBiz(w)], ['clic', () => fillDoc(w)], ['aoa', () => fillDoc(w)], ['sh', () => fillStakeholders(w)], ['as', () => fillSignatory(w)],
    ['bank', () => fillBanks(w)], ['admin', () => fillAdmin(w)], ['inv', () => fillInvoices(w)], ['comp', () => fillCompliance(w)],
  ];
  for (const [, fill] of steps) { await fill(); await proceed(w); seen.push(await read()); }
  test.info().annotations.push({ type: 'observed', description: `percentages per step: ${seen.join(', ')}` });
  expect(seen.every((n) => !Number.isNaN(n)), `a percentage is shown at every step (${seen.join(', ')})`).toBe(true);
  for (let i = 1; i < seen.length; i++) expect(seen[i], `step ${i + 1} is higher than step ${i} (${seen.join(', ')})`).toBeGreaterThan(seen[i - 1]);
  expect(seen.at(-1), 'the review step is 100%').toBe(100);
  expectNoWrites(w);
});
