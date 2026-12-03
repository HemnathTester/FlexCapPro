import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';
import { yopmail, type Mail } from '../../../utils/yopmail';

// Helpers for the Buyer Report Page module (Reports > Invoice Master > Saved Reports, and the Create Schedule Report pop-up).
// Locators come from implementation/plans/locator-maps/Buyer-Report-Page-Elements.md (captured from the live UAT screens).
// UAT facts (see the Supplier modules): login is rate-limited (about 8 logins in a few minutes, then ~10 minutes locked), one active session
// per user, the access token lives ~10-15 minutes. So: log in once per run, cache the session for 8 minutes, wait out a lockout.

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.BUYER_EMAIL ?? '';
const PASSWORD = process.env.BUYER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
export const MAIL_INBOX = EMAIL.split('@')[0] || 'miltonbuyers';
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;
type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const authFile = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local', 'auth-buyer-report.json');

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
  await expect(boxes.first()).toBeVisible();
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
  // Several workers may start together; UAT allows one session per user, so only one logs in and the others reuse its session.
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

// ---------- fixtures: a signed-in page; test reports that are always cleaned up ----------

export const QA_PREFIX = 'QA-AUTO-';
export const uniqueName = (tag = 'R') => `${QA_PREFIX}${tag}-${Date.now().toString(36)}${Math.floor(Math.random() * 99)}`;
export const escapeRegExp = (s: string) => s.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');

export type Qa = { make: (count?: number, o?: { columnsOff?: string[]; raw?: boolean }) => Promise<string[]> };
export const test = base.extend<{ report: { name: string }; qa: Qa }>({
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
  // A saved report created for this test only (name starts with QA-AUTO-). It is unscheduled and deleted afterwards, whatever the test did.
  report: async ({ page }, use) => {
    const name = uniqueName();
    await createReport(page, name);
    try {
      await use({ name });
    } finally {
      await removeReport(page, name).catch(() => undefined);
    }
  },
  // Several saved reports created on demand for one test (names start with QA-AUTO-); every one is unscheduled and deleted afterwards.
  qa: async ({ page }, use) => {
    const names: string[] = [];
    try {
      await use({
        make: async (count = 1, o = {}) => {
          const out: string[] = [];
          for (let i = 0; i < count; i++) {
            const n = uniqueName();
            names.push(n);
            await createReport(page, n, o);
            out.push(n);
          }
          return out;
        },
      });
    } finally {
      for (const n of names) await removeReport(page, n).catch(() => undefined);
    }
  },
});
export { expect };

// ---------- navigation ----------

export const savedTab = (page: Page) => page.getByText('Saved Reports', { exact: true }).first();
export const masterTab = (page: Page) => page.getByText('Invoice Master', { exact: true }).first();

export async function openReports(page: Page) {
  await page.goto('/freightForwarders/report');
  await expect(masterTab(page)).toBeVisible({ timeout: 30000 });
}

/** Open Reports and its Saved Reports tab; both panels (Scheduled Reports on the left, Saved Reports on the right) are ready. */
export async function openSaved(page: Page) {
  await openReports(page);
  await savedTab(page).click();
  await expect(page.locator('.report-header-controls')).toHaveCount(2, { timeout: 20000 });
  await page.waitForTimeout(1500);
}

// ---------- the two panels ----------

export type Panel = 'scheduled' | 'saved';
const idx = (p: Panel) => (p === 'scheduled' ? 0 : 1);
export const cardsOf = (page: Page, p: Panel): Locator => page.locator('.report-list-container').nth(idx(p)).locator('.report-card');
export const controlsOf = (page: Page, p: Panel): Locator => page.locator('.report-header-controls').nth(idx(p));
export const selectAllBox = (page: Page, p: Panel): Locator => controlsOf(page, p).locator('.p-checkbox-box');
export const bulkAction = (page: Page, p: Panel): Locator => controlsOf(page, p).locator('.bulk-action-dropdown');
/** The options of a panel's Bulk Action menu (Saved: Delete, Schedule. Scheduled: Unschedule Selected (n)). */
export const bulkItems = (page: Page, p: Panel): Locator => controlsOf(page, p).locator('ul.dropdown-menu .dropdown-item');
export const card = (page: Page, name: string): Locator =>
  page.locator('.report-card').filter({ has: page.locator('.report-card-title', { hasText: new RegExp(`^\\s*${escapeRegExp(name)}\\s*$`) }) }).first();
