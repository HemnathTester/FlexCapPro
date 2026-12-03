import type { Browser, BrowserContext, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the In-App Notification module only (the bell in the header of the Buyer and the Supplier portal).
// Locators and API facts come from implementation/plans/locator-maps/In-App-Notification-Elements.md (live UAT screens + the front-end code, 2026-11-03).
// RULE FOR THIS MODULE: nothing here changes UAT data. The "mark as read" call is ALWAYS answered locally (see makeTest below), because a read flag cannot be undone.
// UAT facts: login is rate-limited, one active session per user (one login per role per run is cached), the list is polled every ~12 s.

export type Role = 'buyer' | 'supplier';
const BASE = process.env.BASE_URL ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;
export const HOME: Record<Role, string> = { buyer: '/freightForwarders/dashboard', supplier: '/airlines/dashboard' };
const CRED = (role: Role) => (role === 'buyer' ? [process.env.BUYER_EMAIL, process.env.BUYER_PASSWORD] : [process.env.SUPPLIER_EMAIL, process.env.SUPPLIER_PASSWORD]);
const SUPPLIER_ENTITY = process.env.HELP_ENTITY ?? 'PRODUBAI AIRLINES - Dubai';

type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const runDir = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local');
const authFile = (role: Role) => path.join(runDir(), `auth-notif-${role}.json`);

export async function signInToDashboard(page: Page, role: Role) {
  const [email, password] = CRED(role);
  if (!email || !password) throw new Error(`${role.toUpperCase()}_EMAIL / ${role.toUpperCase()}_PASSWORD are not set in .env`);
  await page.goto('/signin');
  await page.locator('#emailInput').fill(email);
  await page.locator('#passwordInput').fill(password);
  const loginCall = page.waitForResponse((r) => /\/auth\/users\/login$/.test(r.url()) && r.request().method() === 'POST');
  await page.locator('button[type=submit]', { hasText: 'Login' }).click();
  const res = await loginCall;
  if (res.status() === 429) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`UAT login is rate-limited (${body?.message ?? '429'}). Wait and re-run.`);
  }
  const boxes = page.locator('input[type=tel]');
  await expect(boxes.first()).toBeVisible({ timeout: 20000 });
  for (let i = 0; i < OTP.length; i++) await boxes.nth(i).fill(OTP[i]);
  await page.getByRole('button', { name: /Verify/ }).click();
  await expect(page.getByText('Entity Selection')).toBeVisible({ timeout: 30000 });
  if (role === 'buyer') await page.locator('.entity-item', { hasText: 'DUBAI' }).first().click();
  else await page.getByText(SUPPLIER_ENTITY).first().click();
  const yes = page.getByRole('button', { name: 'Yes' });
  if (await yes.count()) await yes.click();
  await page.waitForURL(/dashboard/, { timeout: 30000 });
}

async function login(browser: Browser, role: Role): Promise<Auth> {
  for (let attempt = 0; ; attempt++) {
    const context = await browser.newContext({ baseURL: BASE });
    const page = await context.newPage();
    try {
      await signInToDashboard(page, role);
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

export async function getAuth(browser: Browser, role: Role): Promise<Auth> {
  const file = authFile(role);
  const fresh = (): Auth | null => {
    try {
      const cached = JSON.parse(fs.readFileSync(file, 'utf8')) as Auth;
      if (Date.now() - cached.at < AUTH_TTL_MS) return cached;
    } catch {
      /* none yet */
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
        /* gone */
      }
      continue;
    }
    try {
      const auth = await login(browser, role);
      fs.writeFileSync(file, JSON.stringify(auth));
      return auth;
    } finally {
      fs.rmSync(lock, { force: true });
    }
  }
  throw new Error('could not get a login (another worker kept the lock)');
}

export function clearAuthCache(role: Role) {
  fs.rmSync(authFile(role), { force: true });
}

export async function signedInContext(browser: Browser, role: Role, viewport = { width: 1440, height: 900 }): Promise<BrowserContext> {
  const auth = await getAuth(browser, role);
  const context = await browser.newContext({ baseURL: BASE, storageState: auth.state, viewport });
  await context.addInitScript(
    (d) => {
      if (location.origin === d.origin) for (const [k, v] of Object.entries(d.data)) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, v);
    },
    { origin: new URL(BASE).origin, data: auth.session },
  );
  return context;
}

// ---------- "mark as read" is always answered locally ----------
const marks = new WeakMap<Page, Record<string, unknown>[]>();
export const markCalls = (page: Page) => marks.get(page) ?? [];
export async function answerMarkAsRead(page: Page, status: 'ok' | 'fail' = 'ok') {
  const list: Record<string, unknown>[] = marks.get(page) ?? [];
  marks.set(page, list);
  await page.unroute('**/auth/notification/mark-notification-as-read').catch(() => undefined);
  await page.route('**/auth/notification/mark-notification-as-read', async (route) => {
    try {
      list.push(JSON.parse(route.request().postData() ?? '{}'));
    } catch {
      list.push({});
    }
    if (status === 'fail') return route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'Internal error' }) });
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'Notification marked as read' }) });
  });
}

