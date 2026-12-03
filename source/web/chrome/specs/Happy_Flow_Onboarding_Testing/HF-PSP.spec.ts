import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../fixtures/base';
import type { Page } from '@playwright/test';
import { selected, record, ROOT } from './_support/flow';
import { ADMIN_URL, SUPER_ADMIN, adminLogin, adminLogout, openSupplier, adminShot, adminNote } from './_support/admin';

// HF-PSP (owner steps 2026-11-27), super admin, per supplier:
//  1. Onboarding Management > search > eye > Send to Acquirer > success pop-up.
//  2. Refresh, search the same supplier, eye, scroll down > Update PSP Details > pop-up:
//     merchant key 13212233, merchant.id 2258188d-..., api.password e8374eaa-... > Update PSP Details.
//  3. Search the supplier again: no longer in the onboarding list = onboarding verification completed.
// One supplier first (owner watches in Chrome: HEADED=1 SLOWMO=300), then the rest. HF_ONLY picks suppliers.

const PSP = {
  key: '13212233',
  id: '2258188d-9b2e-4bbf-817a-bd74a85e0c9c',
  pwd: 'e8374eaa-a151-47a6-b967-99dc482ecaaf',
};

async function popupSuccess(page: Page, s: any, name: string) {
  const pop = page.locator('.swal2-popup:visible, .toast:visible, [role=alert]:visible').first();
  await expect(pop).toBeVisible({ timeout: 60000 });
  const txt = (await pop.innerText()).trim();
  adminNote(s, `${name}.txt`, txt);
  await adminShot(page, s, name);
  return { pop, txt };
}

async function controls(page: Page, scope: string) {
  return page.$$eval(`${scope} input, ${scope} select, ${scope} textarea, ${scope} button, ${scope} label`, (els: any[]) => els.filter((e) => e.offsetParent).map((e) =>
    [e.tagName, e.type, e.id, e.name, e.getAttribute('formcontrolname'), e.getAttribute('placeholder'), (e.innerText || e.value || '').trim().slice(0, 50)].join(' | ')).join('\n'));
}

/** Find the pop-up field for one PSP value: by label, then placeholder / formcontrolname / name. */
async function field(modal: ReturnType<Page['locator']>, re: RegExp) {
  const byLabel = modal.getByLabel(re);
  if ((await byLabel.count()) === 1) return byLabel;
  const all = modal.locator('input:visible, textarea:visible');
  const n = await all.count();
  const hits: number[] = [];
  for (let i = 0; i < n; i++) {
    const el = all.nth(i);
    const attrs = [await el.getAttribute('placeholder'), await el.getAttribute('formcontrolname'), await el.getAttribute('name'), await el.getAttribute('id')].join(' ');
    if (re.test(attrs)) hits.push(i);
  }
  if (hits.length === 1) return all.nth(hits[0]);
  // fall back to the visible text right before the box (label in a sibling div)
  const byText = modal.locator('div, .form-group, .mb-3').filter({ hasText: re }).filter({ has: modal.page().locator('input') }).last().locator('input').first();
  if ((await byText.count()) === 1) return byText;
  throw new Error(`PSP pop-up: could not find one box for ${re} (found ${hits.length}). See psp-modal-controls.txt`);
}

