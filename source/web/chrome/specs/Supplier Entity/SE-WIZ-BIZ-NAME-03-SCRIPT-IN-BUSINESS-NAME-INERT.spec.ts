import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_NAME_03. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.
test("SE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT A script in Business Name runs nothing and is never rendered as markup (it is stripped or rejected) @known-defect", async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "businessLegalName", "<script>alert(1)</script>");
  await touch(page, "businessLegalName");
  await page.waitForTimeout(300);
  const shown = await valueOf(page, "businessLegalName");
  const message = await errorText(page, "businessLegalName");
  expect(!shown.includes('<script') || message !== '', `the script text must be stripped or rejected (field shows "${shown}", message "${message}")`).toBe(true);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expectNoWrites(w);
});
