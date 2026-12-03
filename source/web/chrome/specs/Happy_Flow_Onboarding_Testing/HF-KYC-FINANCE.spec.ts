import { test, expect } from '../../fixtures/base';
import { selected, record } from './_support/flow';
import {
  SUPER_ADMIN, FINANCE_ADMIN, MDR,
  adminLogin, adminLogout, openSupplier, stageStatus, adminShot, adminNote, watchWrites, doKyc,
} from './_support/admin';

// HF-KYC-FINANCE: back-office approval of an onboarded supplier (owner instructions 2026-11-26).
//   KYC (super admin): expiry dates 20-12-2028, all statuses APPROVED, threshold 10, RM "kishorew", checklist, Proceed.
//   Finance (bofinanceadmin): Commission Details MDR 1.5, checklist "commission details", Confirm.
// HF_ONLY picks suppliers (e.g. 2 or 3-30). HF_PHASE = kyc | finance | both (default both).
// HF_DRY=1 fills the KYC page but never clicks Assign Manager / Proceed, and lists any write request the page sent.

const PHASE = process.env.HF_PHASE ?? 'both';
const DRY = process.env.HF_DRY === '1';

for (const s of selected()) {
  test(`HF-KYC-FINANCE ${s.id} ${s.legalName}`, async ({ page }) => {
    test.setTimeout(20 * 60 * 1000);
    const writes = watchWrites(page);

    if (PHASE !== 'finance') {
      await test.step('Super admin login and open supplier', async () => {
        await adminLogin(page, SUPER_ADMIN);
        const row = await openSupplier(page, s);
        adminNote(s, 'kyc-00-row.txt', row);
        await adminShot(page, s, 'kyc-01-summary');
      });

      const res = await doKyc(page, s, { dry: DRY, writes, step: (t, fn) => test.step(t, fn) });
      if (DRY) return;
      if (res === 'done') {
        await test.step('KYC completed check', async () => {
          const row = await openSupplier(page, s);
          const kycNow = await stageStatus(page, 'KYC Verification');
          adminNote(s, 'kyc-05-result.txt', `List row: ${row}
KYC Verification: ${kycNow}`);
          await adminShot(page, s, 'kyc-05-result');
          expect(`${row} ${kycNow}`).toMatch(/KYC APPROVED|Approved|Completed/i);
          record(s, { kyc: new Date().toISOString() } as any);
        });
      }
      await test.step('Logout super admin', async () => adminLogout(page));
    }
    if (PHASE === 'kyc' || (DRY && PHASE !== 'finance')) return;

    await test.step('Finance admin login and open supplier', async () => {
      await adminLogin(page, FINANCE_ADMIN);
      const row = await openSupplier(page, s);
      adminNote(s, 'fin-00-row.txt', row);
      await adminShot(page, s, 'fin-01-summary');
    });
    if (DRY) { // finance dry run: only record the page (controls + screen tree), change nothing
      const ctl = await page.$$eval('input,select,textarea,button', (els: any[]) => els.filter((e) => e.offsetParent).map((e) =>
        [e.tagName, e.type, e.id, e.getAttribute('formcontrolname'), e.getAttribute('placeholder'), (e.innerText || e.value || '').trim().slice(0, 40), e.disabled ? 'disabled' : ''].join(' | ')).join('\n'));
      adminNote(s, 'fin-dry-controls.txt', ctl);
      adminNote(s, 'fin-dry-aria.txt', await page.locator('body').ariaSnapshot());
      adminNote(s, 'fin-dry-writes.txt', writes.join('\n'));
      return;
    }
    await test.step('Commission details MDR and checklist', async () => {
      // Commission Details: MDR (%) is the only editable number box (the other fees are read-only)
      const mdr = page.locator('input[type=number]:visible:not([disabled])');
      await expect(mdr).toHaveCount(1);
      await mdr.scrollIntoViewIfNeeded();
      await mdr.fill(MDR);
      await mdr.press('Tab');
      // Check List: "Checked Comission Details" (sic). The real checkbox is hidden behind a styled box: click the label.
      const box = page.getByRole('checkbox', { name: /Comm?ission Details$/i });
      await page.getByText(/^Checked Comm?ission Details$/i).last().click();
      const sure = page.locator('.swal2-popup:visible').first();
      await sure.waitFor({ timeout: 5000 }).catch(() => {});
      if (!(await sure.isVisible())) {
        await expect(box).toBeChecked();
        await adminShot(page, s, 'fin-02-filled');
        const proceed = page.getByRole('button', { name: 'Proceed' });
        await expect(proceed).toBeEnabled({ timeout: 10000 });
        await proceed.click();
        await expect(sure).toBeVisible({ timeout: 15000 });
      } else await adminShot(page, s, 'fin-02-filled');
      adminNote(s, 'fin-03-popup.txt', await sure.innerText());
      await adminShot(page, s, 'fin-03-are-you-sure');
      await sure.getByRole('button', { name: /Confirm|Yes/i }).click();
      const pop = page.locator('.swal2-popup:visible, .toast:visible, [role=alert]:visible').filter({ hasText: /success/i }).first();
      await expect(pop).toBeVisible({ timeout: 60000 });
      adminNote(s, 'fin-04-message.txt', await pop.innerText());
      await adminShot(page, s, 'fin-04-success');
      const btn = page.locator('.swal2-popup:visible .swal2-confirm');
      if (await btn.count()) await btn.click();
    });
    await test.step('Finance completed check', async () => {
      const row = await openSupplier(page, s);
      const fin = await stageStatus(page, 'Finance Verification');
      adminNote(s, 'fin-05-result.txt', `List row: ${row}\nFinance Verification: ${fin}`);
      await adminShot(page, s, 'fin-05-result');
      expect(`${row} ${fin}`).toMatch(/Finance (Approved|Verified)|Approved|Completed/i);
      record(s, { finance: new Date().toISOString() } as any);
    });
  });
}
