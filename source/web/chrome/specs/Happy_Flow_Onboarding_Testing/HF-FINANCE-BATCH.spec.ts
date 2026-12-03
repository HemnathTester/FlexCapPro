import { test, expect } from '../../fixtures/base';
import { selected, record } from './_support/flow';
import { ADMIN_URL, FINANCE_ADMIN, adminLogin, adminLogout, openSupplier, stageStatus, adminShot, adminNote, doFinance } from './_support/admin';

// HF-FINANCE-BATCH: Finance verification for several KYC-approved suppliers in ONE finance-admin login
// (bofinanceadmin@yopmail.com). Same steps as HF-KYC-FINANCE (doFinance). HF_ONLY picks suppliers, e.g. 1,3-10.
// A supplier that fails is reported and the batch moves on; the test fails at the end if any failed.

test(`HF-FINANCE-BATCH ${process.env.HF_ONLY ?? '1'}`, async ({ page }) => {
  test.setTimeout(60 * 60 * 1000);
  await adminLogin(page, FINANCE_ADMIN);
  const results: string[] = [];
  for (const s of selected()) {
    try {
      const before = await openSupplier(page, s);
      adminNote(s, 'fin-00-row.txt', before);
      await adminShot(page, s, 'fin-01-summary');
      const res = await doFinance(page, s);
      const row = await openSupplier(page, s);
      const fin = await stageStatus(page, 'Finance Verification');
      adminNote(s, 'fin-05-result.txt', `List row: ${row}\nFinance Verification: ${fin}`);
      await adminShot(page, s, 'fin-05-result');
      expect(`${row} ${fin}`).toMatch(/FINANCE APPROVED|Verified/i);
      if (res === 'done') record(s, { finance: new Date().toISOString() } as any);
      results.push(`${s.id} ${s.legalName}: ${res === 'done' ? 'FINANCE DONE' : 'already verified'} | ${row}`);
    } catch (e: any) {
      results.push(`${s.id} ${s.legalName}: FAILED ${String(e?.message ?? e).split('\n')[0]}`);
      await adminShot(page, s, 'fin-error').catch(() => {});
      await page.keyboard.press('Escape').catch(() => {});
      await page.goto(`${ADMIN_URL}/landing`).catch(() => {});
    }
    console.log(results[results.length - 1]);
  }
  await adminLogout(page).catch(() => {});
  const failed = results.filter((r) => r.includes('FAILED'));
  expect(failed, results.join('\n')).toEqual([]);
});
