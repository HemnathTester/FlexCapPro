import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ADDR1_03.
test("BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT A script in Address Line 1 runs nothing and is never rendered as markup (it is stripped or rejected) @known-defect", async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "address1", "<script>alert(1)</script>");
  await touch(page, "address1");
  await page.waitForTimeout(300);
  const shown = await valueOf(page, "address1");
  const message = await errorText(page, "address1");
  expect(!shown.includes('<script') || message !== '', `the script text must be stripped or rejected (field shows "${shown}", message "${message}")`).toBe(true);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expectNoWrites(w);
});
