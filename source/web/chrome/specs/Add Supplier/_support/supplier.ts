import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Add Supplier module: the Buyer's Suppliers page (side menu Suppliers, /freightForwarders/clients), the Add New Supplier pop-up,
// the supplier detail page (/clientDetail: Profile and Invoices tabs) and the Edit Supplier form.
// Locators come from implementation/plans/locator-maps/Add-Supplier-Elements.md (captured from the live UAT screens on 2026-10-21).
// UAT facts: login is rate-limited (about 8 logins in a few minutes, then ~10 minutes locked), one active session per user, the access token
// lives ~15 minutes. So: one login per run, cached 8 minutes, and a lock file so parallel workers share it.
// IMPORTANT: a supplier that was created CANNOT be deleted in UAT (DELETE answers "Mapping not found"). Tests therefore create at most one
// supplier per run (AS-ADD-02), reuse the shared QA supplier below for everything else, and check "accepted" cases locally without creating.

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.BUYER_EMAIL ?? '';
const PASSWORD = process.env.BUYER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;

/** The QA supplier created on 2026-10-21; edit, delete and profile checks reuse it (it can never be removed). */
export const SHARED = 'QA-AUTO-SUP-a-mvhpn835';
export const SHARED_UID = 'QAMVHPN835A';
/** An existing supplier that has invoices (1,201 on 2026-10-21). Never changed by a test. */
export const BIG = 'PRODUBAI AIRLINES';
export const SUPPLIERS_URL = '/freightForwarders/clients';
export const CREATE_API = /supplierCreationByBuyer/;

type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const authFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'auth-add-supplier.json');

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

/** Forget the cached session (after a scenario logged in elsewhere or logged out). */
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

/** A browser context with no login at all (a signed-out visitor). */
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
  // If a test finds itself on the login page the saved login is no longer valid: forget it so the next attempt signs in again, and note it.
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

// ---------- unique test data ----------

const digits = () => String(Date.now()).slice(-9) + String(Math.floor(Math.random() * 90 + 10));
export const rid = () => Date.now().toString(36) + Math.floor(Math.random() * 99);
export type NewSupplier = { businessLegalName: string; commercialLicenseNumber: string; trnNumber: string; clientUid: string; email: string; country: string };
/** Valid data for the Add New Supplier pop-up. Licence and TRN are unique because the server treats a repeated licence/TRN as an existing supplier. */
export function newSupplier(o: Partial<NewSupplier> = {}): NewSupplier {
  const id = rid();
  return {
    businessLegalName: `QA-AUTO-SUP-${id}`,
    commercialLicenseNumber: `L${digits()}`,
    trnNumber: `T${digits()}`,
    clientUid: `QA${id}`.toUpperCase(),
    email: `qa-auto-${id}@yopmail.com`,
    country: 'United Arab Emirates',
    ...o,
  };
}

// ---------- the Suppliers page ----------

export const rowsOf = (page: Page): Locator => page.locator('tr.supplier-row');
export const rowOf = (page: Page, name: string): Locator => rowsOf(page).filter({ has: page.locator('.supplier-cell', { hasText: name }) });
export const searchBox = (page: Page): Locator => page.getByPlaceholder('Search Suppliers');
export const addButton = (page: Page): Locator => page.locator('.add-entity-btn');
export const expandBtn = (row: Locator): Locator => row.locator('.expand-btn');
export const viewIcon = (row: Locator): Locator => row.locator('.action-btn.view');
export const editIcon = (row: Locator): Locator => row.locator('.action-btn.edit');
export const trashIcon = (row: Locator): Locator => row.locator('.action-btn.trash');

export async function openSuppliers(page: Page) {
  await page.goto(SUPPLIERS_URL);
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(800);
}

export async function supplierNames(page: Page): Promise<string[]> {
  return (await rowsOf(page).locator('.supplier-cell').allInnerTexts()).map((s) => s.trim());
}

/** The four summary tiles as numbers. */
export async function tiles(page: Page) {
  const read = async (label: string) => {
    const t = (await page.locator('.stat-card').filter({ hasText: label }).first().innerText()).replace(/\s+/g, ' ');
    return Number(t.match(/(\d+)\s*$/)?.[1] ?? NaN);
  };
  return { total: await read('Total Suppliers'), healthy: await read('Healthy Suppliers'), attention: await read('Need Attention'), critical: await read('Critical Issues') };
}

/** The numbers in a grid row: [invoices, paid, paid %, pending, overdue, rejected] and the health badge text. */
export async function rowFacts(row: Locator) {
  const cells = (await row.locator('td').allInnerTexts()).map((c) => c.replace(/\s+/g, ' ').trim());
  return { name: cells[1], invoices: Number(cells[2]), paid: Number(cells[3]), paidPct: cells[4], pending: Number(cells[5]), overdue: Number(cells[6]), rejected: Number(cells[7]), health: cells[8] };
}

// ---------- Add New Supplier pop-up ----------

