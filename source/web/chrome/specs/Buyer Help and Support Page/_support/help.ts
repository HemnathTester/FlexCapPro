import type { Browser, BrowserContext, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Buyer Help and Support Page module only (Help in the Buyer side menu: FAQ, Terms & Conditions, Support > Raise Query / Query Status).
// Adapted from the Supplier Help and Support Page helper: same screens, Buyer login, no entity picker after login.
// Locators come from implementation/plans/locator-maps/Buyer-Help-Support-Elements.md (captured from the live UAT screens, 2026-10-21).
// UAT facts: login is rate-limited (about 8 logins in a few minutes, then ~10 minutes locked), one active session per user, the access token
// lives ~15 minutes, the malware scan call is rate-limited, and a TICKET CANNOT BE DELETED: only a few scripts raise a real one.

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.BUYER_EMAIL ?? '';
const PASSWORD = process.env.BUYER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;
export const BUYER_HOME = '/freightForwarders/dashboard';
export const ENTITY_NAME = process.env.HELP_BUYER_ENTITY ?? 'MILTON BUYERS';

type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const runDir = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local');
const authFile = () => path.join(runDir(), 'auth-buyer-help.json');

/** Sign In -> OTP -> (entity picker if one is shown) -> Dashboard, in the given page. */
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
    throw new Error(`UAT login is rate-limited (${body?.message ?? '429'}). Wait for the period to pass and re-run; the suite logs in only once per run.`);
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
  // If UAT says "Too many requests. Please try again in N seconds", wait that long and try again (twice at most).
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

/** Keep the session of a login the test did through the UI as the run's cached session (a second login elsewhere ends the cached one). */
export async function saveAuthFrom(context: BrowserContext, page: Page) {
  const session = await page.evaluate(() => Object.fromEntries(Object.entries(sessionStorage)));
  const auth: Auth = { state: await context.storageState(), session, at: Date.now() };
  fs.mkdirSync(path.dirname(authFile()), { recursive: true });
  fs.writeFileSync(authFile(), JSON.stringify(auth));
}

/** Forget the cached session (after a test logged out or logged in elsewhere); the next test logs in again. */
export function clearAuthCache() {
  fs.rmSync(authFile(), { force: true });
}

/** A context that is already signed in as the Buyer (reuses the run's cached session). */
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

// Every spec that imports `test` from here starts with a signed-in page. Specs that need a signed-out or a fresh-login page use `browser` directly.
export const test = base.extend({
  context: async ({ browser }, use) => {
    const context = await signedInContext(browser);
    await use(context);
    await context.close();
  },
  // A page that lands on the login page means the saved login ended: forget it so the next test signs in again, and note the time.
  page: async ({ page }, use, testInfo) => {
    page.on('framenavigated', (frame) => {
      if (frame !== page.mainFrame()) return;
      const u = new URL(frame.url());
      if (!/^\/(login|signin)\/?$/.test(u.pathname)) return;
      clearAuthCache();
      try {
        fs.appendFileSync(path.join(runDir(), 'session-lost.log'), `${new Date().toISOString()}  ${testInfo.title.split(' ')[0]}  ${frame.url()}\n`);
      } catch {
        /* the note is only a help */
      }
    });
    await use(page);
  },
});
export { expect };

// ---------- Help page actions ----------

export const topTab = (page: Page, name: 'FAQ' | 'Terms & Conditions' | 'Support') => page.locator('a.nav-link').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
export const subTab = (page: Page, name: 'Raise Query' | 'Query Status') => page.locator('button.support-pill-btn').filter({ hasText: name });
export const faqQuestions = (page: Page) => page.locator('button.accordion-button');
export const subjectBox = (page: Page) => page.locator('#subject');
export const queryBox = (page: Page) => page.locator('textarea[name=message]');
export const sendButton = (page: Page) => page.locator('button.btn-send-request');
export const typeDropdown = (page: Page) => page.locator('button.pill-btn');
export const fileInput = (page: Page) => page.locator('input[type=file]');
export const fileNameBox = (page: Page) => page.locator('.custom-file-input-wrapper input[type=text]');
export const removeFileIcon = (page: Page) => page.locator('.plus-icon-circle i.bi-x');
export const fileError = (page: Page) => page.locator('div.text-danger');
export const successPopup = (page: Page) => page.locator('.swal2-popup');
export const gridRows = (page: Page) => page.locator('.table-row');

export async function openHelp(page: Page) {
  await page.goto('/help');
  await expect(topTab(page, 'Support')).toBeVisible({ timeout: 30000 });
}

export async function openSupport(page: Page, sub: 'Raise Query' | 'Query Status') {
  await openHelp(page);
  await topTab(page, 'Support').click();
  await subTab(page, sub).click();
  if (sub === 'Raise Query') await expect(subjectBox(page)).toBeVisible();
  else {
    await expect(page.getByText('Your Queries')).toBeVisible();
    await expect(gridRows(page).first(), 'tickets load').toBeVisible({ timeout: 20000 });
  }
}

export async function chooseCategory(page: Page, category: 'Business Query' | 'Technical Query') {
  await page.locator('button.nav-link_').filter({ hasText: category }).click();
}

export async function dropdownOptions(page: Page): Promise<string[]> {
  await typeDropdown(page).click();
  const items = page.locator('.dropdown-menu.show .dropdown-item');
  await expect(items.first()).toBeVisible();
  const list = (await items.allInnerTexts()).map((s) => s.trim());
  await typeDropdown(page).click();
  return list;
}

export async function chooseType(page: Page, type: string) {
  await typeDropdown(page).click();
  await page.locator('.dropdown-menu.show .dropdown-item').filter({ hasText: new RegExp(`^\\s*${type.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\s*$`) }).click();
}

export const counters = async (page: Page) => (await page.locator('body').innerText()).match(/\d+\/\d+ characters/g) ?? [];

/** Attach a file and wait for the scan to finish (the file name shows, or an error line appears). */
// UAT rate-limits the malware-scan call ("Too many requests. Please try again in N seconds."). The helper waits that long and
// attaches again, so uploads never fail the suite for pacing reasons.
export async function attach(page: Page, file: { name: string; mimeType: string; buffer: Buffer }) {
  for (let attempt = 0; attempt < 4; attempt++) {
    // Files stopped by the page itself (size, empty) never reach the scan service, so a missing response is normal.
    const scanned = page.waitForResponse((r) => /scan-for-malware/.test(r.url()), { timeout: 3000 }).catch(() => null);
    await fileInput(page).setInputFiles(file);
    await scanned;
    await page.waitForTimeout(300);
    // The outcome is final once the scanning label is gone and either the file name or an error line is showing.
    await expect
      .poll(
        async () => {
          if (await page.getByText('Scanning file for malware...').isVisible()) return false;
          const name = await fileNameBox(page).inputValue();
          const error = (await fileError(page).allInnerTexts()).join(' ').trim();
          return name !== '' || error !== '';
        },
        { timeout: 20000, message: `upload of ${file.name} never reached a result` },
      )
      .toBe(true);
    const limited = (await fileError(page).allInnerTexts()).join(' ').match(/Too many requests.*?(\d+)\s*seconds/i);
    if (!limited) return;
    await page.waitForTimeout((Number(limited[1]) + 2) * 1000);
  }
  throw new Error(`Upload of ${file.name} is still rate-limited after waiting`);
}

export async function fillQuery(page: Page, subject: string, message: string) {
  await subjectBox(page).fill(subject);
  await queryBox(page).fill(message);
}

/** Count the ticket-raise calls the page makes while `fn` runs (the real API is never reached when `block` is set). */
export async function ticketCalls(page: Page, fn: () => Promise<void>, opts: { block?: boolean } = {}): Promise<number> {
  let n = 0;
  const pattern = '**/auth/ticket/raise';
  if (opts.block) await page.route(pattern, (route) => { n++; return route.abort(); });
  else page.on('request', (r) => { if (/\/auth\/ticket\/raise$/.test(r.url()) && r.method() === 'POST') n++; });
  await fn();
  if (opts.block) await page.unroute(pattern);
  return n;
}

export const uniqueStamp = (tag: string) => `BHS ${tag} ${Date.now().toString(36)}`.slice(0, 50);

// Tickets cannot be deleted in UAT, so scenarios that only need an existing ticket (status, date, confirmation format) reuse one
// created earlier in the same run instead of raising their own. Scenarios that test raising a ticket always raise a real one.
export type Ticket = { id: string; entity: string; subject: string; message: string; category: string; type: string; file: string; text: string };
const ticketFile = () => path.join(runDir(), 'tickets-buyer-help.json');
function recordTicket(t: Ticket) {
  const list = readTickets();
  list.push(t);
  fs.mkdirSync(path.dirname(ticketFile()), { recursive: true });
  fs.writeFileSync(ticketFile(), JSON.stringify(list));
}
function readTickets(): Ticket[] {
  try {
    return JSON.parse(fs.readFileSync(ticketFile(), 'utf8')) as Ticket[];
  } catch {
    return [];
  }
}

/** Raise a ticket with a file attached, return what the confirmation shows. The confirmation pop-up is left open for the caller. */
export async function raiseTicket(page: Page, o: { category: 'Business Query' | 'Technical Query'; type: string; subject: string; message: string; file: ReturnType<typeof files.pdf> }) {
  await chooseCategory(page, o.category);
  await chooseType(page, o.type);
  await fillQuery(page, o.subject, o.message);
  await attach(page, o.file);
  await sendButton(page).click();
  await expect(successPopup(page)).toContainText(/successfully raised/i);
  const text = (await successPopup(page).innerText()).replace(/\s+/g, ' ');
  const m = text.match(/Ticket with ID:\s*([A-Z0-9]+)\s+successfully raised by\s+(.+?)\s*(OK|Ok|Close)?$/i);
  if (!m) throw new Error(`Unexpected confirmation text: ${text}`);
  const ticket: Ticket = { id: m[1], entity: m[2].trim(), subject: o.subject, message: o.message, category: o.category, type: o.type, file: o.file.name, text: `Ticket with ID: ${m[1]} successfully raised by ${m[2].trim()}` };
  recordTicket(ticket);
  return ticket;
}

/** A ticket created earlier in this run, or a new one if none exists yet (one ticket per run at most from here). */
export async function ensureTicket(page: Page): Promise<Ticket> {
  const existing = readTickets().at(-1);
  if (existing) return existing;
  await openSupport(page, 'Raise Query');
  const subject = uniqueStamp('SHARED');
  const ticket = await raiseTicket(page, { category: 'Business Query', type: 'Invoice Related Queries', subject, message: `Automated shared ticket ${subject}`, file: files.pdf() });
  await page.locator('.swal2-confirm').click();
  return ticket;
}

/** Row of the Query Status grid for a ticket subject, as trimmed cell texts. */
export async function ticketRow(page: Page, subject: string) {
  const row = gridRows(page).filter({ hasText: subject });
  await expect(row).toHaveCount(1);
  const cells = (await row.locator('.table-cell').allInnerTexts()).map((c) => c.trim());
  return { row, cells, number: Number(cells[0]), subject: cells[2], date: cells[3], status: cells[4], remarks: cells[5], expected: cells[6] };
}

/** From the Dashboard (already signed in) open Help through the sidebar, as a user would. */
export async function dashboardToHelp(page: Page) {
  await page.goto(BUYER_HOME);
  await expect(page.locator('aside').getByText('Help', { exact: true })).toBeVisible();
  await page.locator('aside').getByText('Help', { exact: true }).click();
  await expect(page).toHaveURL(/\/help$/);
}

/** Make the malware scan take about `ms` so the "Scanning file for malware..." state can be observed. */
export async function slowScan(page: Page, ms = 1500) {
  await page.route('**/auth/documents/scan-for-malware', async (route) => {
    await new Promise((r) => setTimeout(r, ms));
    await route.continue();
  });
}

/** Capture the body of the ticket request without letting it reach the server (no ticket is created). */
export async function captureTicketRequest(page: Page, fn: () => Promise<void>): Promise<string | null> {
  let body: string | null = null;
  await page.route('**/auth/ticket/raise', (route) => { body = route.request().postData(); return route.abort(); });
  await fn();
  await page.waitForTimeout(1500);
  await page.unroute('**/auth/ticket/raise');
  return body;
}

/** Answer the ticket list request with no tickets (a buyer who never raised one). Nothing is written. */
export async function answerNoTickets(page: Page) {
  await page.route(/\/auth\/ticket\/raised-by\/me/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'ok', data: [] }) }));
}

