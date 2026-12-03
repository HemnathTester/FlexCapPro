import fs from 'node:fs';
import path from 'node:path';
import { expect, type Page } from '@playwright/test';
import { ROOT, type Supplier } from './flow';

// Back-office (admin portal) helpers for KYC verification (super admin) and Finance verification (finance admin).
// Owner instructions 2026-11-26. Static OTP 000000. The login page has an Email dropdown and a pre-filled password.

export const ADMIN_URL = process.env.BACKOFFICE_URL ?? 'https://uat.freightpay-admin.flexcappro.com';
export const SUPER_ADMIN = 'superadmintest@yopmail.com';
export const FINANCE_ADMIN = 'bofinanceadmin@yopmail.com';
export const EXPIRY = '20-12-2028';
export const THRESHOLD_DAYS = '10';
export const RM_SEARCH = 'kisho';
export const RM_NAME = /kishorew/i;
export const MDR = '1.5';

export const adminEvidence = (s: Supplier) => path.join(ROOT, 'generated', s.folder, 'evidence', 'admin');

export async function adminShot(page: Page, s: Supplier, name: string) {
  fs.mkdirSync(adminEvidence(s), { recursive: true });
  await page.screenshot({ path: path.join(adminEvidence(s), `${name}.png`), fullPage: true });
}
export const adminNote = (s: Supplier, name: string, text: string) => {
  fs.mkdirSync(adminEvidence(s), { recursive: true });
  fs.writeFileSync(path.join(adminEvidence(s), name), text);
};

/** Log any write request (POST/PUT/PATCH/DELETE) the page sends; used to prove a dry run saved nothing. */
export function watchWrites(page: Page): string[] {
  const writes: string[] = [];
  page.on('request', (r) => { if (!['GET', 'OPTIONS', 'HEAD'].includes(r.method())) writes.push(`${r.method()} ${r.url()}`); });
  return writes;
}

export async function adminLogin(page: Page, email: string) {
  await page.goto(`${ADMIN_URL}/login`);
  await page.locator('#fpEmail').selectOption(email);
  await expect(page.locator('input[type=password]')).not.toHaveValue('');
  const otp = page.locator('input[id^=otp_]');
  // UAT locks login after a few attempts ("Too many requests. Please try again in N seconds."): wait it out, retry twice.
  for (let attempt = 0; ; attempt++) {
    await page.getByRole('button', { name: 'Login' }).click();
    const limit = page.getByText(/try again in \d+ seconds/i).first();
    await Promise.race([otp.first().waitFor({ timeout: 20000 }), limit.waitFor({ timeout: 20000 })]).catch(() => {});
    if (await otp.first().isVisible()) break;
    const m = ((await limit.innerText().catch(() => '')) || '').match(/(\d+) seconds/);
    if (!m || attempt >= 2) throw new Error(`Admin login: OTP pop-up did not open. ${m ? m[0] : ''}`);
    await page.locator('.swal2-popup:visible .swal2-confirm').click().catch(() => {});
    await page.keyboard.press('Escape').catch(() => {});
    await page.waitForTimeout((Number(m[1]) + 5) * 1000);
    await page.goto(`${ADMIN_URL}/login`);
    await page.locator('#fpEmail').selectOption(email);
  }
  for (let i = 0; i < 6; i++) await otp.nth(i).fill('0');
  await page.getByRole('button', { name: /Verify/ }).click();
  await expect(page).not.toHaveURL(/\/login/, { timeout: 30000 });
}

export async function adminLogout(page: Page) {
  await page.getByText(/super admin|finance admin|BO /i).first().click().catch(() => {});
  const out = page.getByText(/^\s*Log ?out\s*$/i).first();
  if (await out.isVisible().catch(() => false)) await out.click();
  else await page.locator('[class*=logout], [title*=logout i]').first().click();
  await expect(page).toHaveURL(/\/login/, { timeout: 20000 });
}