export const cardCheck = (c: Locator): Locator => c.locator('.report-title-section > div').first();
export const isChecked = async (c: Locator) => /pi-check-square/.test((await c.locator('.report-title-section i').first().getAttribute('class')) ?? '');
export const titlesIn = async (page: Page, p: Panel) => (await cardsOf(page, p).locator('.report-card-title').allInnerTexts()).map((s) => s.trim());
export const iconsOf = async (c: Locator) => c.locator('.report-card-actions i').evaluateAll((els) => els.map((e) => (e as HTMLElement).title).filter(Boolean));
export const expandIcon = (c: Locator): Locator => c.locator('.report-card-actions i.pi-chevron-down, .report-card-actions i.pi-chevron-up').first();

/** Open a card's preview and wait for its table headings (a freshly opened preview takes a few seconds to fill). */
export async function openPreview(c: Locator) {
  await expandIcon(c).click();
  await expect(c.locator('th').first()).toBeVisible({ timeout: 30000 });
}

/** Any message the page shows after an action. */
export async function messages(page: Page): Promise<string[]> {
  return (await page.locator('.success-dialog-new, .swal2-popup, .p-toast-message, [role=alert]').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

/** Text of the message that the page shows after an action (a dialog that closes by itself after a few seconds). */
export async function popupText(page: Page, timeout = 8000): Promise<string> {
  const box = page.locator('.success-dialog-new, .swal2-popup').first();
  await box.waitFor({ state: 'visible', timeout });
  return ((await box.innerText()) ?? '').replace(/\s+/g, ' ').trim();
}

// ---------- Save Report (Invoice Master) ----------

export const saveDialog = (page: Page): Locator => page.locator('.p-dialog').filter({ hasText: 'Save Report' }).last();
export const DEFAULT_COLUMN_OFF = 'Threshold Deviation Days';

/** In the Invoice Master, take the given columns out of the view (Add or Remove Column list). */
export async function removeColumns(page: Page, names: string[]) {
  await page.getByRole('button', { name: /Add or Remove Column/ }).click();
  const menu = page.locator('.dropdown-menu.show').last();
  await expect(menu).toBeVisible();
  for (const n of names) await menu.locator('label').filter({ hasText: new RegExp(`^\\s*${escapeRegExp(n)}\\s*$`) }).click();
  await page.keyboard.press('Escape');
  await page.mouse.click(700, 120);
  await page.waitForTimeout(500);
}

/**
 * Save the Invoice Master view as a report called `name`. Live fact: a report saved without touching the columns has an EMPTY preview
 * (no column list is saved), so by default one column is taken out first; `raw: true` saves the untouched view (BR-SAVE-xx).
 */
export async function createReport(page: Page, name: string, o: { columnsOff?: string[]; raw?: boolean } = {}) {
  await openReports(page);
  await expect(page.locator('table th').first()).toBeVisible({ timeout: 25000 });
  if (!o.raw) await removeColumns(page, o.columnsOff ?? [DEFAULT_COLUMN_OFF]);
  await page.getByRole('button', { name: 'Save Report' }).first().click();
  const dlg = saveDialog(page);
  await dlg.getByPlaceholder('Enter Report Name').fill(name);
  await dlg.getByRole('button', { name: 'Save Report' }).click();
  await expect(dlg).toHaveCount(0, { timeout: 15000 });
  await page.waitForTimeout(1500);
}

// ---------- Create Schedule Report pop-up ----------

export const scheduleDialog = (page: Page): Locator => page.locator('.schedule-dialog-new').last();
/** The "Delete Report?" confirmation (a dialog, not a message box). */
export const deleteDialog = (page: Page): Locator => page.locator('[role=dialog], .p-dialog').filter({ hasText: 'Delete Report?' }).last();
export const freqPill = (d: Locator, f: 'Daily' | 'Weekly' | 'Monthly'): Locator => d.locator('.pill-option-new').filter({ hasText: new RegExp(`^\\s*${f}\\s*$`) });
export const formatPill = (d: Locator, f: '.pdf' | '.xlsx' | '.csv'): Locator => d.locator('.attachment-option-new').filter({ hasText: new RegExp(`^\\s*${escapeRegExp(f)}\\s*$`) });
export const nameInput = (d: Locator): Locator => d.getByPlaceholder('Report Name*');
export const messageBox = (d: Locator): Locator => d.locator('textarea');
export const timeInput = (d: Locator): Locator => d.locator('input').first();
export const submitSchedule = (d: Locator): Locator => d.locator('.btn-schedule-new');
export const cancelSchedule = (d: Locator): Locator => d.locator('.btn-cancel-new');

export async function openSchedule(page: Page, name: string): Promise<Locator> {
  await card(page, name).locator('i[title="Schedule"]').click();
  const d = scheduleDialog(page);
  await expect(d).toBeVisible();
  return d;
}

// ---------- the clock pop-up of Schedule Time ----------

/**
 * Choose a time with the clock pop-up (hour, then minute, then AM / PM, then OK). The clock turns a click into a time by its ANGLE on the face,
 * so the click is made at the right angle (a click on the number's text lands in the wrong place while the face is still turning).
 */
export async function setTime(page: Page, d: Locator, hour12: number, minute: number, period: 'AM' | 'PM') {
  await d.locator('.ngx-material-timepicker-toggle').click();
  const clickOn = async (face: Locator, deg: number, radiusFactor: number) => {
    await expect(face).toBeVisible();
    await page.waitForTimeout(800);
    const b = (await face.boundingBox())!;
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2, r = (b.width / 2) * radiusFactor;
    await page.mouse.click(cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180));
  };
  await clickOn(page.locator('ngx-material-timepicker-12-hours-face .clock-face').first(), (hour12 % 12) * 30 + 3, 0.78); // +3 degrees: a click exactly on 9 o'clock is read as 3
  await clickOn(page.locator('ngx-material-timepicker-minutes-face .clock-face').first(), minute * 6 + 1, 0.78);
  await page.locator('.timepicker-period__btn', { hasText: period }).click();
  await page.locator('.timepicker-button', { hasText: /^\s*ok\s*$/i }).click();
  await page.waitForTimeout(500);
}

export const clockCancel = (page: Page): Locator => page.locator('.timepicker-button', { hasText: /^\s*cancel\s*$/i });

/** "9:30 AM" style text shown in the Schedule Time box. */
export const timeText = async (d: Locator) => (await timeInput(d).inputValue()).trim();

// ---------- scheduling in one call, local answers ----------

export type ScheduleOpts = { freq?: 'Daily' | 'Weekly' | 'Monthly'; time?: { h: number; m: number; ap: 'AM' | 'PM' }; headline?: string; message?: string; format?: '.pdf' | '.xlsx' | '.csv' };

/** Open the Schedule pop-up of report `name`, fill it as given and press Schedule Report. Returns the request body that was sent. */
export async function scheduleReport(page: Page, name: string, o: ScheduleOpts = {}): Promise<{ status?: number; body: any }> {
  await openSaved(page);
  const d = await openSchedule(page, name);
  if (o.freq) await freqPill(d, o.freq).click();
  if (o.time) await setTime(page, d, o.time.h, o.time.m, o.time.ap);
  if (o.format) await formatPill(d, o.format).click();
  if (o.headline !== undefined) await nameInput(d).fill(o.headline);
  if (o.message !== undefined) await messageBox(d).fill(o.message);
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()) && r.request().method() === 'POST', { timeout: 20000 }).catch(() => null);
  await submitSchedule(d).click();
  const res = await wait;
  await page.waitForTimeout(2500);
  return { status: res?.status(), body: res ? JSON.parse(res.request().postData() ?? '{}') : {} };
}

