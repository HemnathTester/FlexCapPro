// Raise small test invoices as the supplier PRODUBAI AIRLINES for the buyer MILTON BUYERS.
// REAL ACTION on UAT: invoices cannot be deleted. Use only with the owner's approval (given on 2026-10-23 for the Buyer Payable Page payment and bulk payment checks).
//
// Usage (from source/web/chrome):
//   node cli/raise-test-invoice.mjs                        -> one 10 AED invoice dated today, due in 30 days (within its threshold for 10 days)
//   node cli/raise-test-invoice.mjs '[{"tag":"A"},{"tag":"B","amount":10,"daysAgo":40}]'
//        each item: tag (letters, added to the number), amount (default 10), daysAgo (invoice date = today - daysAgo, default 0; > 10 means already past its threshold)
// It prints one line per invoice:  <tag> <invoice number> <invoice date> <threshold date>
// Threshold date = invoice date + 10 agreed pay days.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const here = path.dirname(fileURLToPath(import.meta.url));
const envFile = path.resolve(here, '..', '..', '..', '..', '.env');
const env = Object.fromEntries(
  fs.readFileSync(envFile, 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]),
);
for (const k of ['BASE_URL', 'SUPPLIER_EMAIL', 'SUPPLIER_PASSWORD', 'DEFAULT_OTP']) if (!env[k]) throw new Error(`${k} is not set in .env`);

const specs = process.argv[2] ? JSON.parse(process.argv[2]) : [{ tag: 'A' }];
const iso = (d) => d.toISOString().slice(0, 10);
const plus = (isoDate, n) => new Date(Date.parse(isoDate + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const stamp = Date.now().toString(36).toUpperCase();

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ baseURL: env.BASE_URL, viewport: { width: 1500, height: 950 } });
  const page = await ctx.newPage();
  await page.goto('/signin', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.locator('#emailInput').fill(env.SUPPLIER_EMAIL);
  await page.locator('#passwordInput').fill(env.SUPPLIER_PASSWORD);
  await page.locator('button[type=submit]', { hasText: 'Login' }).click();
  const boxes = page.locator('input[type=tel]');
  await boxes.first().waitFor({ state: 'visible', timeout: 20000 });
  for (let i = 0; i < 6; i++) await boxes.nth(i).fill(env.DEFAULT_OTP[i]);
  await page.getByRole('button', { name: /Verify/ }).click();
  await page.getByText('Entity Selection').waitFor({ state: 'visible', timeout: 40000 });
  await page.getByText('PRODUBAI AIRLINES - Dubai').first().click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.waitForURL(/dashboard/, { timeout: 40000 });

  for (const spec of specs) {
    const number = `QAB${stamp}${spec.tag ?? ''}`;
    const amount = String(spec.amount ?? 10);
    const date = iso(new Date(Date.now() - (spec.daysAgo ?? 0) * 86400000));
    await page.goto('/airlines/addInvoice');
    await page.waitForTimeout(6000);
    const fc = (n) => page.locator(`[formcontrolname="${n}"]`).first();
    await fc('invoiceNumber').fill(number);
    await fc('buyerName').click();
    await fc('buyerName').pressSequentially('MILTON', { delay: 60 });
    await page.waitForTimeout(2500);
    await page.locator('[role=option], .dropdown-menu.show li, .dropdown-menu.show button, ngb-typeahead-window button, .list-group-item, .autocomplete-items div').filter({ hasText: /MILTON/i }).first().click({ timeout: 6000 });
    await page.waitForTimeout(2000);
    await fc('invoiceDate').fill(date);
    await fc('paymentDueDate').fill(plus(date, 30));
    await page.getByText('Select Currency').first().click();
    await page.waitForTimeout(800);
    await page.getByText('AED - United Arab Emirates Dirham').first().click({ timeout: 5000 });
    await page.waitForTimeout(1500);
    await page.locator('button', { hasText: /Select Account/ }).first().click();
    await page.waitForTimeout(800);
    await page.locator('.dropdown-menu.show a.dropdown-item').first().click();
    await fc('portOfOrigin').fill('DXB');
    await fc('finalDestination').fill('LHR');
    await fc('itemName').fill('QA automation item');
    await fc('ratePerUnit').fill(amount);
    await fc('quantity').fill('1');
    await fc('supplierVat').fill('0');
    await page.waitForTimeout(1200);
    const saved = page.waitForResponse((r) => /save-single-invoices/.test(r.url()), { timeout: 30000 });
    await page.locator('button', { hasText: /Add Invoice/ }).last().click({ timeout: 8000 });
    const res = await saved;
    if (res.status() >= 300) throw new Error(`the invoice ${number} was not saved: ${res.status()} ${(await res.text()).slice(0, 300)}`);
    await page.waitForTimeout(2500);
    console.log([spec.tag ?? '-', number, date, plus(date, 10)].join(' '));
  }
} finally {
  await browser.close();
}