// ---------- Test files (built in memory; the EICAR string is assembled at run time so it never sits in the repo as one string) ----------

const EICAR = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR' + '-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*';

export const files = {
  pdf: (name = 'bhs-clean.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF') }),
  png: (name = 'bhs-clean.png') => ({ name, mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex') }),
  jpg: (name = 'bhs-clean.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.from('ffd8ffe000104a46494600', 'hex') }),
  docx: (name = 'bhs-doc.docx') => ({ name, mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: Buffer.from('PK fake docx') }),
  exe: (name = 'bhs-prog.exe') => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.from('MZ binary') }),
  txt: (name = 'bhs-note.txt') => ({ name, mimeType: 'text/plain', buffer: Buffer.from('hello') }),
  eicar: (name = 'bhs-eicar.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from(EICAR) }),
  corrupt: (name = 'bhs-corrupt.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from([0, 1, 2, 3, 255, 254]) }),
  empty: (name = 'bhs-empty.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.alloc(0) }),
  ofSize: (bytes: number, name = `bhs-${bytes}.pdf`) => ({ name, mimeType: 'application/pdf', buffer: Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(Math.max(0, bytes - 9), 65)]) }),
};

export const BUSINESS_TYPES = ['Others', 'Bank Account Update', 'Card Update/Card Queries', 'Transaction Error', 'Invoice Related Queries', 'Payment Related Queries', 'Invoices Statement'];
export const TECHNICAL_TYPES = ['Login Issue', 'Application Slowness', 'Application Issue', 'Change in Supplier Admin / Buyer Admin'];
