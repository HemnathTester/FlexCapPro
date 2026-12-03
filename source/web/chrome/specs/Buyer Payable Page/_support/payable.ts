import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Buyer Payable Page module only: the Payables page (/freightForwarders/payables: summary tiles, invoice grid, reject / download actions), the Tax Invoice preview,
// the Pay with Card page and the bulk payment upload (/freightForwarders/uploadFile). Built from the Buyer Dashboard helper (same login, same grid).
// Locators come from implementation/plans/locator-maps/Buyer-Payable-Page-Elements.md (captured from the live UAT screens on 2026-10-22).
// UAT facts: login is rate-limited, one active session per user, token ~15 minutes: one login per run, cached 8 minutes, lock file for parallel workers.
// NOTHING HERE CHANGES DATA (owner decision 2026-10-22): no invoice is rejected, paid or uploaded for real; confirm / submit steps are answered locally or not executed.

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.BUYER_EMAIL ?? '';
const PASSWORD = process.env.BUYER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;

export const DASH = '/freightForwarders/dashboard';
export const PAYABLES = '/freightForwarders/payables';
export const UPLOAD = '/freightForwarders/uploadFile';
export const BIG = 'PRODUBAI AIRLINES';

type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const authFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'auth-buyer-payable.json');

export async function signInToDashboard(page: Page) {
  if (!EMAIL || !PASSWORD) throw new Error('BUYER_EMAIL / BUYER_PASSWORD are not set in .env');
  await page.goto('/signin');
  await page.locator('#emailInput').fill(EMAIL);
  await page.locator('#passwordInput').fill(PASSWORD);
  const loginCall = page.waitForResponse((r) => /\/auth\/users\/login$/.test(r.url()) && r.request().method() === 'POST');
  await page.locator('button[type=submit]', { hasText: 'Login' }).click();
  const res = await loginCall;
  if (res.status() === 429) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`UAT login is rate-limited (${body?.message ?? '429'}).`);
  }
  const boxes = page.locator('input[type=tel]');
  await expect(boxes.first()).toBeVisible({ timeout: 20000 });
  for (let i = 0; i < OTP.length; i++) await boxes.nth(i).fill(OTP[i]);
  await page.getByRole('button', { name: /Verify/ }).click();
  await expect(page.getByText('Entity Selection').or(page.locator('.profile-box'))).toBeVisible({ timeout: 30000 });
  if (/Entity Selection/.test(await page.locator('body').innerText())) {
    await page.locator('.entity-item', { hasText: 'DUBAI' }).first().click();
    const yes = page.getByRole('button', { name: 'Yes' });
    if (await yes.count()) await yes.click();
    await page.waitForURL(/dashboard/, { timeout: 30000 });
  }
}

async function login(browser: Browser): Promise<Auth> {
  for (let attempt = 0; ; attempt++) {
    const context = await browser.newContext({ baseURL: BASE });
    const page = await context.newPage();
    try {
      await signInToDashboard(page);
      await page.waitForTimeout(1000);
      const session = await page.evaluate(() => Object.fromEntries(Object.entries(sessionStorage)));
      return { state: await context.storageState(), session, at: Date.now() };
    } catch (e) {
      const wait = String((e as Error).message).match(/try again in (\d+) seconds/i);
      if (!wait || attempt >= 2) throw e;
      await new Promise((r) => setTimeout(r, (Number(wait[1]) + 3) * 1000));
    } finally {
      await context.close();
    }
  }
}

export async function getAuth(browser: Browser): Promise<Auth> {
  const file = authFile();
  const fresh = (): Auth | null => {
    try {
      const cached = JSON.parse(fs.readFileSync(file, 'utf8')) as Auth;
      if (Date.now() - cached.at < AUTH_TTL_MS) return cached;
    } catch {
      /* no cached session yet */
    }
    return null;
  };
  const first = fresh();
  if (first) return first;
  const lock = file + '.lock';
  fs.mkdirSync(path.dirname(file), { recursive: true });
  for (let i = 0; i < 240; i++) {
    try {
      fs.writeFileSync(lock, String(process.pid), { flag: 'wx' });
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
      const other = fresh();
      if (other) return other;
      try {
        if (Date.now() - fs.statSync(lock).mtimeMs > 240000) fs.rmSync(lock, { force: true });
      } catch {
        /* lock gone */
      }
      continue;
    }
    try {
      const auth = await login(browser);
      fs.writeFileSync(file, JSON.stringify(auth));
      return auth;
    } finally {
      fs.rmSync(lock, { force: true });
    }
  }
  throw new Error('could not get a login (another worker kept the lock)');
}

