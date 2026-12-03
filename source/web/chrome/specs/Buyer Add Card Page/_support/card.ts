import type { Browser, BrowserContext, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '../../../fixtures/base';

// Helpers for the Buyer Add Card Page module only (Payment Methods: /freightForwarders/transaction, reached from the Dashboard banner "VIEW CARD DETAILS").
// Locators come from implementation/plans/locator-maps/Buyer-Add-Card-Elements.md (captured from the live UAT screens, 2026-10-22).
// UAT facts: login is rate-limited, one active session per user; the card form is the Geidea hosted page in an iframe; 3-D Secure is an ACS emulator in a nested frame.

const BASE = process.env.BASE_URL ?? '';
const EMAIL = process.env.BUYER_EMAIL ?? '';
const PASSWORD = process.env.BUYER_PASSWORD ?? '';
const OTP = process.env.DEFAULT_OTP ?? '000000';
const AUTH_TTL_MS = Number(process.env.AUTH_TTL_MIN ?? 8) * 60 * 1000;
export const BUYER_HOME = '/freightForwarders/dashboard';

type Auth = { state: Awaited<ReturnType<BrowserContext['storageState']>>; session: Record<string, string>; at: number };
const runDir = () => path.resolve(process.cwd(), '..', '..', '..', 'executions', process.env.RUN_ID ?? 'local');
const authFile = () => path.join(runDir(), 'auth-buyer-card.json');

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

// ---------------------------------------------------------------------------------------------------------------------------------
// Payment Methods page (Buyer): Add New Card (pick a currency, Proceed to Verification), the Geidea hosted card form (iframe),
// the 3-D Secure ACS emulator (nested frame) and the Saved Cards list. These are REAL actions on UAT: one test card is added and kept.
// ---------------------------------------------------------------------------------------------------------------------------------
export const CARD_ROUTE = '/freightForwarders/transaction';
/** Geidea / Mastercard 3DS2-challenge test card. Expiry 01/39 and CVV 100 are the successful test values. */
export const CARD = { number: '5123450000000008', expiry: '0139', cvv: '100', name: 'Test card', masked: '512345******0008', bank: 'AFRILAND FIRST BANK' };
export const ACS_Y = '(Y) Authentication/Account Verification Successful';
export const ACS_N = '(N) Not Authenticated /Account Not Verified Transaction denied';
export const ACS_U = '(U) Authentication not available';

export const savedCount = (page: Page) => page.locator('button.delete-btn').count();
export const hppFrame = (page: Page) => page.frames().find((f) => /payments\.geidea\./.test(f.url()));
export const acsFrame = (page: Page) => page.frames().find((f) => /mastercard\.com\/acs/.test(f.url()));

/** Open Payment Methods and wait until the Saved Cards list has settled (cards, or "No card has been saved."). */
export async function openCards(page: Page) {
  // The page shows "No card has been saved." until the cards response arrives, so wait for that response before reading the list.
  const cards = page.waitForResponse((r) => /business-card\/getBusinessCardsByBusinessId/.test(r.url()), { timeout: 40000 });
  await page.goto(CARD_ROUTE);
  await cards;
  await page.waitForTimeout(1000);
  await expect(page.getByText('Payment Methods').first()).toBeVisible({ timeout: 30000 });
  await expect(page.locator('button.delete-btn').first().or(page.getByText('No card has been saved.'))).toBeVisible({ timeout: 30000 });
}

/** Click the delete icon of the card at `index` and (when `confirm`) accept the dialog. Returns the dialog text. */
export async function deleteCard(page: Page, index = 0, confirm = true): Promise<string> {
  const before = await savedCount(page);
  await page.locator('button.delete-btn').nth(index).click();
  const dialog = page.locator('.swal2-popup');
  await expect(dialog).toBeVisible();
  const text = (await dialog.innerText()).replace(/\s+/g, ' ');
  if (confirm) {
    await page.locator('.swal2-confirm').click();
    await expect.poll(() => savedCount(page), { timeout: 20000 }).toBeLessThan(before);
  }
  return text;
}

/** Delete every saved card (the owner's rule: if a card is already added, delete it before the tests). */
export async function ensureNoCard(page: Page) {
  await openCards(page);
  while ((await savedCount(page)) > 0) await deleteCard(page, 0);
  await expect(page.getByText('No card has been saved.')).toBeVisible();
}

export async function pickAed(page: Page) {
  await page.getByText('United Arab Emirates Dirham').first().click();
  await expect(page.getByText('Selected:').locator('xpath=..')).toContainText('AED');
}

/** Select AED, press Proceed to Verification and wait for the Geidea card form. */
export async function openCardForm(page: Page) {
  await pickAed(page);
  await page.getByRole('button', { name: /Proceed to Verification/ }).click();
  await expect.poll(() => Boolean(hppFrame(page)), { timeout: 40000 }).toBe(true);
  const hpp = hppFrame(page)!;
  await expect(hpp.locator('input[name=number]')).toBeVisible({ timeout: 30000 });
  return hpp;
}

type Form = { number?: string; expiry?: string; cvv?: string; name?: string };
/** Type the card details (an empty string / null leaves the box empty). */
export async function fillCardForm(hpp: import('@playwright/test').Frame, ov: Form = {}) {
  const v = { number: CARD.number, expiry: CARD.expiry, cvv: CARD.cvv, name: CARD.name, ...ov };
  for (const [sel, val] of [['number', v.number], ['expiry', v.expiry], ['cvv', v.cvv], ['owner', v.name]] as const) {
    if (val) await hpp.locator(`input[name=${sel}]`).pressSequentially(val, { delay: 25 });
  }
}
export const saveCardButton = (hpp: import('@playwright/test').Frame) => hpp.getByRole('button', { name: /Save card/i });

/** Wait for the 3-D Secure emulator, choose a result (default Y) and submit it. Returns false if the emulator never showed. */
export async function completeThreeDs(page: Page, result = ACS_Y): Promise<boolean> {
  await expect.poll(() => Boolean(acsFrame(page)), { timeout: 40000 }).toBe(true).catch(() => undefined);
  const acs = acsFrame(page);
  if (!acs) return false;
  await acs.locator('select').selectOption({ label: result });
  const submit = acs.locator('input[type=submit], button').first();
  try { await submit.click({ timeout: 4000 }); } catch { await submit.dispatchEvent('click'); }
  return true;
}

/** Make sure one test card is saved (adds it through Geidea when the list is empty). Leaves exactly the saved card(s) it found or added. */
export async function ensureCard(page: Page) {
  await openCards(page);
  if ((await savedCount(page)) > 0) return;
  const hpp = await openCardForm(page);
  await fillCardForm(hpp);
  await saveCardButton(hpp).click();
  await completeThreeDs(page);
  await expect.poll(async () => { await page.waitForTimeout(2500); await openCards(page); return savedCount(page); }, { timeout: 60000, intervals: [1000] }).toBeGreaterThan(0);
}

/** Delete extra copies so exactly one card stays (used after scripts that may add a duplicate). */
export async function keepOneCard(page: Page) {
  await openCards(page);
  while ((await savedCount(page)) > 1) await deleteCard(page, 1);
}
export const pageText = async (page: Page) => (await page.locator('body').innerText()).replace(/[ \t]+/g, ' ');
export { expect };

/** First element matching `sel` whose text matches `re`, searched in the page and every frame (the Geidea and 3-D Secure screens are nested frames). */
export async function frameWith(page: Page, sel: string, re: RegExp) {
  for (const f of page.frames()) {
    const l = f.locator(sel).filter({ hasText: re });
    if (await l.count().catch(() => 0)) return l.first();
  }
  return null;
}
/** Press "click here" in "Please click here to go back and retry" on the 3-D Secure screen. */
export async function clickRetryLink(page: Page) {
  const link = await frameWith(page, 'a', /click here/);
  if (!link) throw new Error('the "click here to go back and retry" link was not found');
  await link.click();
}

/** The Geidea "Save card" button is blocked by a CSS class (gebtn-disabled) as well as by the disabled attribute. */
export async function saveBlocked(hpp: import('@playwright/test').Frame): Promise<boolean> {
  const b = saveCardButton(hpp);
  return (await b.isDisabled()) || /gebtn-disabled/.test((await b.getAttribute('class')) ?? '');
}

/** Press Save card: the Geidea overlay can intercept a mouse click, so fall back to dispatching the click. */
export async function pressSave(hpp: import('@playwright/test').Frame) {
  const b = saveCardButton(hpp);
  try { await b.click({ timeout: 4000 }); } catch { await b.dispatchEvent('click'); }
}
