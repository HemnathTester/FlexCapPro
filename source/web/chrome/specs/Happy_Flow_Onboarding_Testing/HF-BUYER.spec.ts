import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../fixtures/base';
import type { Page } from '@playwright/test';
import { selected, login, record, shot, ROOT } from './_support/flow';

// HF-BUYER (owner steps 2026-11-27): each onboarded supplier adds the same buyer "Vergo Logistics".
// Supplier portal login (password + OTP 000000) > Buyers > Add Buyer > pop-up 1 (business details) > Save and Proceed
// > pop-up 2: name "vergo rm", email vergo.rm@yopmail.com.
// The owner's steps stop after the pop-up 2 fields; the final button there is NOT clicked unless HF_BUYER_FINAL names it
// (owner to confirm). HF_HOLD=<seconds> keeps the headed browser open at the end so the owner can look.

const BUYER = {
  businessName: 'Vergo Logistics',
  license: 'CML-TEST-2027',
  trn: 'TRNTEST2027',
  email: 'vergo@yopmail.com',
  address: 'Office 510, Mussafah, Abu Dhabiss',
  city: 'Dubai',
  country: 'UAE',
  mobile: '861091142',
  payDays: '10',
  rmName: 'vergo rm',
  rmEmail: 'vergo.rm@yopmail.com',
};
const FINAL = process.env.HF_BUYER_FINAL; // e.g. "Save" once the owner confirms
const HOLD = Number(process.env.HF_HOLD ?? 0);

const uniqueId = (s: any) => `VERGO-${s.id.replace('HF-', 'HF')}-${Date.now().toString(36).toUpperCase()}`;

async function controls(page: Page) {
  return page.$$eval('input,select,textarea,button,label', (els: any[]) => els.filter((e) => e.offsetParent).map((e) =>
    [e.tagName, e.type, e.getAttribute('formcontrolname'), e.getAttribute('placeholder'), (e.innerText || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 60), e.disabled ? 'disabled' : ''].join(' | ')).join('\n'));
}
const note = (s: any, name: string, text: string) => {
  const dir = path.join(ROOT, 'generated', s.folder, 'evidence', 'buyer');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), text);
};
const bshot = (page: Page, s: any, name: string) => shot(page, s, `buyer-${name}`);