export function makeTest(role: Role) {
  return base.extend({
    context: async ({ browser }, use) => {
      const context = await signedInContext(browser, role);
      await use(context);
      await context.close();
    },
    page: async ({ page }, use, testInfo) => {
      await answerMarkAsRead(page);
      page.on('framenavigated', (frame) => {
        if (frame !== page.mainFrame()) return;
        if (!/^\/(login|signin)\/?$/.test(new URL(frame.url()).pathname)) return;
        clearAuthCache(role);
        try {
          fs.appendFileSync(path.join(runDir(), 'session-lost.log'), `${new Date().toISOString()}  ${testInfo.title.split(' ')[0]}  ${frame.url()}\n`);
        } catch {
          /* note only */
        }
      });
      await use(page);
    },
  });
}
export const buyerTest = makeTest('buyer');
export const supplierTest = makeTest('supplier');
export { expect, base as plainTest };

// ---------- notification data ----------
export type Note = { id: number; notificationTemplateId: number; notificationMessage: string; createdDateTime: string; updatedDateTime: string; userId: number; businessAdminId: null; messageViewed: boolean; businessId: number; audienceCode: string };
export type ListBody = { code: number; status: string; message: string; data: { totalNotification: number; notificationUnread: number; notificationRead: number; notifications: Note[]; totalPages?: number } };

let seq = 900000;
export function note(message: string, o: Partial<Note> = {}): Note {
  const id = o.id ?? ++seq;
  const t = o.createdDateTime ?? new Date(Date.now() - (seq % 1000) * 1000).toISOString().replace('Z', '');
  return { id, notificationTemplateId: 59, notificationMessage: message, createdDateTime: t, updatedDateTime: t, userId: 1, businessAdminId: null, messageViewed: false, businessId: 1, audienceCode: 'RECIPIENT', ...o };
}
/** n notifications, newest first, the first `read` of them already read. */
export function notes(n: number, read = 0, prefix = 'Test notification'): Note[] {
  const base0 = Date.now();
  return Array.from({ length: n }, (_, i) => {
    const t = new Date(base0 - i * 60000).toISOString().replace('Z', '');
    return note(`${prefix} ${i + 1}`, { id: 800000 + i, createdDateTime: t, updatedDateTime: t, messageViewed: i < read });
  });
}
export function listBody(list: Note[], extra: Partial<ListBody['data']> = {}): ListBody {
  const unread = list.filter((n) => !n.messageViewed).length;
  return { code: 200, status: 'SUCCESS', message: 'Notification list fetched successfully', data: { totalNotification: list.length, notificationUnread: unread, notificationRead: list.length - unread, notifications: list, ...extra } };
}

/** Answer every list call (the page polls every ~12 s) with the given body; a function lets a test change the answer over time (a number = that HTTP error). */
export async function mockList(page: Page, body: ListBody | ((n: number) => ListBody | number), opts: { delayMs?: number } = {}) {
  const state = { calls: 0, urls: [] as string[] };
  await page.route('**/auth/notification/getNotificationList**', async (route) => {
    state.calls++;
    state.urls.push(route.request().url());
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs));
    const b = typeof body === 'function' ? body(state.calls) : body;
    if (typeof b === 'number') return route.fulfill({ status: b, contentType: 'application/json', body: JSON.stringify({ code: b, status: 'FAILURE', message: 'Server error' }) });
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
  });
  return state;
}

// ---------- screen actions ----------
export const bellBox = (page: Page) => page.locator('.notification-container:visible').first();
export const bellTrigger = (page: Page) => bellBox(page).locator('[data-bs-toggle=dropdown]').first();
export const badge = (page: Page) => bellBox(page).locator('span.badge');
export const menu = (page: Page) => bellBox(page).locator('ul.dropdown-menu');
export const items = (page: Page) => menu(page).locator('li.notification-item');
export const unreadItems = (page: Page) => menu(page).locator('li.notification-item.unread-item');
export const filterPill = (page: Page, name: 'All' | 'Unread') => menu(page).locator('.export-btn').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
export const markAllLink = (page: Page) => menu(page).locator('.hover-dropdown a');
export const emptyText = (page: Page) => menu(page).getByText('No Notifications Found');

const isReal = (url: string) => /getNotificationList/.test(url) && !/businessId=73(&|$)/.test(url);

/** Open the dashboard of the role and wait until the bell is on screen. Returns the first list response for the real entity (null when the list is mocked). */
export async function openHome(page: Page, role: Role) {
  const first = page.waitForResponse((r) => isReal(r.url()), { timeout: 30000 }).catch(() => null);
  await page.goto(HOME[role]);
  // The bell is drawn a moment after the page; if it is still missing the page is loaded once more (a refresh of the Dashboard shows it).
  if (!(await bellBox(page).waitFor({ timeout: 20000 }).then(() => true).catch(() => false))) await page.goto(HOME[role]);
  await expect(bellBox(page)).toBeVisible({ timeout: 30000 });
  return first;
}
/** The real list the app got for the signed-in entity. */
export async function realList(page: Page, role: Role): Promise<ListBody> {
  const res = await openHome(page, role);
  if (!res) throw new Error('the app made no notification list call');
  return (await res.json()) as ListBody;
}
export async function openPanel(page: Page) {
  if (!(await menu(page).isVisible())) await bellTrigger(page).click();
  await expect(menu(page)).toBeVisible();
}
export const badgeText = async (page: Page) => ((await badge(page).first().innerText().catch(() => '')) ?? '').trim();
export const BAD_TEXT = /\b(undefined|NaN|null)\b/;

