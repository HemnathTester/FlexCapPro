import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Buyer Entity Page module only (Entity list, Add New Entity pop-up, onboarding wizard). Adapted from the Supplier Entity helper: same screens.
// Locators come from implementation/plans/locator-maps/Buyer-Entity-Elements.md (captured from the live UAT screens).

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.BUYER_EMAIL ?? '';
const PASSWORD = process.env.BUYER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';


// UAT facts (see the Supplier Help and Support Page Plan): login is rate-limited, one active session per user, the access token
// lives ~10-15 minutes. So: log in once per run, cache the session for 8 minutes, wait out a lockout instead of failing.
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;
type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const authFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'auth-buyer-entity.json');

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
  await expect(page).toHaveURL(/dashboard/);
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
  // Parallel workers share one login through a lock file (UAT allows one active session per user).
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

// Every spec that imports `test` from here starts with a signed-in page (Buyer, entity "MILTON BUYERS DUBAI").
export const test = base.extend({
  context: async ({ browser }, use) => {
    const context = await signedInContext(browser);
    await use(context);
    await context.close();
  },
  // If a test finds itself on the login page the saved login is no longer valid (UAT allows one session per user): forget it so the next
  // attempt signs in again, and note the time so the cause can be found.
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

// ---------- Entity list ----------

export const cards = (page: Page) => page.locator('.entity-container-new');
export const cardHeader = (page: Page, i: number) => cards(page).nth(i).locator('.entity-header-blue');
export const cardBody = (page: Page, i: number) => cards(page).nth(i).locator('.row.m-0.p-3');

export async function openEntity(page: Page) {
  await page.goto('/entity');
  await expect(cardHeader(page, 0)).toBeVisible({ timeout: 20000 });
}

/** Expand card `i` (0-based) if it is collapsed; return its text. */
export async function expandCard(page: Page, i: number): Promise<string> {
  if ((await cardBody(page, i).count()) === 0) await cardHeader(page, i).click();
  await expect(cardBody(page, i)).toBeVisible();
  return (await cards(page).nth(i).innerText()).replace(/[ \t]+/g, ' ');
}

/** "Label :" followed by its value on the next line; empty when the next line is another label (or there is none). */
export function valuesOf(text: string, labels: string[]): Record<string, string> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const out: Record<string, string> = {};
  for (const label of labels) {
    const i = lines.findIndex((l) => l === `${label} :` || l === `${label}:`);
    const next = i >= 0 ? lines[i + 1] ?? '' : '';
    out[label] = i >= 0 && !/:$/.test(next) ? next : '';
  }
  return out;
}

/** The three summary tiles at the top of the Entity page. */
export async function readStats(page: Page): Promise<{ total: number; approved: number; pendingPsp: number }> {
  return page.evaluate(() => {
    const val = (label: string) => {
      const el = [...document.querySelectorAll('*')].find((e) => e.children.length === 0 && (e.textContent ?? '').trim() === label);
      const m = el?.parentElement?.innerText.match(/(\d+)\s*$/);
      return m ? Number(m[1]) : NaN;
    };
    return { total: val('Total Businesses'), approved: val('Approved'), pendingPsp: val('Pending KYC') };
  });
}

export type Business = { id: number; businessRole: string; isBpsp: boolean; isVerified: boolean; isPspVerified: boolean; isDraft: boolean; backofficeVerificationStatus: string; customerUniqueId: string | null };

/** Answer the entity list request locally: `[]` simulates an account with no entities, a number simulates a server failure with that status. */
export async function mockBusinesses(page: Page, answer: unknown[] | number) {
  await page.route(/\/auth\/users\/businesses\?/, (route) =>
    typeof answer === 'number'
      ? route.fulfill({ status: answer, contentType: 'application/json', body: JSON.stringify({ code: answer, status: 'ERROR', message: 'Internal error', data: null }) })
      : route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'ok', data: answer }) }),
  );
}

/** The masked values of a card (License Number, Mobile, Date of Birth, ID Number, bank account number, IBAN, account name). */
export const sensitiveValues = (page: Page, i = 0) => cards(page).nth(i).locator('.sensitive-value');

/** A browser context with no login at all (a signed-out visitor). */
export async function signedOutPage(browser: Browser) {
  const context = await browser.newContext({ baseURL: BASE, viewport: { width: 1440, height: 900 } });
  return { context, page: await context.newPage() };
}

/** Open the Entity page and return the businesses the page loaded (the data behind the cards and tiles). */
export async function openEntityWithData(page: Page): Promise<Business[]> {
  const loaded = page.waitForResponse((r) => /\/auth\/users\/businesses\?/.test(r.url()));
  await openEntity(page);
  const body = await (await loaded).json();
  return body.data as Business[];
}

// ---------- Add New Entity pop-up ----------

export const addDialog = (page: Page) => page.locator('[role=dialog]');
export const addField = (page: Page, name: 'businessLegalName' | 'address' | 'city') => page.locator(`input[formcontrolname=${name}]`);
export const addSubmit = (page: Page) => page.locator('button.btn-dialog-action');
export const currencyPill = (page: Page) => addDialog(page).locator('button.pill-btn').first();
export const typePill = (page: Page, type: 'Buyer' | 'Supplier') => addDialog(page).locator('button.pill-btn', { hasText: type });