export function clearAuthCache() {
  fs.rmSync(authFile(), { force: true });
}

export async function signedInContext(browser: Browser): Promise<BrowserContext> {
  const auth = await getAuth(browser);
  const context = await browser.newContext({ baseURL: BASE, storageState: auth.state, viewport: { width: 1440, height: 900 } });
  await context.addInitScript(
    (d) => {
      if (location.origin === d.origin) for (const [k, v] of Object.entries(d.data)) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, v);
    },
    { origin: new URL(BASE).origin, data: auth.session },
  );
  return context;
}

export async function signedOutPage(browser: Browser) {
  const context = await browser.newContext({ baseURL: BASE, viewport: { width: 1440, height: 900 } });
  return { context, page: await context.newPage() };
}

export const test = base.extend({
  context: async ({ browser }, use) => {
    const context = await signedInContext(browser);
    await use(context);
    await context.close();
  },
  page: async ({ page }, use, testInfo) => {
    page.on('framenavigated', (frame) => {
      if (frame !== page.mainFrame()) return;
      const u = new URL(frame.url());
      if (!/^\/(login|signin)\/?$/.test(u.pathname)) return;
      clearAuthCache();
      try {
        fs.appendFileSync(path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'session-lost.log'), `${new Date().toISOString()}  ${testInfo.title.split(' ')[0]}  ${frame.url()}\n`);
      } catch {
        /* the note is only a help */
      }
    });
    await use(page);
  },
});
export { expect };

// ---------- numbers ----------

/** "83.03 M" -> 83030000, "25,500" -> 25500, "10.5 K" -> 10500, "-87.59%" -> -87.59 */
export function parseAmount(text: string): number {
  const s = text.replace(/[,%\s]/g, '').replace(/AED/i, '');
  const m = s.match(/^(-?\d+(?:\.\d+)?)([KkMm])?$/);
  if (!m) return NaN;
  const n = Number(m[1]);
  return m[2] ? n * (m[2].toLowerCase() === 'm' ? 1e6 : 1e3) : n;
}
/** The way the page abbreviates a raw amount: millions as "x.xx M", everything else in full with thousands separators. */
export const abbr = (n: number) => (Math.abs(n) >= 1e6 ? `${(n / 1e6).toFixed(2)} M` : n.toLocaleString('en-US', { maximumFractionDigits: 2 }));
/** Equal to the displayed precision: a million-plus amount is shown to 0.01 M, anything smaller to the unit. */
export const near = (a: number, b: number) => Math.abs(a - b) <= (Math.abs(b) >= 1e6 ? 5000.1 : 0.51);
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const round2 = (n: number) => Math.round(n * 100) / 100;


// ---------- Payables ----------

export type Invoice = { invoiceNumber: string; invoiceStatus: string; invoiceAmount: number; paidAmount: number; pendingAmount: number; businessLegalName: string };
export type PayApi = { invoices: Invoice[]; summary: Record<string, number> };

/** Open Payables and return the list the page loaded (all invoices) and its summary block. */
export async function openPayables(page: Page): Promise<PayApi> {
  const res = page.waitForResponse((r) => /\/auth\/invoice\/filter$/.test(r.url()) && r.request().method() === 'POST', { timeout: 45000 }).then((r) => r.json());
  await page.goto(PAYABLES);
  const j = await res;
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
  await expect(page.getByText(/Showing \d+ to \d+ of \d+/).first()).toBeVisible();
  await page.waitForTimeout(800);
  return { invoices: j.data.invoices, summary: j.data.invoiceSummary };
}
export const payTile = async (page: Page, label: string) =>
  parseAmount((await page.locator('.custom-metric-card').filter({ hasText: label }).first().innerText()).replace(label, '').replace(/\s+/g, ' ').trim());
