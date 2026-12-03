import { test, expect, openWizardAt, expectNoWrites, fld, proceed, advanced, addStakeholder } from './_support/wizard';

// Manual: TC_SH_SHARE_SUM02.
test("SE-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED Shares that add up to exactly 100% (60% + 40%) are accepted and the user moves on to the next step", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A', sharePercentage: '60' });
  await addStakeholder(w, { name: 'Stakeholder B', sharePercentage: '40', idNumber: 'B7654321' });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'exactly 100% is accepted').toBe(true);
  await expect(fld(page, 'designation'), 'the Authorized Signatory step is showing').toBeVisible();
  expectNoWrites(w);
});