/** Let the real report list through but change what the page receives (empty list, 60 reports...). Nothing is written. */
export async function mutateReports(page: Page, change: (rows: any[]) => any[]) {
  await page.route(/\/auth\/report\/all-by-me\//, async (route) => {
    const res = await route.fetch().catch(() => null);
    if (!res) return; // the test ended while the request was still running
    const body = await res.json();
    if (Array.isArray(body)) await route.fulfill({ response: res, json: change(body) }).catch(() => undefined);
    else {
      body.data = change(Array.isArray(body.data) ? body.data : []);
      await route.fulfill({ response: res, json: body }).catch(() => undefined);
    }
  });
}

/** The time `minutes` from now as a clock reading (12-hour) in the given timezone (default: this computer's). */
export function hmAhead(minutes: number, tz?: string): { h: number; m: number; ap: 'AM' | 'PM' } {
  const p = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true, timeZone: tz }).formatToParts(new Date(Date.now() + minutes * 60000));
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  return { h: Number(g('hour')), m: Number(g('minute')), ap: g('dayPeriod').toUpperCase() as 'AM' | 'PM' };
}

// ---------- clean-up ----------

export async function removeReport(page: Page, name: string) {
  await openSaved(page);
  const c = card(page, name);
  if (!(await c.count())) return;
  if (await c.locator('i[title="Unschedule"]').count()) {
    await c.locator('i[title="Unschedule"]').click();
    await page.waitForTimeout(2000);
  }
  const c2 = card(page, name);
  if (!(await c2.count())) return;
  await c2.locator('i[title="Delete"]').click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await page.waitForTimeout(1500);
}

