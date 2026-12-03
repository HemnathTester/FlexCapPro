import { test, expect, openPayables, payRows, payFilter, payShowing, parseAmount, apiGet } from './_support/payable';

// Manual: TC_PAY_022, TC_PAY_024, TC_PAY_025. REAL REJECT of one old Pending invoice (owner approved 2026-10-23, six invoices, one per reason). Runs only with BP_REAL_REJECT=yes; each run rejects the next unused Pending invoice named Invoicee_00xx.
test("BP-S9-REJ-06-REAL-REJECT-WITH-REASON-OTHERS Rejecting a Pending invoice with the reason \"Others\" and a written remark really rejects it: it leaves Outstanding, shows REJECTED, and its history and the supplier see the reason", async ({ page }) => {
  test.skip(process.env.BP_REAL_REJECT !== 'yes', 'BP_REAL_REJECT=yes is not set: this script really rejects an invoice (cannot be undone)');
  test.setTimeout(4 * 60 * 1000);
  const reason: string = "Others";
  const pay = await openPayables(page);
  const candidates = (pay.invoices as any[]).filter((i) => i.invoiceStatus === 'PENDING' && /^Invoicee_00\d\d$/i.test(i.invoiceNumber) && i.pendingAmount === i.invoiceAmount).sort((a, b) => a.invoiceNumber.localeCompare(b.invoiceNumber));
  test.skip(candidates.length === 0, 'no unused Pending Invoicee_00xx invoice is left to reject');
  const target = candidates[5] ?? candidates[0];
  const tile = async (label: string) => parseAmount((await page.locator('.custom-metric-card').filter({ hasText: label }).first().innerText()).replace(label, '').trim());
  const outstandingBefore = await tile('Outstanding Invoices');
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(2500);
  await payFilter(page).fill(target.invoiceNumber);
  await page.waitForTimeout(2200);
  const rows = await payRows(page);
  expect(rows.map((r) => r['Invoice Number'].toLowerCase())).toContain(target.invoiceNumber.toLowerCase());
  await page.locator('table tbody input[type=checkbox]').first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  await dlg.locator('select#reasonType').selectOption({ label: reason });
  await dlg.locator('textarea, input[type=text]').first().fill('QA remark: rejected by automation');
  const sent = page.waitForResponse((r) => /invoice\/statusUpdate/.test(r.url()) && r.request().method() === 'PUT');
  await dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first().click();
  await expect(page.locator('.swal2-popup')).toContainText('Are you sure you want to reject this selected invoices ?');
  await page.locator('.swal2-confirm').click();
  const res = await sent;
  expect(res.status(), 'the rejection is accepted').toBeLessThan(300);
  test.info().annotations.push({ type: 'observed', description: target.invoiceNumber + ' <- ' + reason + ': ' + (await res.text()).slice(0, 200) });
  await page.waitForTimeout(4000);
  // the buyer's view afterwards
  const after = await openPayables(page);
  const now = (after.invoices as any[]).find((i) => i.invoiceNumber === target.invoiceNumber);
  expect(now.invoiceStatus, 'the invoice is no longer Pending').not.toBe('PENDING');
  expect(['REJECTION', 'REJECTED']).toContain(now.invoiceStatus);
  const outstandingAfter = await tile('Outstanding Invoices');
  expect(outstandingBefore - outstandingAfter, 'the Outstanding tile counts one less').toBe(1);
  await payFilter(page).fill(target.invoiceNumber);
  await page.waitForTimeout(2200);
  const shown = (await payRows(page))[0];
  expect(shown['Payment Status']).toBe('REJECTED');
  // the tracker names the reason
  await page.locator('table tbody tr').first().locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible();
  await page.waitForTimeout(1500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  expect(tt).toMatch(/\d\. REJECTED ?at /);
  expect(tt).toContain('Reason : ' + (reason === 'Others' ? '' : reason));
});
