import { test, expect, removeReport, uniqueName, masterTab, saveDialog } from './_support/report';

// Manual: extra (live-UI review). LIVE: with the table still loading the report is saved with an empty column list, so its preview is 1,201 blank rows with no headings.
test("BR-SAVE-05-SAVING-WHILE-THE-TABLE-IS-STILL-LOADING-IS-HANDLED Pressing Save Report before the Invoice Master table has loaded does not save an empty report @known-defect", async ({ page }) => {
  const name = uniqueName('L');
  await page.route(/invoice\/filter/, async (route) => { await new Promise((r) => setTimeout(r, 7000)); await route.continue(); });
  try {
    await page.goto('/freightForwarders/report');
    await expect(masterTab(page)).toBeVisible({ timeout: 30000 });
    await page.getByRole('button', { name: 'Save Report' }).first().click();
    const dlg = saveDialog(page);
    await dlg.getByPlaceholder('Enter Report Name').fill(name);
    const wait = page.waitForResponse((r) => /report\/save$/.test(r.url()), { timeout: 5000 }).catch(() => null);
    await dlg.getByRole('button', { name: 'Save Report' }).click();
    const res = await wait;
    const keys = res ? (JSON.parse(res.request().postData() ?? '{}').keys ?? []) : null;
    expect(keys === null || keys.length > 0, 'a report with no columns is not saved while the table is loading').toBe(true);
  } finally {
    await page.unroute(/invoice\/filter/);
    await removeReport(page, name).catch(() => undefined);
  }
});
