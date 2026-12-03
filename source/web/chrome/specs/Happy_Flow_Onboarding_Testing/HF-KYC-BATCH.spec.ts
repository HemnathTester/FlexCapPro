import { test, expect } from '../../fixtures/base';
import { selected, record } from './_support/flow';
import { ADMIN_URL, SUPER_ADMIN, adminLogin, adminLogout, openSupplier, stageStatus, adminShot, adminNote, doKyc } from './_support/admin';

// HF-KYC-BATCH: KYC verification for several suppliers in ONE super-admin login (UAT locks the admin login after about
// 5-6 logins in a few minutes). Same steps as HF-KYC-FINANCE (doKyc). HF_ONLY picks suppliers, e.g. 3-12.
// A supplier that fails is reported and the batch moves on to the next one; the test fails at the end if any failed.

test(`HF-KYC-BATCH ${process.env.HF_ONLY ?? '1'}`, async ({ page }) => {
  test.setTimeout(60 * 60 * 1000);
  const list = selected();
  await adminLogin(page, SUPER_ADMIN);
  const results: string[] = [];
  for (const s of list) {
    try {
      const before = await openSupplier(page, s);
      adminNote(s, 'kyc-00-row.txt', before);
      await adminShot(page, s, 'kyc-01-summary');
      const res = await doKyc(page, s);
      const row = await openSupplier(page, s);
      const kycNow = await stageStatus(page, 'KYC Verification');
      adminNote(s, 'kyc-05-result.txt', `List row: ${row}\nKYC Verification: ${kycNow}`);
      await adminShot(page, s, 'kyc-05-result');
      expect(`${row} ${kycNow}`).toMatch(/KYC APPROVED|FINANCE APPROVED|Approved|Verified/i);
      if (res === 'done') record(s, { kyc: new Date().toISOString() } as any);
      results.push(`${s.id} ${s.legalName}: ${res === 'done' ? 'KYC DONE' : 'already approved'} | ${row}`);
    } catch (e: any) {
      results.push(`${s.id} ${s.legalName}: FAILED ${String(e?.message ?? e).split('\n')[0]}`);
      await adminShot(page, s, 'kyc-error').catch(() => {});
      await page.keyboard.press('Escape').catch(() => {});
      await page.goto(`${ADMIN_URL}/landing`).catch(() => {});
    }
    console.log(results[results.length - 1]);
  }
  await adminLogout(page).catch(() => {});
  const failed = results.filter((r) => r.includes('FAILED'));
  expect(failed, results.join('\n')).toEqual([]);
});
