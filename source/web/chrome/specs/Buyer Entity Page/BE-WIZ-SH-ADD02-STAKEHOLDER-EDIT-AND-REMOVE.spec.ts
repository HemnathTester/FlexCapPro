import { test, expect, openWizardAt, expectNoWrites, fld, setValue, addStakeholder, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_ADD02.
test("BE-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE An added stakeholder can be edited and removed and the table follows", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A' });
  await expect(stakeholderRows(page)).toHaveCount(1);
  await stakeholderRows(page).first().locator('button[title=Edit]').click();
  await expect(fld(page, 'name'), 'the row is loaded into the form for editing').toHaveValue('Stakeholder A');
  await setValue(page, 'name', 'Stakeholder Edited');
  await page.getByRole('button', { name: /UPDATE STAKEHOLDER|ADD STAKEHOLDER/ }).click();
  await page.waitForTimeout(600);
  await expect(stakeholderRows(page)).toHaveCount(1);
  await expect(stakeholderRows(page).first()).toContainText('Stakeholder Edited');
  await stakeholderRows(page).first().locator('button[title=Delete]').click();
  const confirm = page.locator('.swal2-confirm, .swal2-popup button:has-text("Yes"), .swal2-popup button:has-text("OK")').first();
  if (await confirm.isVisible().catch(() => false)) await confirm.click();
  await page.waitForTimeout(600);
  await expect(stakeholderRows(page), 'the row is removed').toHaveCount(0);
  expectNoWrites(w);
});