/** Remove every report whose name starts with QA-AUTO- (left behind by a run that crashed). */
export async function sweepQaReports(page: Page) {
  await openSaved(page);
  for (let guard = 0; guard < 30; guard++) {
    const left = page.locator('.report-card').filter({ has: page.locator('.report-card-title', { hasText: QA_PREFIX }) });
    if ((await left.count()) === 0) return;
    const name = ((await left.first().locator('.report-card-title').innerText()) ?? '').trim();
    await removeReport(page, name);
    await openSaved(page);
  }
}

// ---------- real e-mail checks (yopmail) ----------
// Verified 2026-10-16: the server reads Schedule Time as UTC (a report set for 10:10 was generated at 10:10 UTC), the mail comes from noreply@flexcappro.com with the subject
// "<saved report name> - Scheduled Report" and the attachment ScheduledReport_<yyyymmdd>_<hhmmss>.<ext>; the body names the Report Name typed in the pop-up.

/** The clock reading `minutes` ahead in UTC, and the exact moment (ms) that minute begins. */
export function utcAhead(minutes: number) {
  const t = new Date(Date.now() + minutes * 60000);
  const hm12 = hmAhead(minutes, 'UTC');
  return { ...hm12, epoch: Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes()) };
}

// yopmail hides the last characters of a subject in its inbox list ("QA-AUTO-R-mvawtnbx** - Scheduled Report"), so only the start of the name is matched.
export const mailSubjectOf = (name: string) => new RegExp(escapeRegExp(name.slice(0, -3)) + '.*Scheduled Report');

/** Schedule report `name` a few minutes ahead (UTC clock) and remember what was already in the inbox. */
export async function scheduleForMail(page: Page, browser: Browser, name: string, o: ScheduleOpts & { minutes?: number } = {}) {
  const known = await yopmail.snapshot(browser, MAIL_INBOX);
  const target = utcAhead(o.minutes ?? 3);
  const r = await scheduleReport(page, name, { headline: `Mail ${name}`, ...o, time: { h: target.h, m: target.m, ap: target.ap } });
  return { known, target, r };
}

export type ScheduledMail = Mail & { arrivedAt: number; stamp?: number; file?: string };
/** Wait for the scheduled-report mail of report `name` (a new one, not in `known`). Reads the attachment name and the UTC time in it. */
export async function waitForScheduledMail(browser: Browser, name: string, known: Set<string>, minutes = 3, o: { attachments?: boolean } = {}): Promise<ScheduledMail> {
  const mail = await yopmail.waitForNew(browser, MAIL_INBOX, { subject: mailSubjectOf(name), known, timeoutMs: (minutes + 7) * 60000, attachments: o.attachments });
  const m = mail.text.match(/ScheduledReport_(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})\.(\w+)/);
  return { ...mail, arrivedAt: Date.now(), stamp: m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : undefined, file: m?.[0] };
}

