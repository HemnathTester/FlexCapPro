import { test, expect, openWizardAt, expectNoWrites, addStakeholder, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_ADD01.
test("SE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED Two stakeholders (60% and 40%) are added and both are listed with all their details", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A', sharePercentage: '60' });
  await addStakeholder(w, { name: 'Stakeholder B', sharePercentage: '40', idNumber: 'B7654321' });
  await expect(stakeholderRows(page)).toHaveCount(2);
  const table = (await page.locator('table.stakeholder-custom-table tbody').innerText()).replace(/\s+/g, ' ');
  for (const t of ['Stakeholder A', 'Stakeholder B', '60%', '40%', 'Passport', 'A1234567', 'B7654321', 'Russian', 'United Arab Emirates', '1985-03-15']) expect(table, `table shows "${t}"`).toContain(t);
  expectNoWrites(w);
});
