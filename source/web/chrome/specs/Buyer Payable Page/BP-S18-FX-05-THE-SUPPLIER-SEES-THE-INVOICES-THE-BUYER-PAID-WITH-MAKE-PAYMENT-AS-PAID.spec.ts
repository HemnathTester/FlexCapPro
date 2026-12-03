import { test, expect } from '@playwright/test';
import { signInToDashboard } from '../Supplier Help and Support Page/_support/help';

// Manual: extra (supplier side of a payment). Read only: logs in as the Supplier (PRODUBAI AIRLINES) and reads the invoice list. Needs BP_MP_PREFIX (MPA/MPB/MPC/MPE paid, MPD rejected).
test("BP-S18-FX-05-THE-SUPPLIER-SEES-THE-INVOICES-THE-BUYER-PAID-WITH-MAKE-PAYMENT-AS-PAID On the Supplier Invoice page the invoices the Buyer paid show PAID with Settled Amount 10 and no balance, and the rejected one shows REJECTED", async ({ page }) => {
  const P = process.env.BP_MP_PREFIX ?? '';
  test.skip(!P, 'BP_MP_PREFIX is not set');
  test.setTimeout(5 * 60 * 1000);
  await signInToDashboard(page);
  const list = page.waitForResponse((r) => /\/auth\/invoice\/filter$/.test(r.url()) && r.request().method() === 'POST', { timeout: 60000 }).then((r) => r.json());
  await page.goto('/airlines/invoice', { waitUntil: 'domcontentloaded' });
  const inv = (await list).data.invoices as any[];
  const by = (t: string) => inv.find((i) => i.invoiceNumber === P + t);
  for (const t of ['MPA', 'MPB', 'MPC', 'MPE']) {
    const i = by(t);
    expect(i, P + t + ' is on the Supplier page').toBeTruthy();
    expect(i.invoiceStatus, t + ' status').toBe('PAID');
    expect(i.paidAmount, t + ' paid').toBe(10);
    expect(i.pendingAmount, t + ' balance').toBe(0);
  }
  expect(by('MPD')?.invoiceStatus, 'MPD status').toMatch(/REJECT/);
  await page.getByPlaceholder(/filter/i).first().fill(P + 'MPA');
  const row = page.locator('table tbody tr', { hasText: P + 'MPA' }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  expect((await row.innerText()).replace(/\s+/g, ' ')).toMatch(/PAID/);
});