export const payShowing = async (page: Page) => {
  const m = (await page.getByText(/Showing \d+ to \d+ of \d+/).first().innerText()).match(/Showing (\d+) to (\d+) of (\d+)/);
  return { from: Number(m?.[1]), to: Number(m?.[2]), total: Number(m?.[3]) };
};
export const payFilter = (page: Page): Locator => page.getByPlaceholder('Type here the filter value');
export const paySize = (page: Page): Locator => page.locator('select.entries-dropdown');
export const PAY_COLUMNS = ['Business Name', 'Invoice Number', 'Payment Status', 'Invoice Due Date', 'Invoice Date', 'Invoice Settled Date', 'Threshold Date', 'Invoice Amount', 'Settled Amount', 'Due Amount', 'Credit Note', 'Currency', 'Agreed Pay Days', 'Invoice Paid Days', 'Paid With in Agreed Days', 'Paid With in Threshold Days', 'Invoice Over Due(days)'];
export async function payRows(page: Page): Promise<Record<string, string>[]> {
  const heads = (await page.locator('table th').allInnerTexts()).map((h) => h.replace(/\s+/g, ' ').trim());
  const rows = await page.locator('table tbody tr').evaluateAll((trs) => trs.map((t) => [...t.querySelectorAll('td')].map((c) => (c as HTMLElement).innerText.replace(/\s+/g, ' ').trim())));
  return rows.map((r) => Object.fromEntries(heads.map((h, i) => [h, r[i] ?? ''])));
}
/** Open the bulk payment upload page from the side menu (reading only; no file is ever sent). */
export async function openUpload(page: Page) {
  await page.goto(PAYABLES);
  await expect(page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first()).toBeVisible({ timeout: 30000 });
  await page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first().click();
  await expect(page).toHaveURL(/uploadFile/, { timeout: 20000 });
  await expect(page.getByText('Upload Payment File')).toBeVisible();
}
/** Never let a data-changing request reach the server; count what the page tried to send. */
export async function blockWrites(page: Page) {
  const seen: string[] = [];
  await page.route(/middleware/, (route) => {
    const r = route.request();
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.method()) && !/invoice\/filter|report\/all-by-me|scan-for-malware/.test(r.url())) {
      seen.push(r.method() + ' ' + new URL(r.url()).pathname);
      return route.abort();
    }
    return route.continue();
  });
  return seen;
}

// ---------- direct service calls (read-only GETs with the signed-in session) ----------

export const API_ORIGIN = (process.env.BASE_URL ?? '').replace('://uat.freightpay.', '://uat.freightpay-middleware.');
export const BUYER_ID = 44;
export async function apiGet(page: Page, pathAndQuery: string): Promise<any> {
  const res = await page.request.get(API_ORIGIN + pathAndQuery);
  expect(res.status(), pathAndQuery).toBe(200);
  return res.json();
}
/** The Stats table service for any date range (yyyy-mm-dd), the same call the Dashboard makes for its 7-day view. */
export const statsFor = (page: Page, from: string, to: string) => apiGet(page, `/auth/dashboard/invoice-statistics/${BUYER_ID}?days=&fromDate=${from}&toDate=${to}&businessType=BUYER&regionId=1`);
export const ymd = (d: Date) => d.toISOString().slice(0, 10);
export const daysAgo = (n: number) => ymd(new Date(Date.now() - n * 86400000));


// ---------- Pay by link (REAL payment checks, owner approved 2026-10-23: ONE fresh invoice paid with the Geidea test card) ----------
export const PAY_TEST_CARD = { number: '5123450000000008', expiry: '0139', cvv: '100', name: 'Test card' };
export const ACS_YES = '(Y) Authentication/Account Verification Successful';
export const ACS_NOT_AUTH = '(N) Not Authenticated /Account Not Verified Transaction denied';
export const ACS_UNAVAILABLE = '(U) Authentication not available';
/** The fresh invoice the real payment checks use (a Pending invoice still within its threshold). Without it those scripts skip. */
export const PAY_INVOICE = process.env.BP_PAY_INVOICE ?? '';
export const hppOf = (p: Page) => p.frames().find((f) => /payments\.geidea\./.test(f.url()));
export const acsOf = (p: Page) => p.frames().find((f) => /mastercard\.com\/acs/.test(f.url()));