/** Onboarding Management > search by business name > eye. Returns the row text before opening. */
export async function openSupplier(page: Page, s: Supplier): Promise<string> {
  await page.getByText('Onboarding Management', { exact: true }).first().click();
  await expect(page).toHaveURL(/onboardingManagement/);
  await page.getByPlaceholder('Enter Business Name').fill(s.legalName);
  await page.getByRole('button', { name: 'Search' }).click();
  const row = page.locator('tbody tr').filter({ hasText: s.legalName }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  const text = (await row.innerText()).replace(/\s+/g, ' ');
  await row.locator('i.bi-eye').click();
  await expect(page.getByText('Supplier Details').first()).toBeVisible({ timeout: 20000 });
  await page.waitForTimeout(1500);
  return text;
}

/** Status text of a verification stage on the summary (e.g. "KYC Verification" -> "Pending"). */
export async function stageStatus(page: Page, stage: string): Promise<string> {
  const body = await page.locator('body').innerText();
  const m = body.match(new RegExp(`${stage}\\s*\\n\\s*([^\\n]+)`, 'i'));
  return m ? m[1].trim() : '?';
}

/** Pick a dd-mm-yyyy date in the read-only calendar box (month and year dropdowns, then the day); returns what the box shows. */
export async function setDate(page: Page, input: ReturnType<Page['locator']>, value: string): Promise<string> {
  const [dd, mm, yyyy] = value.split('-').map(Number);
  const month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][mm - 1];
  await input.scrollIntoViewIfNeeded();
  await input.click();
  // the open calendar is the visible one that has a month dropdown
  const cal = page.locator('div:visible')
    .filter({ has: page.locator('select:visible option', { hasText: 'January' }) })
    .filter({ has: page.getByText('Su', { exact: true }) }).last();
  const selects = cal.locator('select:visible');
  await expect(selects.first()).toBeVisible({ timeout: 10000 });
  await selects.nth(0).selectOption({ label: month });
  await selects.nth(1).selectOption({ label: String(yyyy) });
  await page.waitForTimeout(300);
  const byLabel = cal.locator(`[aria-label*="${month} ${dd}, ${yyyy}"]`);
  if (await byLabel.count()) await byLabel.first().click();
  else {
    // day cells are plain boxes; the grid also shows trailing/leading days of the next/previous month
    const day = cal.getByText(String(dd), { exact: true });
    await (dd < 15 ? day.first() : day.last()).click();
  }
  await page.waitForTimeout(400);
  return input.inputValue();
}

/**
 * KYC verification of one supplier on its open summary page (owner steps 2026-11-26). Returns 'done' or 'skipped' (already approved).
 * dry = fill everything but never Confirm the threshold, Assign Manager or Proceed.
 */
export async function doKyc(page: Page, s: Supplier, opts: { dry?: boolean; writes?: string[]; step?: (title: string, fn: () => Promise<void>) => Promise<void> } = {}): Promise<'done' | 'skipped'> {
  const dry = !!opts.dry;
  const step = opts.step ?? (async (_t: string, fn: () => Promise<void>) => fn());
  const kyc = await stageStatus(page, 'KYC Verification');
  if (/approved|completed|verified/i.test(kyc) && !dry) { adminNote(s, 'kyc-skip.txt', `KYC already "${kyc}", skipped`); return 'skipped'; }

  await step('Fill KYC details', async () => {
    const dates = page.locator('input[placeholder="Select Expiry Date"]:visible');
    await expect(dates).toHaveCount(3);
    const shown: string[] = [];
    for (let i = 0; i < 3; i++) shown.push(await setDate(page, dates.nth(i), EXPIRY));
    const statuses = page.locator('select:visible').filter({ has: page.locator('option', { hasText: 'Select Status' }) });
    await expect(statuses).toHaveCount(5); // commercial license, articles, bank letter, stakeholder, account admin
    for (let i = 0; i < 5; i++) await statuses.nth(i).selectOption({ label: 'APPROVED' });
    await page.locator('input[placeholder="Days"]:visible').first().fill(THRESHOLD_DAYS);
    await page.keyboard.press('Tab');
    // Live: "Please Confirm ! The threshold period for <name> has been set to 10 days." Confirm / Cancel.
    const confirm = page.locator('.swal2-popup:visible').filter({ hasText: /threshold period/i });
    await expect(confirm).toBeVisible({ timeout: 10000 });
    adminNote(s, 'kyc-threshold-popup.txt', await confirm.innerText());
    await confirm.getByRole('button', { name: dry ? 'Cancel' : 'Confirm' }).click();
    await expect(confirm).toBeHidden({ timeout: 15000 });
    const after = page.locator('.swal2-popup:visible');
    if (await after.count()) { adminNote(s, 'kyc-threshold-after.txt', await after.innerText()); await after.locator('.swal2-confirm').click(); }
    adminNote(s, 'kyc-dates.txt', `Commercial license / stakeholder / admin expiry shown as: ${shown.join(' / ')}`);
    for (const v of shown) expect(v, 'expiry date box').toContain('2028');
  });

  await step('Assign relationship manager', async () => {
    await page.locator('#salesPerson').fill(RM_SEARCH);
    await page.waitForTimeout(2500);
    await expect(page.getByText(RM_NAME).first()).toBeVisible({ timeout: 15000 });
    const box = page.locator('label, li, div, tr').filter({ hasText: RM_NAME }).filter({ has: page.locator('input[type=checkbox]') }).last();
    await box.locator('input[type=checkbox]').first().check();
    await adminShot(page, s, 'kyc-02-rm-selected');
    if (dry) return;
    await page.getByRole('button', { name: 'Assign Manager' }).click();
    await page.waitForTimeout(2500);
    const ok = page.locator('.swal2-popup:visible');
    if (await ok.count()) { adminNote(s, 'kyc-rm-popup.txt', await ok.innerText()); await ok.locator('.swal2-confirm').click(); }
  });

  await step('Checklist and Proceed', async () => {
    for (const name of ['Commercial License Expiry Date', 'Stakeholder ID Expiry Date', 'Emirates ID Expiry Date', 'Assign Relationship Manager']) {
      // the real checkbox is visually hidden behind a styled box; click the label and confirm it is ticked
      const c = page.getByRole('checkbox', { name: new RegExp(`${name}$`) }); // a tick icon is prefixed to the name once checked
      if (await c.isChecked()) continue;
      const label = page.getByText(name, { exact: true }).last();
      await label.scrollIntoViewIfNeeded();
      await label.click();
      await expect(c).toBeChecked({ timeout: 5000 });
    }
    await adminShot(page, s, 'kyc-03-filled');
    const proceed = page.getByRole('button', { name: 'Proceed' });
    if (dry) { adminNote(s, 'kyc-dry.txt', `Proceed enabled: ${await proceed.isEnabled()}\nWrites sent: ${(opts.writes ?? []).join('\n') || 'none'}`); return; }
    await expect(proceed).toBeEnabled({ timeout: 10000 });
    await proceed.click();
    const pop = page.locator('.swal2-popup:visible').first();
    await expect(pop).toBeVisible({ timeout: 30000 });
    const msg = await pop.innerText();
    adminNote(s, 'kyc-04-message.txt', msg);
    await adminShot(page, s, 'kyc-04-after-proceed');
    const btn = page.locator('.swal2-popup:visible .swal2-confirm');
    if (await btn.count()) await btn.click();
    expect(msg, 'KYC success message').toMatch(/KYC verified successfully/i);
  });
  return 'done';
}

