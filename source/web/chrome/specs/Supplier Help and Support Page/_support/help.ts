import type { Browser, BrowserContext, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Supplier Help and Support Page module only. Locators come from
// implementation/plans/locator-maps/Supplier-Help-Support-Elements.md (captured from the live UAT screens).

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.SUPPLIER_EMAIL ?? '';
const PASSWORD = process.env.SUPPLIER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
const ENTITY = process.env.HELP_ENTITY ?? 'PRODUBAI AIRLINES - Dubai';

// UAT rate-limits logins (HTTP 429 after roughly 8 in a few minutes) and its access token lives only ~10 minutes.
// So the run logs in once, caches the session for the run, and logs in again only when the cached one is older than the TTL.
const AUTH_TTL_MS = 8 * 60 * 1000;

type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };

const authFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'auth-supplier-help.json');

/** Sign In -> OTP -> entity selection -> confirm -> Dashboard, in the given page. */
export async function signInToDashboard(page: Page) {
  if (!EMAIL || !PASSWORD) throw new Error('SUPPLIER_EMAIL / SUPPLIER_PASSWORD are not set in .env');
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
  await expect(boxes.first()).toBeVisible();
  for (let i = 0; i < OTP.length; i++) await boxes.nth(i).fill(OTP[i]);
  await page.getByRole('button', { name: /Verify/ }).click();
  await expect(page.getByText('Entity Selection')).toBeVisible();
  await page.getByText(ENTITY).first().click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await expect(page).toHaveURL(/dashboard/);
}

async function login(browser: Browser): Promise<Auth> {
  // If UAT says "Too many requests. Please try again in N seconds", wait that long and try again (twice at most) instead of failing every scenario.
  for (let attempt = 0; ; attempt++) {
    const context = await browser.newContext({ baseURL: BASE });
    const page = await context.newPage();
    try {
      await signInToDashboard(page);
      await page.waitForTimeout(1000);
      const session = await page.evaluate(() => Object.fromEntries(Object.entries(sessionStorage)));
      return { state: await context.storageState(), session, at: Date.now() };
    } catch (e) {
      const wait = String((e as Error).message).match(/try again in (d+) seconds/i);
      if (!wait || attempt >= 2) throw e;
      await new Promise((r) => setTimeout(r, (Number(wait[1]) + 3) * 1000));
    } finally {
      await context.close();
    }
  }
}

export async function getAuth(browser: Browser): Promise<Auth> {
  const file = authFile();
  try {
    const cached = JSON.parse(fs.readFileSync(file, 'utf8')) as Auth;
    if (Date.now() - cached.at < AUTH_TTL_MS) return cached;
  } catch {
    /* no cached session yet */
  }
  const auth = await login(browser);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(auth));
  return auth;
}

/** Keep the session of a login the test did through the UI as the run's cached session (UAT allows one active session per user,
 *  so a second login elsewhere ends the cached one). */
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

/** A context that is already signed in as the Supplier entity (reuses the run's cached session). */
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

// Every spec that imports `test` from here starts with a signed-in page. Specs that need a signed-out or a fresh-login
// page use `browser` directly.
export const test = base.extend({
  context: async ({ browser }, use) => {
    const context = await signedInContext(browser);
    await use(context);
    await context.close();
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
  await expect(topTab(page, 'Support')).toBeVisible();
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
    await expect.poll(async () => {
      if (await page.getByText('Scanning file for malware...').isVisible()) return false;
      const name = await fileNameBox(page).inputValue();
      const error = (await fileError(page).allInnerTexts()).join(' ').trim();
      return name !== '' || error !== '';
    }, { timeout: 20000, message: `upload of ${file.name} never reached a result` }).toBe(true);
    const limited = (await fileError(page).allInnerTexts()).join(' ').match(/Too many requests.*?(d+)s*seconds/i);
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

export const uniqueStamp = (tag: string) => `SHS ${tag} ${Date.now().toString(36)}`.slice(0, 50);

// Tickets cannot be deleted in UAT, so scenarios that only need an existing ticket (status, date, confirmation format) reuse one
// created earlier in the same run instead of raising their own. Scenarios that test raising a ticket always raise a real one.
export type Ticket = { id: string; entity: string; subject: string; message: string; category: string; type: string; file: string; text: string };
const ticketFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'tickets-help.json');
function recordTicket(t: Ticket) {
  const list = readTickets();
  list.push(t);
  fs.mkdirSync(path.dirname(ticketFile()), { recursive: true });
  fs.writeFileSync(ticketFile(), JSON.stringify(list));
}
function readTickets(): Ticket[] {
  try { return JSON.parse(fs.readFileSync(ticketFile(), 'utf8')) as Ticket[]; } catch { return []; }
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
  await page.goto('/airlines/dashboard');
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


// ---------- Test files (built in memory; the EICAR string is assembled at run time so it never sits in the repo as one string) ----------

const EICAR = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR' + '-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*';

export const files = {
  pdf: (name = 'shs-clean.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF') }),
  png: (name = 'shs-clean.png') => ({ name, mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex') }),
  jpg: (name = 'shs-clean.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.from('ffd8ffe000104a46494600', 'hex') }),
  docx: (name = 'shs-doc.docx') => ({ name, mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: Buffer.from('PK fake docx') }),
  exe: (name = 'shs-prog.exe') => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.from('MZ binary') }),
  txt: (name = 'shs-note.txt') => ({ name, mimeType: 'text/plain', buffer: Buffer.from('hello') }),
  eicar: (name = 'shs-eicar.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from(EICAR) }),
  corrupt: (name = 'shs-corrupt.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from([0, 1, 2, 3, 255, 254]) }),
  empty: (name = 'shs-empty.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.alloc(0) }),
  ofSize: (bytes: number, name = `shs-${bytes}.pdf`) => ({ name, mimeType: 'application/pdf', buffer: Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(Math.max(0, bytes - 9), 65)]) }),
};

export const BUSINESS_TYPES = ['Others', 'Bank Account Update', 'Card Update/Card Queries', 'Transaction Error', 'Invoice Related Queries', 'Payment Related Queries', 'Invoices Statement'];
export const TECHNICAL_TYPES = ['Login Issue', 'Application Slowness', 'Application Issue', 'Change in Supplier Admin / Buyer Admin'];