async function pspOne(page: Page, s: any) {
    await test.step('Open supplier and Send to Acquirer', async () => {
      const row = await openSupplier(page, s);
      adminNote(s, 'psp-00-row.txt', row);
      // already sent (PSP Status no longer NOT STARTED, e.g. HF-02 on the first run): never send twice
      if (!/FINANCE APPROVED NOT STARTED/i.test(row)) { adminNote(s, 'psp-01-skip-send.txt', `Send skipped, row: ${row}`); return; }
      const send = page.getByRole('button', { name: /Send to Acquirer/i });
      await send.scrollIntoViewIfNeeded();
      await adminShot(page, s, 'psp-01-before-send');
      await expect(send).toBeEnabled({ timeout: 15000 });
      await send.click();
      // UAT success pop-up reads "Congratulations!" with an OK button
      const first = await popupSuccess(page, s, 'psp-02-after-send');
      await page.waitForTimeout(1500);
      const full = (await first.pop.innerText().catch(() => first.txt)).trim();
      adminNote(s, 'psp-02-after-send.txt', full);
      await adminShot(page, s, 'psp-02-after-send');
      expect(full).toMatch(/Congratulations|success/i);
      await page.locator('.swal2-popup:visible .swal2-confirm').click().catch(() => {});
      record(s, { sentToAcquirer: new Date().toISOString() } as any);
    });

    await test.step('Refresh, open supplier again, Update PSP Details', async () => {
      await page.reload();
      await page.waitForLoadState('networkidle').catch(() => {});
      const row = await openSupplier(page, s);
      adminNote(s, 'psp-04-row-after-send.txt', row);
      for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 3000); await page.waitForTimeout(300); }
      const upd = page.getByRole('button', { name: /Update PSP Details/i }).first();
      await upd.waitFor({ timeout: 30000 });
      await upd.scrollIntoViewIfNeeded();
      await adminShot(page, s, 'psp-05-before-update');
      await upd.click();
      const modal = page.locator('.modal.show, [role=dialog]:visible, .swal2-popup:visible').last();
      await expect(modal).toBeVisible({ timeout: 15000 });
      await page.waitForTimeout(800);
      await adminShot(page, s, 'psp-06-modal');
      // the pop-up lists the bank account collapsed (masked name + ****NNNN + chevron): open it to show the PSP boxes
      if (!(await modal.locator('input:visible').count())) {
        await modal.getByText(/^\s*[A-Z]\*\*\*/).first().click();
        await modal.locator('input:visible').first().waitFor({ timeout: 10000 }).catch(() => {});
        await page.waitForTimeout(800);
      }
      adminNote(s, 'psp-modal-controls.txt', await controls(page, '.modal.show, [role=dialog]'));
      await adminShot(page, s, 'psp-06b-modal-open');
      // PSP Verification Status defaults to APPROVED (HF-02, 2026-11-27); only check it, never change it
      const status = modal.locator('select[formcontrolname=pspVerificationStatus]');
      if (await status.count()) expect(await status.evaluate((e: any) => e.options[e.selectedIndex]?.text?.trim())).toBe('APPROVED');
      const fKey = await field(modal, /merchant[\s._-]*key/i);
      const fId = await field(modal, /merchant[\s._-]*id/i);
      const fPwd = await field(modal, /api[\s._-]*password|password/i);
      await fKey.fill(PSP.key);
      await fId.fill(PSP.id);
      await fPwd.fill(PSP.pwd);
      await expect(fKey).toHaveValue(PSP.key);
      await expect(fId).toHaveValue(PSP.id);
      await expect(fPwd).toHaveValue(PSP.pwd);
      await adminShot(page, s, 'psp-07-modal-filled');
      await modal.getByRole('button', { name: /Update PSP Details|Update|Submit|Save/i }).last().click();
      const done = await popupSuccess(page, s, 'psp-08-update-result');
      expect(done.txt).toMatch(/success|updated/i);
      await page.locator('.swal2-popup:visible .swal2-confirm').click().catch(() => {});
      record(s, { pspUpdated: new Date().toISOString() } as any);
    });

    await test.step('Onboarding list: supplier should no longer be listed', async () => {
      await page.goto(`${ADMIN_URL}/landing`);
      await page.getByText('Onboarding Management', { exact: true }).first().click();
      await page.getByPlaceholder('Enter Business Name').fill(s.legalName);
      await page.getByRole('button', { name: 'Search' }).click();
      await page.waitForTimeout(4000);
      const row = page.locator('tbody tr').filter({ hasText: s.legalName });
      const left = (await row.count()) === 0;
      await adminShot(page, s, 'psp-09-list-after');
      const msg = left ? 'NOT in onboarding list: onboarding verification COMPLETED' : `STILL in list: ${(await row.first().innerText()).replace(/\s+/g, ' ')}`;
      adminNote(s, 'psp-09-list-after.txt', msg);
      fs.appendFileSync(path.join(ROOT, 'generated', 'psp-check.txt'), `${s.id}\t${s.legalName}\t${msg}\n`);
      expect(left, msg).toBe(true);
      record(s, { onboardingCompleted: new Date().toISOString() } as any);
    });
}

if (process.env.HF_BATCH === '1') {
  // one super-admin login for the whole HF_ONLY group (login rate limit); a failed supplier is reported and the batch moves on
  test(`HF-PSP-BATCH ${process.env.HF_ONLY ?? 'all'}`, async ({ page }) => {
    test.setTimeout(90 * 60 * 1000);
    await adminLogin(page, SUPER_ADMIN);
    const results: string[] = [];
    for (const s of selected()) {
      try { await pspOne(page, s); results.push(`${s.id} ${s.legalName}: PSP DONE, onboarding completed`); }
      catch (e: any) {
        results.push(`${s.id} ${s.legalName}: FAILED ${String(e?.message ?? e).split('\n')[0]}`);
        await adminShot(page, s, 'psp-error').catch(() => {});
        await page.keyboard.press('Escape').catch(() => {});
        await page.goto(`${ADMIN_URL}/landing`).catch(() => {});
      }
      console.log(results[results.length - 1]);
    }
    await adminLogout(page).catch(() => {});
    expect(results.filter((r) => r.includes('FAILED')), results.join('\n')).toEqual([]);
  });
} else {
  for (const s of selected()) {
    test(`HF-PSP ${s.id} ${s.legalName}`, async ({ page }) => {
      test.setTimeout(20 * 60 * 1000);
      await adminLogin(page, SUPER_ADMIN);
      await pspOne(page, s);
      await adminLogout(page).catch(() => {});
    });
  }
}