/**
 * Finance verification of one supplier on its open summary page (owner steps 2026-11-26): MDR 1.5, tick
 * "Checked Comission Details", "Are you sure?" -> Confirm, "Finance verified successfully." Returns 'done' or 'skipped'.
 */
export async function doFinance(page: Page, s: Supplier): Promise<'done' | 'skipped'> {
  const fin = await stageStatus(page, 'Finance Verification');
  if (/approved|completed|verified/i.test(fin)) { adminNote(s, 'fin-skip.txt', `Finance already "${fin}", skipped`); return 'skipped'; }
  // Commission Details: MDR (%) is the only editable number box (the other fees are read-only)
  const mdr = page.locator('input[type=number]:visible:not([disabled])');
  await expect(mdr).toHaveCount(1);
  await mdr.scrollIntoViewIfNeeded();
  await mdr.fill(MDR);
  await mdr.press('Tab');
  // Check List: "Checked Comission Details" (sic); the real checkbox is hidden behind a styled box, so click the label
  const box = page.getByRole('checkbox', { name: /Comm?ission Details$/i });
  await page.getByText(/^Checked Comm?ission Details$/i).last().click();
  const sure = page.locator('.swal2-popup:visible').first();
  await sure.waitFor({ timeout: 5000 }).catch(() => {});
  if (!(await sure.isVisible())) {
    await expect(box).toBeChecked();
    await adminShot(page, s, 'fin-02-filled');
    const proceed = page.getByRole('button', { name: 'Proceed' });
    await expect(proceed).toBeEnabled({ timeout: 10000 });
    await proceed.click();
    await expect(sure).toBeVisible({ timeout: 15000 });
  } else await adminShot(page, s, 'fin-02-filled');
  adminNote(s, 'fin-03-popup.txt', await sure.innerText());
  await adminShot(page, s, 'fin-03-are-you-sure');
  await sure.getByRole('button', { name: /Confirm|Yes/i }).click();
  const pop = page.locator('.swal2-popup:visible').filter({ hasText: /success/i }).first();
  await expect(pop).toBeVisible({ timeout: 60000 });
  const msg = await pop.innerText();
  adminNote(s, 'fin-04-message.txt', msg);
  await adminShot(page, s, 'fin-04-success');
  const btn = page.locator('.swal2-popup:visible .swal2-confirm');
  if (await btn.count()) await btn.click();
  expect(msg, 'Finance success message').toMatch(/Finance verified successfully/i);
  return 'done';
}