/** Service data behind the Tax Invoice of an invoice (no PDF). */
export async function invoiceData(page: Page, number: string) {
  const d = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(number))).data;
  delete d.invoiceFile;
  return d as { status: string; paymentLink: string; totalAmount: number; paidAmount: number; amount: number; invoiceDate: string; invoiceDueDate: string; supplierName: string; customerName: string; currency: string; invoiceNumber: string };
}
/** The grid/service row of an invoice from the list the Payables page loads. */
export async function gridInvoice(page: Page, number: string) {
  const pay = await openPayables(page);
  const row = pay.invoices.find((i: any) => i.invoiceNumber === number) as any;
  return { row, pay };
}
/** Open a pay link signed out (the Buyer's customers pay this way) and wait for the Geidea card form. NOTE: opening it starts a payment session. */
export async function openPayPage(browser: Browser, link: string) {
  const ctx = await browser.newContext({ baseURL: BASE, viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(link);
  await expect.poll(async () => { const h = hppOf(p); return h ? await h.locator('input[name=number]').count().catch(() => 0) : 0; }, { timeout: 60000, intervals: [1000] }).toBeGreaterThan(0);
  await p.waitForTimeout(1200);
  return { ctx, page: p, hpp: hppOf(p)! };
}
export async function fillPayForm(h: import('@playwright/test').Frame, ov: { number?: string; expiry?: string; cvv?: string; name?: string } = {}) {
  const v = { number: PAY_TEST_CARD.number, expiry: PAY_TEST_CARD.expiry, cvv: PAY_TEST_CARD.cvv, name: PAY_TEST_CARD.name, ...ov };
  for (const [sel, val] of [['number', v.number], ['expiry', v.expiry], ['cvv', v.cvv], ['owner', v.name]] as const) if (val) await h.locator(`input[name=${sel}]`).pressSequentially(val, { delay: 25 });
}
export const payButton = (h: import('@playwright/test').Frame) => h.locator('button[data-geidea-action=purchase]');
export async function payBlocked(h: import('@playwright/test').Frame) {
  const b = payButton(h);
  return (await b.isDisabled()) || /gebtn-disabled/.test((await b.getAttribute('class')) ?? '');
}
/** Choose a 3-D Secure result in the bank emulator and submit it. Returns false when the emulator never showed. */
export async function acsAnswer(p: Page, label: string): Promise<boolean> {
  await expect.poll(() => Boolean(acsOf(p)), { timeout: 60000 }).toBe(true).catch(() => undefined);
  const a = acsOf(p);
  if (!a) return false;
  await a.locator('select').selectOption({ label });
  const submit = a.locator('input[type=submit], button').first();
  try { await submit.click({ timeout: 4000 }); } catch { await submit.dispatchEvent('click'); }
  return true;
}

/** Press "Pay": the Geidea overlay (#mainModal) can intercept a mouse click in this layout, so fall back to dispatching the click. */
export async function pressPay(f: import('@playwright/test').Frame) {
  try { await payButton(f).click({ timeout: 4000 }); } catch { await payButton(f).dispatchEvent('click'); }
}

export async function pressCancel(f: import('@playwright/test').Frame) {
  const b = f.locator('button[data-geidea-action=cancel]');
  try { await b.click({ timeout: 4000 }); } catch { await b.dispatchEvent('click'); }
}


// ---------- Bulk payment (REAL payments of invoices raised for this purpose, owner approved 2026-10-23) ----------
/** Invoice numbers are QAB<stamp><tag> (tags A..J) as printed by node cli/raise-test-invoice.mjs; BP_BULK_PREFIX is QAB<stamp>. Without it the real bulk payment scripts skip. */
export const BULK_PREFIX = process.env.BP_BULK_PREFIX ?? '';
export const bulkNum = (tag: string) => BULK_PREFIX + tag;
export const BULK_HEADER = 'Invoice Number,Supplier Business Legal Name,Buyer Unique ID,Invoice Date,Invoice Due Date,Invoice Amount,Payment Amount,Payment Currency,Suppliers email ID,Buyers email ID,Reason';
export type BulkRow = { number: string; date: string; amount?: number | string; pay?: number | string; supplier?: string; uid?: string; currency?: string; due?: string; reason?: string };
const plusDays = (iso: string, n: number) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
export function bulkCsv(rows: BulkRow[], o: { bom?: boolean; crlf?: boolean; blankTail?: number } = {}) {
  const lines = rows.map((r) => [r.number, r.supplier ?? 'PRODUBAI AIRLINES', r.uid ?? 'PDAMB63626', r.date, r.due ?? plusDays(r.date, 30), r.amount ?? 10, r.pay ?? r.amount ?? 10, r.currency ?? 'AED', 'produbaiairlines@yopmail.com', 'miltonbuyers@yopmail.com', r.reason ?? ''].join(','));
  const nl = o.crlf ? '\r\n' : '\n';
  return (o.bom ? '﻿' : '') + [BULK_HEADER, ...lines].join(nl) + nl + nl.repeat(o.blankTail ?? 0);
}
/** Status of an invoice from the service behind its Tax Invoice (read only). */
export async function invoiceState(page: Page, number: string) {
  const d = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(number))).data;
  return { status: d.status as string, paid: d.paidAmount as number, pending: d.amount as number, total: d.totalAmount as number, date: d.invoiceDate as string, link: d.paymentLink as string };
}
/** Upload a payment CSV and press Generate Payment File. Returns the answer of the upload call, the processing screen (if any) and the final screen text. */
export async function bulkUpload(page: Page, csv: string, name: string) {
  await page.goto(UPLOAD);
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  await page.locator('input[type=file]').setInputFiles({ name, mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });
  await expect(page.getByText(name)).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(600);
  const upload = page.waitForResponse((r) => /payable\/upload\/\d+$/.test(r.url()) && r.request().method() === 'POST', { timeout: 60000 });
  await page.getByRole('button', { name: 'Generate Payment File' }).click();
  const res = await upload;
  const body: any = await res.json().catch(() => null);
  const screens: string[] = [];
  let final = '';
  for (let i = 0; i < 150; i++) {
    await page.waitForTimeout(1000);
    const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    if (/executing transactions/i.test(t)) { const m = t.match(/We are executing transactions[^]*?Time Elapsed: \d+s/)?.[0] ?? ''; if (m && screens[screens.length - 1] !== m) screens.push(m); continue; }
    if (/Bulk Payment Summary|Rejected before processing|Process Interrupted|Upload Error|Bulk Payment Completed|SUCCESSFULLY/.test(t)) { final = t; break; }
  }
  await page.getByRole('dialog').getByRole('button', { name: 'OK' }).click({ timeout: 6000 }).catch(() => undefined);
  await expect(page.locator('.cdk-overlay-backdrop-showing')).toHaveCount(0, { timeout: 8000 }).catch(() => undefined);
  const after = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  return { status: res.status(), body, screens, final, after, batchId: body?.data?.batchId as number | undefined };
}

