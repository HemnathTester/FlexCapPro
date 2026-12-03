import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../fixtures/base';
import type { Page } from '@playwright/test';
import { selected, login, record, shot, ROOT } from './_support/flow';

// HF-INVOICE (owner steps 2026-11-27): each supplier raises ONE single invoice to its buyer Vergo Logistics.
// Supplier portal login (OTP 000000) > Invoice > Raise Single Invoice > unique invoice no., buyer Vergo (pick from list),
// invoice date today, payment due date +30 days, currency AED, the only bank account, random port of origin / final
// destination, one item (description, rate, qty, VAT 5%) with total < 1000 > Add Invoice > success pop-up >
// the invoice shows in the Invoice list. HF_HOLD=<seconds> keeps a headed browser open at the end.

const HOLD = Number(process.env.HF_HOLD ?? 0);
const PORTS = ['Dubai (DXB)', 'Sharjah (SHJ)', 'Abu Dhabi (AUH)', 'Mumbai (BOM)', 'Singapore (SIN)', 'Frankfurt (FRA)', 'London (LHR)', 'Hong Kong (HKG)', 'Istanbul (IST)', 'Doha (DOH)', 'Nairobi (NBO)', 'Karachi (KHI)'];
const ITEMS = ['Air freight charges', 'Cargo handling charges', 'Charter flight service', 'Ground handling fee', 'Fuel surcharge', 'Airway bill charges', 'Cold chain cargo service', 'Express cargo service'];
const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const note = (s: any, name: string, text: string) => {
  const dir = path.join(ROOT, 'generated', s.folder, 'evidence', 'invoice');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), text);
};
const ishot = (page: Page, s: any, name: string) => shot(page, s, `invoice-${name}`);

/** custom dropdown (a button that opens a list): click it, then the option text */
async function choose(page: Page, buttonText: RegExp, option: RegExp) {
  await page.getByRole('button', { name: buttonText }).first().click();
  const opt = page.locator('li:visible, .dropdown-item:visible, [role=option]:visible, a:visible').filter({ hasText: option }).first();
  await opt.waitFor({ timeout: 10000 });
  await opt.click();
}