export async function openAddEntity(page: Page) {
  await openEntity(page);
  await page.locator('button', { hasText: 'Add Entity' }).first().click();
  await expect(addDialog(page)).toBeVisible();
}

export async function fillAddEntity(page: Page, d: { name?: string; address?: string; city?: string; type?: 'Buyer' | 'Supplier' }) {
  if (d.name !== undefined) await addField(page, 'businessLegalName').fill(d.name);
  if (d.address !== undefined) await addField(page, 'address').fill(d.address);
  if (d.city !== undefined) await addField(page, 'city').fill(d.city);
  if (d.type) await typePill(page, d.type).click();
}

/** Visible validation messages inside the pop-up (the red asterisks are not messages). */
export async function addErrors(page: Page): Promise<string[]> {
  const all = await addDialog(page).locator('.text-danger, .invalid-feedback, small').allInnerTexts();
  return all.map((s) => s.trim()).filter((s) => s.length > 1);
}

/** Touch a field and leave it so its validation message shows. */
export async function touch(page: Page, name: 'businessLegalName' | 'address' | 'city') {
  await addField(page, name).click();
  await addField(page, name).blur();
}

// ---------- Onboarding wizard ----------

export const DRAFT = { address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', currency: 'AED', businessLegalName: 'QA AUTOMATION ENTITY 01', businessRole: process.env.BE_DRAFT_ROLE ?? 'BUYER' };

/**
 * Open the onboarding wizard for a NEW entity without creating anything: the Add New Entity pop-up only stores this draft in the
 * browser session ("newEntityDraft"); nothing reaches UAT until a wizard step is saved. Scripts never save a step unless they say so.
 */
export async function openWizard(page: Page, draft: Record<string, string> = DRAFT) {
  await page.addInitScript((d) => sessionStorage.setItem('newEntityDraft', JSON.stringify(d)), draft);
  await page.goto('/freightForwarders/onBoarding');
  await expect(page.locator('#businessLegalNameInput')).toBeVisible({ timeout: 20000 });
}

/** After the Add New Entity submit the app opens the onboarding wizard by itself (the behaviour the manual suite reports as a defect). Returns whether it did;
 *  if not, the wizard is opened by address so the draft can still be checked. (The draft is consumed by the first wizard load.) */
export async function afterSubmitWizard(page: Page): Promise<boolean> {
  const redirected = await page.waitForURL(/onBoarding/i, { timeout: 8000 }).then(() => true).catch(() => false);
  if (!redirected) await page.goto('/freightForwarders/onBoarding');
  await expect(page.locator('#businessLegalNameInput')).toBeVisible({ timeout: 20000 });
  return redirected;
}

export const wizardField = (page: Page, formcontrolname: string) => page.locator(`[formcontrolname=${formcontrolname}]`).first();
export const saveAndProceed = (page: Page) => page.getByRole('button', { name: /Save and Proceed/ });
export const wizardErrors = async (page: Page): Promise<string[]> => (await page.locator('.text-danger').allInnerTexts()).map((s) => s.trim()).filter((s) => s.length > 1);
export const stepTitles = (page: Page) => page.locator('.timeline-row .title');
export const currentStep = (page: Page) => page.locator('.timeline-row .title.current-title');

// ---------- Test files (in memory; the EICAR string is assembled at run time) ----------

const EICAR = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR' + '-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*';
export const files = {
  pdf: (name = 'se-clean.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF') }),
  png: (name = 'se-clean.png') => ({ name, mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex') }),
  jpg: (name = 'se-clean.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.from('ffd8ffe000104a46494600', 'hex') }),
  exe: (name = 'se-prog.exe') => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.from('MZ binary') }),
  csv: (name = 'se-template.csv') => ({ name, mimeType: 'text/csv', buffer: Buffer.from('invoice_number,amount\nINV-1,100\n') }),
  eicar: (name = 'se-eicar.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.from(EICAR) }),
  corrupt: (name = 'se-corrupt.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.from([0, 1, 2, 3, 255, 254]) }),
  empty: (name = 'se-empty.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.alloc(0) }),
  ofSize: (bytes: number, name = `se-${bytes}.jpg`) => ({ name, mimeType: 'image/jpeg', buffer: Buffer.concat([Buffer.from('ffd8ffe000104a46494600', 'hex'), Buffer.alloc(Math.max(0, bytes - 11), 65)]) }),
};

export type { Locator };

/** Let the real entity list request through, but change the businesses it returns (long names, many rows, empty sections...). Nothing is written anywhere. */
export async function mutateBusinesses(page: Page, change: (rows: any[]) => any[]) {
  await page.route(/\/auth\/users\/businesses\?/, async (route) => {
    const res = await route.fetch();
    const body = await res.json();
    body.data = change(body.data);
    await route.fulfill({ response: res, json: body });
  });
}