// ---------- Tax Invoice PDF (opens as a blob in a new tab that is blank for the automated browser: it is read with pdf.js instead) ----------
export const PDF_PAY_INVOICE = process.env.BP_PDF_PAY_INVOICE ?? '';
/** Open the Tax Invoice of an invoice from the grid (click its invoice number) and read the PDF: its text and every link. */
export async function readTaxInvoicePdf(page: Page, number: string) {
  await openPayables(page);
  await payFilter(page).fill(number);
  const row = page.locator('table tbody tr', { hasText: number }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  const popupP = page.context().waitForEvent('page', { timeout: 20000 });
  await row.locator('a').first().click();
  const tab = await popupP;
  await tab.waitForTimeout(2500);
  const blobUrl = tab.url();
  const bytes: number[] = await page.evaluate(async (u) => Array.from(new Uint8Array(await (await fetch(u)).arrayBuffer())), blobUrl);
  const vendor = path.resolve(process.cwd(), 'specs', 'Buyer Payable Page', '_support', 'vendor');
  const viewer = await page.context().newPage();
  await viewer.goto('data:text/html,<html><body>pdf</body></html>');
  await viewer.addScriptTag({ path: path.join(vendor, 'pdf.min.js') });
  const worker = fs.readFileSync(path.join(vendor, 'pdf.worker.min.js'), 'utf8');
  await viewer.evaluate((w) => { (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([w], { type: 'text/javascript' })); }, worker);
  const pages: { text: string; links: { url: string; rect: number[] }[] }[] = await viewer.evaluate(async (b) => {
    const doc = await (window as any).pdfjsLib.getDocument({ data: new Uint8Array(b) }).promise;
    const out: any[] = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const pg = await doc.getPage(p);
      const tc = await pg.getTextContent();
      const ann = await pg.getAnnotations();
      out.push({ text: tc.items.map((i: any) => i.str).join(' ').split(/\s+/).join(' '), links: ann.filter((a: any) => a.url).map((a: any) => ({ url: a.url, rect: a.rect })) });
    }
    return out;
  }, bytes);
  await viewer.close();
  return { tab, blobUrl, text: pages.map((p) => p.text).join(' '), links: pages.flatMap((p) => p.links) };
}