for (const s of selected()) {
  test(`HF-INVOICE ${s.id} ${s.legalName}`, async ({ page }) => {
    test.setTimeout(15 * 60 * 1000);
    const now = new Date();
    const inv = {
      number: `INV-${s.id.replace('-', '')}-${now.getTime().toString(36).toUpperCase()}`,
      invoiceDate: iso(now),
      dueDate: iso(new Date(now.getTime() + 30 * 864e5)),
      origin: pick(PORTS),
      destination: '',
      item: pick(ITEMS),
      rate: String(50 + Math.floor(Math.random() * 131)), // 50..180
      qty: String(1 + Math.floor(Math.random() * 5)), // 1..5  -> amount <= 900, total with 5% VAT <= 945
      vat: '5',
    };
    do inv.destination = pick(PORTS); while (inv.destination === inv.origin);
    const total = Number(inv.rate) * Number(inv.qty) * 1.05;
    expect(total).toBeLessThan(1000);
    note(s, 'invoice-01-values.txt', JSON.stringify({ ...inv, expectedTotal: total.toFixed(2) }, null, 2));

    await test.step('Supplier login (OTP 000000) and open Raise Single Invoice', async () => {
      for (let attempt = 0; ; attempt++) {
        try { await login(page, s); break; } catch (e: any) {
          const m = String(e?.message ?? e).match(/try again in (\d+) seconds/i);
          if (!m || attempt >= 4) throw e;
          console.log(`${s.id}: login locked, waiting ${Number(m[1]) + 5} s`);
          await page.waitForTimeout((Number(m[1]) + 5) * 1000);
        }
      }
      await page.getByText(/^\s*Invoice\s*$/).first().click();
      await page.waitForTimeout(2500);
      await page.getByText(/Raise Single Invoice/i).first().click();
      await expect(page.locator('#invoiceNumber')).toBeVisible({ timeout: 20000 });
    });

    await test.step('Fill the invoice', async () => {
      await page.locator('#invoiceNumber').fill(inv.number);
      // buyer: click the box, the list shows the supplier's buyers; pick Vergo Logistics
      await page.locator('#buyerName').click();
      await page.getByText('Vergo Logistics', { exact: true }).first().click();
      await expect(page.locator('#buyerUniqueId')).toHaveValue(/VERGO-/i, { timeout: 10000 });
      await expect(page.locator('#buyerEmailId')).toHaveValue('vergo@yopmail.com');
      await page.locator('#invoiceDate').fill(inv.invoiceDate);
      await page.locator('#paymentDueDate').fill(inv.dueDate);
      await choose(page, /Select Currency/i, /^\s*AED/);
      // only one bank account: open the list, there must be exactly one, pick it
      await expect(page.getByRole('button', { name: /Select Account/i })).toBeEnabled({ timeout: 10000 });
      await page.getByRole('button', { name: /Select Account/i }).click();
      const accts = page.locator('li:visible, .dropdown-item:visible, [role=option]:visible').filter({ hasText: /\d{3}|\*{2}|AE\d/ });
      await accts.first().waitFor({ timeout: 10000 });
      const names = [...new Set((await accts.allInnerTexts()).map((t) => t.trim()))];
      note(s, 'invoice-02-accounts.txt', names.join('\n'));
      // the same account can match twice (list item + inner element): count distinct accounts
      expect(names.length, `expected exactly one bank account in the list: ${names.join(' | ')}`).toBe(1);
      await accts.last().click();
      await expect(page.getByRole('button', { name: /Select Account/i })).toHaveCount(0, { timeout: 5000 });
      await page.locator('#portOfOrigin').fill(inv.origin);
      await page.locator('#finalDestination').fill(inv.destination);
      await page.locator('[formcontrolname=itemName]').first().fill(inv.item);
      await page.locator('[formcontrolname=ratePerUnit]').first().fill(inv.rate);
      await page.locator('[formcontrolname=quantity]').first().fill(inv.qty);
      await page.locator('[formcontrolname=supplierVat]').first().fill(inv.vat);
      await page.locator('[formcontrolname=supplierVat]').first().press('Tab');
      await page.waitForTimeout(800);
      const shownTotal = await page.locator('[formcontrolname=totalAmount]').first().inputValue();
      note(s, 'invoice-03-totals.txt', `amount ${await page.locator('[formcontrolname=currencyAmount]').first().inputValue()} | taxable ${await page.locator('[formcontrolname=taxableAmount]').first().inputValue()} | total ${shownTotal}`);
      expect(Number(shownTotal)).toBeGreaterThan(0);
      expect(Number(shownTotal)).toBeLessThan(1000);
      await ishot(page, s, '01-filled');
    });

    await test.step('Add Invoice and success pop-up', async () => {
      await page.getByRole('button', { name: /^\s*Add Invoice/i }).click();
      const pop = page.locator('.swal2-popup:visible, .toast:visible, [role=alert]:visible').first();
      await expect(pop).toBeVisible({ timeout: 30000 });
      await page.waitForTimeout(1000);
      const msg = (await pop.innerText()).trim().replace(/\s+/g, ' ');
      note(s, 'invoice-04-message.txt', msg);
      await ishot(page, s, '02-message');
      expect(msg, `Add Invoice answered: ${msg}`).toMatch(/success|added|created|raised/i);
      await page.locator('.swal2-popup:visible .swal2-confirm').click().catch(() => {});
      record(s, { invoiceNumber: inv.number, invoiceRaised: new Date().toISOString() } as any);
    });

    await test.step('Invoice list shows the new invoice', async () => {
      await page.getByText(/^\s*Invoice\s*$/).first().click();
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(3000);
      const row = page.locator('tr, .card, li').filter({ hasText: inv.number }).first();
      // the list can take >20 s to load (HF-15, 2026-11-27)
      const found = await row.waitFor({ timeout: 60000 }).then(() => true, () => false);
      const text = found ? (await row.innerText()).replace(/\s+/g, ' ') : 'NOT FOUND';
      note(s, 'invoice-05-list-row.txt', text);
      await ishot(page, s, '03-list');
      expect(found, `invoice ${inv.number} not in the Invoice list`).toBe(true);
      fs.appendFileSync(path.join(ROOT, 'generated', 'invoice-check.txt'), `${s.id}\t${s.legalName}\t${inv.number}\ttotal ${total.toFixed(2)} AED\t${text}\n`);
    });
    if (HOLD) await page.waitForTimeout(HOLD * 1000);
  });
}
