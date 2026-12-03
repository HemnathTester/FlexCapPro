import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ADDR2_03. LIVE: Address Line 2 is optional (no "*"), so there is no empty case.
test("BE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT A script in Address Line 2 runs nothing and is never rendered as markup (it is stripped or rejected) @known-defect", async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "address2", "<script>alert(1)</script>");
  await touch(page, "address2");
  await page.waitForTimeout(300);
  const shown = await valueOf(page, "address2");
  const message = await errorText(page, "address2");
  expect(!shown.includes('<script') || message !== '', `the script text must be stripped or rejected (field shows "${shown}", message "${message}")`).toBe(true);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expectNoWrites(w);
});
