import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Buyer Dashboard module: the Buyer's Dashboard (/freightForwarders/dashboard: banner, Today's Activity, Pending Amount till Date,
// the Stats table and the nine chart blocks) and the Payables page (/freightForwarders/payables) with its bulk payment upload (/freightForwarders/uploadFile).
// Locators come from implementation/plans/locator-maps/Buyer-Dashboard-Elements.md (captured from the live UAT screens on 2026-10-21).
// The charts are ECharts canvases: their numbers are NOT in the page text, so scripts check that a chart is drawn and reconcile the API data behind it
// with the figures that ARE in the page (tiles, legends, the Stats table whose cells carry the exact value in a title attribute).
// UAT facts: login is rate-limited, one active session per user, token ~15 minutes: one login per run, cached 8 minutes, lock file for parallel workers.
// Nothing here changes data: payment files are never really uploaded (the upload scripts block or answer the request locally).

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
const authFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'auth-buyer-dashboard.json');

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

// ---------- Dashboard ----------

export type Api = { today: any; week: any; myDash: any; reasons: any; aging: any; paid: any; spend: any; pending: any; due: any };

/** Open the Dashboard and return the JSON of the nine requests that feed it (taken while the page loads). */
export async function openDashboard(page: Page): Promise<Api> {
  const get = (re: RegExp, only?: (u: string) => boolean) =>
    page.waitForResponse((r) => re.test(r.url()) && r.request().method() === 'GET' && (!only || only(r.url())), { timeout: 45000 }).then((r) => r.json());
  const all = Promise.all([
    get(/invoice-statistics/, (u) => !/days=7/.test(u)),
    get(/invoice-statistics/, (u) => /days=7/.test(u)),
    get(/get-my-dashboard-data/),
    get(/reason-summary/),
    get(/get-overdue-aging-by-me/),
    get(/get-invoice-paid-amount-me/),
    get(/dashboard\/credit-review\?/),
    get(/credit-review-pending/),
    get(/upcoming-payments/),
  ]);
  await page.goto(DASH);
  const [today, week, myDash, reasons, aging, paid, spend, pending, due] = await all;
  await expect(page.locator('#statistics table.stats-table')).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(1500);
  return { today, week, myDash, reasons, aging, paid, spend, pending, due };
}

export const section = (page: Page, id: string): Locator => page.locator('#' + id);
export const tileOf = async (page: Page, label: string) => parseAmount(await page.locator('#todaysActivity .col').filter({ hasText: label }).locator('h4').first().innerText());
export const pendingCard = async (page: Page, label: string) =>
  parseAmount(await page.locator('.pending-card .col').filter({ has: page.locator('.pending-label', { hasText: new RegExp('^\\s*' + label + '\\s*$') }) }).locator('.pending-value').innerText());

export type StatCell = { text: string; title: string | null; arrow: string | null };
export type StatRow = { label: string; cells: StatCell[] };
export async function statsTable(page: Page): Promise<StatRow[]> {
  return page.locator('#statistics table.stats-table tbody tr').evaluateAll((trs) =>
    trs.map((tr) => ({
      label: (tr.querySelector('td')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
      cells: [...tr.querySelectorAll('td')].slice(1).map((td) => ({ text: (td.textContent ?? '').replace(/\s+/g, ' ').trim(), title: td.getAttribute('title'), arrow: td.querySelector('img')?.getAttribute('src') ?? null })),
    })),
  );
}
export const STAT_COLUMNS = ['Opening Payable Balance', 'New Invoices', 'Invoice Paid', 'Invoice Rejected', 'Invoice Withdrawn', 'Invoice Settled Offline', 'Credit Note', 'Closing Payable Balance'];
export const rawOf = (c: StatCell) => Number((c.title ?? c.text).replace(/,/g, ''));

export const legendOf = async (page: Page, id: string) =>
  page.locator(`#${id} .legend-item`).evaluateAll((els) => els.map((e) => ({ label: (e.querySelector('.legend-label')?.textContent ?? '').trim(), value: (e.querySelector('.legend-value')?.textContent ?? '').trim() })));

/** True when the chart block holds a drawn canvas of a real size. */
export async function chartDrawn(page: Page, id: string): Promise<boolean> {
  return page.locator(`#${id} canvas`).first().evaluate((c) => (c as HTMLCanvasElement).width > 50 && (c as HTMLCanvasElement).height > 50);
}

/** Open a pill list in block `id` (the pill that now reads `current`) and choose `option`. */
export async function pick(page: Page, id: string, current: string | RegExp, option: string, nth = 0) {
  await section(page, id).locator('.pill-label', { hasText: current }).nth(nth).click();
  await page.locator('.dropdown-menu.show .dropdown-item').filter({ hasText: new RegExp('^\\s*' + option.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i') }).first().click();
  await page.waitForTimeout(1800);
}
export async function optionsOf(page: Page, id: string, current: string | RegExp, nth = 0): Promise<string[]> {
  await section(page, id).locator('.pill-label', { hasText: current }).nth(nth).click();
  await expect(page.locator('.dropdown-menu.show .dropdown-item').first()).toBeVisible();
  const items = (await page.locator('.dropdown-menu.show .dropdown-item').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
  await page.keyboard.press('Escape');
  await page.mouse.click(5, 450);
  return items;
}

/** Record the dashboard requests the page makes from now on. */
export function recordCalls(page: Page): string[] {
  const urls: string[] = [];
  page.on('request', (r) => {
    if (/middleware/.test(r.url()) && r.method() === 'GET' && /dashboard|reason-summary|invoice-statistics/.test(r.url())) urls.push(new URL(r.url()).pathname + new URL(r.url()).search);
  });
  return urls;
}

/** Answer the statistics request with every number set to 0 (a period without activity). Nothing is written. */
export async function zeroStatistics(page: Page) {
  const zero = (o: any): any => (Array.isArray(o) ? o.map(zero) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, zero(v)])) : typeof o === 'number' ? 0 : o);
  await page.route(/invoice-statistics/, async (route) => {
    const res = await route.fetch().catch(() => null);
    if (!res) return;
    const json = await res.json();
    await route.fulfill({ response: res, json: zero(json) }).catch(() => undefined);
  });
}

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