/** Download an attachment link from the mail (best effort) and return its first bytes as text and its length. */
export async function attachmentHead(browser: Browser, link: string): Promise<{ ok: boolean; status: number; head: string; length: number }> {
  const ctx = await browser.newContext();
  try {
    const res = await ctx.request.get(link, { timeout: 30000 });
    const buf = await res.body();
    return { ok: res.ok(), status: res.status(), head: buf.subarray(0, 400).toString('latin1'), length: buf.length };
  } catch {
    return { ok: false, status: 0, head: '', length: 0 };
  } finally {
    await ctx.close();
  }
}

// ---------- Invoice Master tab (verified live 2026-10-17) ----------
// Business Name search filters as you type; Invoice Status is a multi-select (ng-select, options are drawn at page level); the table has 19 columns,
// a page-size box (10/20/50/100) and four buttons in the order first, previous, next, last. A search with no match removes the whole table and shows "No Invoices Found".

export const PAYMENT_STATUS = 'Payment Status';
export const showingLabel = (page: Page): Locator => page.getByText(/Showing \d+ to \d+ of \d+/).first();
export async function showing(page: Page): Promise<{ from: number; to: number; total: number }> {
  const m = (await showingLabel(page).innerText()).match(/Showing (\d+) to (\d+) of (\d+)/);
  return { from: Number(m?.[1]), to: Number(m?.[2]), total: Number(m?.[3]) };
}
export const searchBox = (page: Page): Locator => page.getByPlaceholder('Enter Business Name');
export async function searchFor(page: Page, text: string) {
  await searchBox(page).fill(text);
  await page.waitForTimeout(2200);
}
export const statusSelect = (page: Page): Locator => page.locator('ng-select[placeholder="Select Invoice Status"]');
export const currencySelect = (page: Page): Locator => page.locator('ng-select[placeholder="Select Currency"]');
export const optionList = (page: Page): Locator => page.locator('ng-dropdown-panel .ng-option');
export async function openSelect(page: Page, sel: Locator) {
  await sel.locator('.ng-select-container').click();
  await expect(optionList(page).first()).toBeVisible({ timeout: 8000 });
}
export async function pickStatus(page: Page, name: string) {
  await openSelect(page, statusSelect(page));
  await optionList(page).filter({ hasText: new RegExp(`^\s*${escapeRegExp(name)}\s*$`) }).first().click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(2200);
}
export async function columnValues(page: Page, header: string): Promise<string[]> {
  const heads = (await page.locator('table th').allInnerTexts()).map((h) => h.trim());
  const i = heads.indexOf(header);
  return page.locator('table tbody tr').evaluateAll((trs, col) => trs.map((t) => ((t.querySelectorAll('td')[col] as HTMLElement | undefined)?.innerText ?? '').trim()), i);
}
export const pageNav = (page: Page): Locator => page.locator('.page-nav-btn'); // 0 first, 1 previous, 2 next, 3 last
export const pageSize = (page: Page): Locator => page.locator('select.page-size-select');
export const emptyState = (page: Page): Locator => page.getByText('No Invoices Found');
export const columnMenu = (page: Page): Locator => page.locator('.custom-dropdown.show');
export async function openColumnMenu(page: Page) {
  await page.getByRole('button', { name: /Add or Remove Column/ }).click();
  await expect(columnMenu(page)).toBeVisible();
}
export async function closeMenus(page: Page) {
  await page.keyboard.press('Escape');
  await page.mouse.click(700, 120);
  await page.waitForTimeout(500);
}
export async function openInvoiceMaster(page: Page) {
  await openReports(page);
  await expect(page.locator('table th').first()).toBeVisible({ timeout: 25000 });
  await expect(showingLabel(page)).toBeVisible();
}