// ---------- real notification history of the two test accounts (read only) ----------
// Each role's list is read once per worker (the app's own list call) and reused by the data scripts.
const cache = new Map<Role, Promise<ListBody & { all: Note[] }>>();
const listFile = (role: Role) => path.join(runDir(), `notif-list-${role}.json`);
/** The notification list of the signed-in user's OWN entity that holds the most notifications (the invoice history sits on one entity of the Supplier, not on the one the login opens). */
export function listFor(browser: Browser, role: Role): Promise<ListBody & { all: Note[] }> {
  let p = cache.get(role);
  if (!p) {
    p = (async () => {
      try {
        const c = JSON.parse(fs.readFileSync(listFile(role), 'utf8')) as { at: number; body: ListBody & { all: Note[] } };
        if (Date.now() - c.at < AUTH_TTL_MS) return c.body;
      } catch {
        /* not cached yet */
      }
      const context = await signedInContext(browser, role);
      try {
        const page = await context.newPage();
        let origin = '';
        page.on('request', (r) => {
          if (/getNotificationList/.test(r.url()) && !origin) origin = new URL(r.url()).origin;
        });
        let best = await realList(page, role);
        const all: Note[] = [...best.data.notifications];
        const biz = await page.request.get(origin + '/auth/users/businesses');
        const own: number[] = ((await biz.json().catch(() => ({}))) as { data?: { id: number }[] }).data?.map((x) => x.id) ?? [];
        for (const id of own) {
          const r = await page.request.get(`${origin}/auth/notification/getNotificationList?page=0&businessId=${id}`);
          const body = (await r.json().catch(() => null)) as ListBody | null;
          if (body?.data) {
            for (const n of body.data.notifications) if (!all.some((x) => x.id === n.id)) all.push(n);
            if (body.data.totalNotification > best.data.totalNotification) best = body;
          }
        }
        fs.mkdirSync(runDir(), { recursive: true });
        const result = { ...best, all };
        fs.writeFileSync(listFile(role), JSON.stringify({ at: Date.now(), body: result }));
        return result;
      } finally {
        await context.close();
      }
    })();
    cache.set(role, p);
    p.catch(() => cache.delete(role));
  }
  return p;
}
export const msgs = (l: ListBody, template?: number) => l.data.notifications.filter((n) => template === undefined || n.notificationTemplateId === template);
/** Invoice number named in a notification text ("... invoice INV-1 to ...", "'s invoice INV-1 from ..."). */
export const invoiceOf = (m: string) => m.match(/invoice (\S+?)(?= (?:to|sent|from|for|has)\b|[.,]?\s|[.,]$|$)/i)?.[1] ?? '';
export const amountOf = (m: string) => m.match(/AED ([\d,]+(?:\.\d+)?)/)?.[1] ?? '';
export const day = (n: Note) => n.createdDateTime.slice(0, 10);
export const TEMPLATE = { OFFLINE_PAID: 58, PAID: 59, PAY_FAILED: 60, INVOICE_RAISED: 61, DISPUTED: 62, REJECTED: 65, REJECT_REQUEST: 66, WITHDRAWN: 68, ADD_CLIENT: 70, REMINDER: 73, DOC_SIGN: 79 } as const;

/** A server that remembers read flags: list + mark-as-read answered locally and consistently. */
export async function statefulServer(page: Page, initial: Note[]) {
  const server = { notes: initial.map((n) => ({ ...n })), listCalls: 0 };
  await page.route('**/auth/notification/getNotificationList**', (route) => {
    server.listCalls++;
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(listBody(server.notes)) });
  });
  await page.unroute('**/auth/notification/mark-notification-as-read').catch(() => undefined);
  await page.route('**/auth/notification/mark-notification-as-read', (route) => {
    const b = JSON.parse(route.request().postData() ?? '{}') as { notificationMarkAllAsRead?: boolean; notificationIds?: number[] };
    for (const n of server.notes) if (b.notificationMarkAllAsRead || b.notificationIds?.includes(n.id)) n.messageViewed = true;
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'ok' }) });
  });
  return server;
}

/** Click an item of the left menu (single-page navigation: the bell stays only when the page is not reloaded). */
export async function goMenu(page: Page, label: string) {
  await page.locator('nav a.nav-link').filter({ hasText: new RegExp(`^\s*${label}\s*$`) }).first().click();
  await expect(bellBox(page)).toBeVisible({ timeout: 20000 }).catch(() => undefined);
}
