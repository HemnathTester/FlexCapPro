import { test, expect, openPayables, payTile, payShowing, PAYABLES } from './_support/payable';

// Manual: TC_PAY_010. The Buyer account now has a second entity (Milton Buyers - Sydney, no invoices). Read only: it switches the entity through Change Entity and always switches back to Dubai; nothing is paid or changed.
test("BP-S6-010-SUMMARY-TILES-REFRESH-TO-REFLECT-A-DIFFERENT-BUYER-ENTITY summary tiles refresh to reflect a different Buyer entity after switching via 'Change Entity'", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const choose = async (match: RegExp) => {
    await page.getByText('Change Entity').first().click();
    const items = page.locator('mat-dialog-container .entity-item');
    await expect(items.nth(1)).toBeVisible({ timeout: 15000 });
    const labels = (await items.allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
    const i = labels.findIndex((t) => match.test(t));
    test.skip(i < 0, 'entity ' + match + ' is not in the list: ' + labels.join(' | '));
    await items.nth(i).click();
    const yes = page.getByRole('button', { name: 'Yes' });
    if (await yes.count()) await yes.click();
    await page.waitForURL(/dashboard/, { timeout: 30000 });
  };
  const dubai = await openPayables(page);
  const dubaiTiles = { settled: await payTile(page, 'Invoices Settled'), outstanding: await payTile(page, 'Outstanding Invoices'), total: (await payShowing(page)).total };
  expect(dubaiTiles.total).toBe(dubai.invoices.length);
  try {
    await choose(/Sydney/i);
    const call = page.waitForResponse((r) => /\/auth\/invoice\/filter$/.test(r.url()) && r.request().method() === 'POST', { timeout: 45000 }).then((r) => r.json());
    await page.goto(PAYABLES);
    const sydney = await call;
    test.info().annotations.push({ type: 'observed', description: 'Sydney service answer: ' + JSON.stringify(sydney).slice(0, 300) });
    const inv = (sydney.data?.invoices ?? []) as any[];
    const sum = sydney.data?.invoiceSummary ?? {};
    await expect(page.getByText(/Showing \d+ to \d+ of \d+/).first()).toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(800);
    test.info().annotations.push({ type: 'observed', description: 'Dubai ' + dubai.invoices.length + ' invoices; Sydney ' + inv.length + ' invoices; Sydney summary ' + JSON.stringify(sum) });
    expect(await page.locator('.profile-box, aside').first().innerText()).toContain('Sydney');
    expect((await payShowing(page)).total, 'the list is the Sydney list').toBe(inv.length);
    expect(await payTile(page, 'Invoices Settled'), 'Invoices Settled tile = Sydney service').toBe(sum.settledInvoices ?? 0);
    expect(await payTile(page, 'Outstanding Invoices'), 'Outstanding tile = Sydney service').toBe(sum.pendingInvoices ?? 0);
    expect(await payTile(page, 'Invoices Settled'), 'the tile no longer shows the Dubai figure').not.toBe(dubaiTiles.settled);
    if (inv.length === 0) await expect(page.getByText('No Invoices Found')).toBeVisible();
  } finally {
    await choose(/DUBAI/i);
    await openPayables(page);
    await expect(page.locator('aside')).toContainText(/Dubai/i);
  }
});