export const addDialog = (page: Page): Locator => page.locator('mat-dialog-container');
export const submitAdd = (page: Page): Locator => page.locator('.btn-supplier-submit');
export const closeAdd = (page: Page): Locator => page.locator('.supplier-close-btn');
export const FIELD = { name: '#businessLegalName', license: '#commercialLicenseNumber', trn: '#trnNumber', uid: '#clientUid', email: '#email', country: '#country' } as const;

export async function openAdd(page: Page) {
  await openSuppliers(page);
  await addButton(page).click();
  await expect(page.locator(FIELD.name)).toBeVisible({ timeout: 10000 });
}

export async function fillAdd(page: Page, s: Partial<NewSupplier>) {
  if (s.businessLegalName !== undefined) await page.locator(FIELD.name).fill(s.businessLegalName);
  if (s.commercialLicenseNumber !== undefined) await page.locator(FIELD.license).fill(s.commercialLicenseNumber);
  if (s.trnNumber !== undefined) await page.locator(FIELD.trn).fill(s.trnNumber);
  if (s.clientUid !== undefined) await page.locator(FIELD.uid).fill(s.clientUid);
  if (s.email !== undefined) await page.locator(FIELD.email).fill(s.email);
  if (s.country !== undefined) await page.locator(FIELD.country).fill(s.country);
}

/** Text of the pop-up (inline messages and the server message that replaces the form). */
export async function dialogText(page: Page): Promise<string> {
  return (await addDialog(page).first().innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
}

/**
 * Count the create requests and never let one reach the server: 'abort' for negative cases that must be blocked in the browser,
 * 'fake' answers success locally so an "accepted" case can be checked without creating a (permanent) supplier.
 */
export async function guardCreate(page: Page, mode: 'abort' | 'fake') {
  const seen: Record<string, string>[] = [];
  await page.route(CREATE_API, async (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    try {
      seen.push(JSON.parse(route.request().postData() ?? '{}'));
    } catch {
      seen.push({});
    }
    if (mode === 'abort') return route.abort();
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'New {} supplier created and mapped successfully', data: 'regular' }) });
  });
  return seen;
}

// ---------- supplier detail and edit ----------

export const tab = (page: Page, name: 'Profile' | 'Invoices'): Locator => page.locator('.tab-btn', { hasText: name });
export const filterBox = (page: Page): Locator => page.getByPlaceholder('Type here the filter value');
export const showingLabel = (page: Page): Locator => page.getByText(/Showing \d+ to \d+ of \d+/).first();
export async function showing(page: Page) {
  const m = (await showingLabel(page).innerText()).match(/Showing (\d+) to (\d+) of (\d+)/);
  return { from: Number(m?.[1]), to: Number(m?.[2]), total: Number(m?.[3]) };
}

export async function openDetail(page: Page, name: string) {
  await openSuppliers(page);
  await viewIcon(rowOf(page, name).first()).click();
  await expect(page).toHaveURL(/clientDetail/, { timeout: 20000 });
  await expect(tab(page, 'Profile')).toBeVisible({ timeout: 20000 });
  await page.waitForTimeout(1200);
}

export async function openInvoices(page: Page, name: string) {
  await openDetail(page, name);
  await tab(page, 'Invoices').click();
  await expect(page.locator('table th').first()).toBeVisible({ timeout: 25000 });
  await expect(showingLabel(page)).toBeVisible({ timeout: 25000 });
}

export const editBtn = (page: Page): Locator => page.locator('.btn-edit-supplier');
export const editField = (page: Page, placeholder: string): Locator => page.getByPlaceholder(placeholder, { exact: true });
export const EDIT = { name: 'Business Name*', license: 'Buyer Commercial License Number*', trn: 'Buyer TRN Number*', uid: 'Buyer Unique ID*', email: 'Buyer Email*', addr1: 'Address Line 1*', addr2: 'Address Line 2', city: 'City*', country: 'Country*', mobile: 'Mobile Number*', payDays: 'Agreed Paydays' } as const;
export const proceedBtn = (page: Page): Locator => page.getByRole('button', { name: 'Update and Proceed' });

export async function openEdit(page: Page, name = SHARED) {
  await openDetail(page, name);
  await editBtn(page).click();
  await expect(editField(page, EDIT.name)).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(1500);
}

/** Fill every mandatory field of the Edit Supplier form with valid values (the form opens empty). */
export async function fillEditValid(page: Page, o: Partial<Record<keyof typeof EDIT, string>> = {}) {
  const v = { name: SHARED, license: 'L123456789', trn: 'T123456789', uid: SHARED_UID, email: 'qa-auto-a-mvhpn835@yopmail.com', addr1: 'QA street 1', addr2: '', city: 'Dubai', country: 'United Arab Emirates', mobile: '501234567', payDays: '30', ...o };
  for (const k of Object.keys(EDIT) as (keyof typeof EDIT)[]) if (v[k] !== '') await editField(page, EDIT[k]).fill(v[k]);
}