// ---------- Action column: three-dot menu > Make Payment (charges the saved card) ----------
/** Prefix of the invoices raised for the Make Payment / partial payment checks (QAB<stamp>, tags MPA..MPE). Without it the real scripts skip. */
export const MP_PREFIX = process.env.BP_MP_PREFIX ?? '';
export const mpNum = (tag: string) => MP_PREFIX + tag;
/** Find an invoice in the grid and return its row. */
export async function findRow(page: Page, number: string) {
  await openPayables(page);
  await payFilter(page).fill(number);
  const row = page.locator('table tbody tr', { hasText: number }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  return row;
}
/** Open the three-dot menu of a row and return the menu item texts. */
export async function openRowMenu(page: Page, row: Locator) {
  const cell = row.locator('td').last();
  await cell.locator('i.pi-ellipsis-v').first().click();
  await expect(cell.locator('ul.info-list-dropdown')).toBeVisible({ timeout: 8000 });
  return (await cell.locator('ul.info-list-dropdown li').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
}
export const menuItem = (row: Locator, name: string) => row.locator('td').last().locator('ul.info-list-dropdown li', { hasText: name }).first();
export const paymentDialog = (page: Page) => page.locator('.swal2-popup, [role=dialog]').filter({ hasText: /proceed with the payment/i }).first();
/** Everything the page does after "Make Payment > Proceed" until a result shows: the calls, the texts that appeared. */
export async function makePayment(page: Page, number: string, answer: 'Proceed' | 'Cancel') {
  const row = await findRow(page, number);
  const calls: string[] = [];
  const onReq = (r: import('@playwright/test').Request) => { if (/middleware/.test(r.url()) && r.method() !== 'GET') calls.push(r.method() + ' ' + new URL(r.url()).pathname); };
  const onRes = async (r: import('@playwright/test').Response) => { if (/middleware/.test(r.url()) && r.request().method() !== 'GET' && !/notification|scan-for/.test(r.url())) calls.push('  -> ' + r.status() + ' ' + (await r.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300)); };
  page.on('request', onReq); page.on('response', onRes);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  const dlg = paymentDialog(page);
  await expect(dlg).toBeVisible({ timeout: 10000 });
  const dialogText = (await dlg.innerText()).replace(/\s+/g, ' ').trim();
  await dlg.getByRole('button', { name: answer }).click();
  const texts: string[] = [];
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(1500);
    const t = (await page.locator('.swal2-popup, [role=dialog], .toast, .toast-message, .alert, .snackbar, .cdk-overlay-pane').allInnerTexts()).join(' || ').replace(/\s+/g, ' ').trim();
    if (t && texts[texts.length - 1] !== t) texts.push(t);
    if (answer === 'Cancel' && i >= 2) break;
    if (/success|paid|fail|error|declin|not allowed|unable|no card|add a card/i.test(t) && i >= 2) { await page.waitForTimeout(1500); break; }
  }
  page.off('request', onReq); page.off('response', onRes);
  return { dialogText, calls, texts, url: page.url() };
}

export const amountDialog = (page: Page) => page.locator('mat-dialog-container, [role=dialog]').filter({ hasText: 'Select Amount to Pay' }).first();
export type PayChoice = { mode: 'full' } | { mode: 'partial'; amount: string; reason: string };
/** Row menu > Make Payment > Proceed > "Select Amount to Pay" > the chosen option > Make Payment. Returns the calls made and the screens seen until a result appears. */
export async function makePaymentFlow(page: Page, number: string, choice: PayChoice, o: { press?: boolean } = {}) {
  const row = await findRow(page, number);
  const calls: string[] = [];
  const onReq = (r: import('@playwright/test').Request) => { if (/middleware/.test(r.url()) && r.method() !== 'GET' && !/notification|scan-for/.test(r.url())) calls.push(r.method() + ' ' + new URL(r.url()).pathname + ' ' + (r.postData() ?? '').slice(0, 300)); };
  const onRes = async (r: import('@playwright/test').Response) => { if (/middleware/.test(r.url()) && r.request().method() !== 'GET' && !/notification|scan-for/.test(r.url())) calls.push('  -> ' + r.status() + ' ' + (await r.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 400)); };
  page.on('request', onReq); page.on('response', onRes);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const dlg = amountDialog(page);
  await expect(dlg).toBeVisible({ timeout: 20000 });
  if (choice.mode === 'full') await dlg.getByText('Pay full amount').first().click();
  else {
    await dlg.getByText('Partial Amount').first().click();
    await dlg.locator('input[type=number]').fill(choice.amount);
    await dlg.locator('textarea').fill(choice.reason);
  }
  const screens: string[] = [];
  const snap = async () => { const t = (await page.locator('body').innerText()).replace(/\s+/g, ' '); return t; };
  if (o.press !== false) {
    await dlg.getByRole('button', { name: 'Make Payment' }).click({ noWaitAfter: true });
    for (let i = 0; i < 60; i++) {
      await page.waitForTimeout(1500);
      const t = (await page.locator('mat-dialog-container, [role=dialog], .swal2-popup, .toast-message, .toast, .alert').allInnerTexts()).join(' || ').replace(/\s+/g, ' ').trim();
      if (t && screens[screens.length - 1] !== t) screens.push(t);
      if (/success|paid|fail|error|declin|not allowed|unable|refus|cannot|invalid/i.test(t) && i >= 2) { await page.waitForTimeout(2000); const t2 = (await page.locator('mat-dialog-container, [role=dialog], .swal2-popup, .toast-message, .toast, .alert').allInnerTexts()).join(' || ').replace(/\s+/g, ' ').trim(); if (t2 && screens[screens.length - 1] !== t2) screens.push(t2); break; }
      if (!t && i >= 8) break;
    }
  }
  page.off('request', onReq); page.off('response', onRes);
  return { calls, screens, frames: page.frames().map((f) => f.url()).filter((u) => /geidea|acs|3ds/i.test(u)), url: page.url(), body: (await snap()).slice(0, 400) };
}

/** A real invoice of the list for a status (service data, nothing hard-coded): prefer the QAB invoices raised for the payment checks. */
export async function pickInvoice(page: Page, f: (i: any) => boolean) {
  const pay = await openPayables(page);
  const all = pay.invoices as any[];
  return { inv: (all.find((i) => f(i) && /^QAB/.test(i.invoiceNumber)) ?? all.find(f)) as any, pay };
}
export const withinThreshold = (i: any) => i.invoiceStatus === 'PENDING' && String(i.thresholdDate).slice(0, 10) >= new Date().toISOString().slice(0, 10);
export const pastThreshold = (i: any) => i.invoiceStatus === 'PENDING' && String(i.thresholdDate).slice(0, 10) < new Date().toISOString().slice(0, 10);
export const MENU_ALL = ['Make Payment', 'Download', 'Reject Invoice'];

// ---------- Beyond Threshold view (/freightForwarders/payables/archived) ----------
export const BEYOND = '/freightForwarders/payables/archived';
export const BEYOND_COLUMNS = ['Business Name', 'Invoice Number', 'Payment Status', 'Invoice Raised on FCP', 'Invoice Threshold Date', 'Original Invoice Date', 'Original Due Date', 'Invoice Amount', 'Balance Amount Due', 'Credit Note', 'Currency', 'Agreed Threshold in Days', 'Paid Within Threshold Days', 'Days Beyond Threshold'];
/** Open the Beyond Threshold view and return the list it loaded, its summary block and the request body the page sent. */
export async function openBeyond(page: Page): Promise<PayApi & { body: any }> {
  const res = page.waitForResponse((r) => /\/auth\/invoice\/filter$/.test(r.url()) && r.request().method() === 'POST', { timeout: 45000 });
  await page.goto(BEYOND, { waitUntil: 'domcontentloaded' });
  const r = await res;
  const j = await r.json();
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
  await expect(page.getByText(/Showing \d+ to \d+ of \d+/).first()).toBeVisible();
  await page.waitForTimeout(800);
  return { invoices: j.data.invoices, summary: j.data.invoiceSummary, body: JSON.parse(r.request().postData() ?? '{}') };
}