for (const s of selected()) {
  test(`HF-BUYER ${s.id} ${s.legalName}`, async ({ page }) => {
    test.setTimeout(15 * 60 * 1000);
    const uid = uniqueId(s);

    let already = false;
    await test.step('Supplier login (OTP 000000) and open Buyers', async () => {
      // supplier login locks after ~5 logins in a few minutes ("Too many requests... N seconds"): wait it out
      for (let attempt = 0; ; attempt++) {
        try { await login(page, s); break; } catch (e: any) {
          const m = String(e?.message ?? e).match(/try again in (\d+) seconds/i);
          if (!m || attempt >= 4) throw e;
          console.log(`${s.id}: login locked, waiting ${Number(m[1]) + 5} s`);
          await page.waitForTimeout((Number(m[1]) + 5) * 1000);
        }
      }
      await page.getByText(/^\s*Buyers\s*$/).first().click();
      await expect(page).toHaveURL(/clients/, { timeout: 20000 });
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(3000);
      await bshot(page, s, '01-buyers');
      // never add Vergo twice: if it is already listed, skip this supplier
      const before = await page.locator('main, body').first().innerText();
      note(s, 'buyer-00-list-before.txt', before);
      if (/Vergo Logistics/i.test(before)) {
        already = true;
        fs.appendFileSync(path.join(ROOT, 'generated', 'buyer-check.txt'), `${s.id}\t${s.legalName}\tVergo Logistics already present: skipped\n`);
      }
    });
    if (already) return;

    await test.step('Add Buyer pop-up 1: business details, Save and Proceed', async () => {
      await page.getByRole('button', { name: /Add Buyer/i }).first().click();
      const f = (n: string) => page.locator(`[formcontrolname=${n}]:visible`);
      await expect(f('businessName')).toBeVisible({ timeout: 15000 });
      await f('businessName').fill(BUYER.businessName);
      await f('buyerCommercialLicenseNumber').fill(BUYER.license);
      await f('trnNumber').fill(BUYER.trn);
      await f('uniqueId').fill(uid);
      await f('eMail').fill(BUYER.email);
      await f('address').fill(BUYER.address);
      await f('city').fill(BUYER.city);
      await f('countryName').fill(BUYER.country);
      // default +971 (the option value is an internal number, so check the shown text)
      expect(await f('countryCode').evaluate((e: any) => e.options[e.selectedIndex]?.text?.trim())).toBe('+971');
      await f('mobileNumber').fill(BUYER.mobile);
      await f('agreedPayDays').fill(BUYER.payDays);
      note(s, 'buyer-01-values.txt', JSON.stringify({ ...BUYER, uniqueId: uid }, null, 2));
      await bshot(page, s, '02-popup1-filled');
      await page.getByRole('button', { name: 'Save and Proceed' }).click();
      await page.waitForTimeout(2500);
      note(s, 'buyer-02-after-save.txt', `${(await page.locator('.swal2-popup:visible, .toast:visible, [role=alert]:visible, .text-danger:visible, .invalid-feedback:visible').allInnerTexts()).join(' | ')}\n\n${await controls(page)}`);
      await bshot(page, s, '03-after-save-and-proceed');
      record(s, { buyerUniqueId: uid } as any);
    });

    await test.step('Pop-up 2: name and email', async () => {
      // second screen of the pop-up: find the name and email boxes (the business boxes are gone by now)
      const name = page.locator('input:visible:not([type=email])[formcontrolname*="name" i], input:visible:not([type=email])[placeholder*="name" i]').first();
      const mail = page.locator('input[type=email]:visible, [formcontrolname*=mail i]:visible, [placeholder*=mail i]:visible').first();
      await expect(name, `pop-up 2 name box not found; see buyer-02-after-save.txt`).toBeVisible({ timeout: 20000 });
      await name.fill(BUYER.rmName);
      await mail.fill(BUYER.rmEmail);
      await expect(name).toHaveValue(BUYER.rmName);
      await expect(mail).toHaveValue(BUYER.rmEmail);
      note(s, 'buyer-03-popup2-controls.txt', await controls(page));
      await bshot(page, s, '04-popup2-filled');
    });

    if (FINAL) {
      await test.step(`Pop-up 2: click "${FINAL}"`, async () => {
        // pop-up's own button (the page also has an "Add Buyer" button behind it): the last one
        await page.getByRole('dialog').getByRole('button', { name: new RegExp(`^\\s*${FINAL}`, 'i') }).click();
        await page.waitForTimeout(3000);
        const msg = (await page.locator('.swal2-popup:visible, .toast:visible, [role=alert]:visible, .text-danger:visible').allInnerTexts()).join(' | ');
        await bshot(page, s, '05-result');
        await page.locator('.swal2-popup:visible .swal2-confirm').click().catch(() => {});
        await page.waitForTimeout(2000);
        const after = await page.locator('main, body').first().innerText();
        note(s, 'buyer-04-result.txt', `Message: ${msg}\n\nBuyers page after:\n${after}`);
        await bshot(page, s, '06-buyers-after');
        expect(after, `Vergo Logistics not in the Buyers list after Add Buyer. Message: ${msg}`).toMatch(/Vergo Logistics/i);
        fs.appendFileSync(path.join(ROOT, 'generated', 'buyer-check.txt'), `${s.id}\t${s.legalName}\tVergo Logistics added (${uid})\t${msg.replace(/\s+/g, ' ')}\n`);
        record(s, { buyerAdded: new Date().toISOString() } as any);
      });
    }
    if (HOLD) await page.waitForTimeout(HOLD * 1000);
  });
}
