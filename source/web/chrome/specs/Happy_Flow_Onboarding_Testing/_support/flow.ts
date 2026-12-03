import type { Page } from '@playwright/test';
import { expect } from '../../../fixtures/base';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Happy-flow onboarding of REAL suppliers in UAT (owner decision 2026-11-25: real Save and Proceed and Submit Onboarding).
// Everything this module uses or writes stays inside specs/Happy_Flow_Onboarding_Testing/.

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Supplier = any;
export const SUPPLIERS: Supplier[] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'suppliers.json'), 'utf8'));
export const STATIC_OTP = '000000';

export const docs = {
  commercialLicense: path.join(ROOT, 'documents', 'Commercial_License_Proof.pdf'),
  articles: path.join(ROOT, 'documents', 'Articles_of_Association.pdf'),
  emiratesId: path.join(ROOT, 'documents', 'Emirates_ID.pdf'),
  bankLetter: path.join(ROOT, 'documents', 'BankLetter.pdf'),
};
export const assetsOf = (s: Supplier) => {
  const dir = path.join(ROOT, 'generated', s.folder);
  return { dir, logo: path.join(dir, 'logo.png'), invoicePdf: path.join(ROOT, s.invoice.templateDir ?? 'invoice-template/pdf', s.invoice.templatePdf) /* HF-31..40: freight-pdf/ */, invoiceCsv: path.join(dir, 'invoice-template.csv'), evidence: path.join(dir, 'evidence') };
};

/** Which suppliers this run handles: HF_ONLY=1 or HF_ONLY=2-30 or HF_ONLY=2,5,9. Default: supplier 1 only. */
export function selected(): Supplier[] {
  const spec = (process.env.HF_ONLY ?? '1').trim();
  const nums = new Set<number>();
  for (const part of spec.split(',')) {
    const [a, b] = part.split('-').map(Number);
    for (let n = a; n <= (b || a); n++) nums.add(n);
  }
  return SUPPLIERS.filter((s) => nums.has(s.no));
}

// ---------- evidence + record ----------

export async function shot(page: Page, s: Supplier, name: string) {
  const dir = assetsOf(s).evidence;
  fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: path.join(dir, `${name}.png`), fullPage: true }).catch(() => {});
}

const RECORD = path.join(ROOT, 'created-suppliers.json');
export type RecordRow = { id: string; legalName: string; email: string; password: string; registered?: string; submitted?: string; lastStep?: string; note?: string };
const LOCK = RECORD + '.lock';
export function record(s: Supplier, patch: Partial<RecordRow>) {
  // Parallel workers share this file: take a directory lock so no update is lost.
  const start = Date.now();
  for (;;) {
    try { fs.mkdirSync(LOCK); break; } catch {
      if (Date.now() - start > 10000) { try { fs.rmdirSync(LOCK); } catch { /* stale */ } }
      const t = Date.now(); while (Date.now() - t < 25) { /* spin */ }
    }
  }
  try {
    const all: Record<string, RecordRow> = fs.existsSync(RECORD) ? JSON.parse(fs.readFileSync(RECORD, 'utf8')) : {};
    all[s.id] = { ...(all[s.id] ?? { id: s.id, legalName: s.legalName, email: s.email, password: s.password }), ...patch };
    fs.writeFileSync(RECORD, JSON.stringify(all, null, 2));
  } finally { try { fs.rmdirSync(LOCK); } catch { /* ignore */ } }
}

export function isRegistered(s: Supplier): boolean {
  if (!fs.existsSync(RECORD)) return false;
  return Boolean(JSON.parse(fs.readFileSync(RECORD, 'utf8'))[s.id]?.registered);
}

// ---------- register + login ----------

/** Register the supplier on /signup. Returns 'created' or 'exists' (a re-run resumes with the existing account). */
export async function register(page: Page, s: Supplier): Promise<'created' | 'exists'> {
  await page.goto('/signup');
  await page.locator('#businessNameInput').fill(s.legalName);
  await page.locator('#mobileNumberInput').fill(s.mobile);
  await page.locator('#organisationEmail').fill(s.email);
  await page.locator('#passwordInput').fill(s.password);
  await page.locator('#confirmPasswordInput').fill(s.password);
  const resP = page.waitForResponse((r) => /\/auth\/users$/.test(r.url()) && r.request().method() === 'POST', { timeout: 20000 });
  await page.getByRole('button', { name: 'Sign Up' }).click();
  const res = await resP;
  const body = await res.json().catch(() => ({}));
  const msg = String(body?.message ?? '');
  if (res.status() === 200) return 'created';
  if (/exist|already|registered/i.test(msg)) return 'exists';
  throw new Error(`Registration of ${s.email} failed: HTTP ${res.status()} ${msg}`);
}

/** Log in with the password, type the static UAT OTP and wait to leave the login page. */
export async function login(page: Page, s: Supplier) {
  await page.goto('/login');
  await page.locator('#emailInput').fill(s.email);
  await page.locator('#passwordInput').fill(s.password);
  const resP = page.waitForResponse((r) => r.request().method() === 'POST' && /\/auth\//.test(r.url()), { timeout: 20000 }).catch(() => null);
  await page.locator('button[type=submit]', { hasText: 'Login' }).click();
  const res = await resP;
  const answer = res ? `${res.url()} HTTP ${res.status()} ${(await res.text().catch(() => '')).slice(0, 300)}` : 'no login request seen';
  const boxes = page.locator('input.otp-input');
  const shown = await boxes.first().waitFor({ state: 'visible', timeout: 20000 }).then(() => true).catch(() => false);
  if (!shown) throw new Error(`OTP pop-up did not open. Login answer: ${answer} | page: ${(await messages(page)).join(' | ')}`);
  for (let i = 0; i < STATIC_OTP.length; i++) await boxes.nth(i).fill(STATIC_OTP[i]);
  await page.getByRole('button', { name: /^\s*Verify/ }).click();
  await page.waitForURL((u) => !/\/login/.test(u.pathname), { timeout: 30000 });
}

/** Debug helper: every form control on the page with its type, placeholder and current value. */
export async function dumpForm(page: Page): Promise<string> {
  return page.evaluate(() => {
    const out: string[] = [];
    document.querySelectorAll('input, select, textarea, ng-select, button').forEach((el) => {
      const e = el as HTMLInputElement;
      const vis = !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
      if (!vis && e.type !== 'file') return;
      const fcn = e.getAttribute('formcontrolname') ?? '';
      const label = e.tagName === 'BUTTON' ? (e.textContent ?? '').trim().slice(0, 40) : '';
      out.push([e.tagName.toLowerCase(), e.id && `#${e.id}`, fcn && `fcn=${fcn}`, e.type && `type=${e.type}`, e.placeholder && `ph="${e.placeholder}"`, e.value && e.tagName !== 'BUTTON' && `val="${String(e.value).slice(0, 40)}"`, e.getAttribute('accept') && `accept=${e.getAttribute('accept')}`, label && `"${label}"`, e.disabled && 'disabled', e.readOnly && 'readonly'].filter(Boolean).join(' '));
    });
    return out.join('\n');
  });
}

// ---------- onboarding wizard (real saves) ----------

export const fld = (page: Page, fcn: string) => page.locator(`[formcontrolname="${fcn}"]`).first();
/**
 * The step on screen. The page content wins over the stepper: after Invoice File (which sends no draft save) the stepper still
 * marks "Invoice File" while Compliance is already showing.
 */
export async function currentStep(page: Page): Promise<string> {
  if (await page.getByRole('button', { name: 'Submit Onboarding' }).isVisible().catch(() => false)) return 'Review & Submit';
  if (await page.locator('input[formcontrolname=pepDeclaration]').first().isVisible().catch(() => false)) return 'Compliance';
  return (await page.locator('.timeline-row .title.current-title').allInnerTexts()).join(' ').trim();
}

/** After login the wizard first shows Business Info, then jumps to the saved step once the draft loads: wait until it is stable. */
export async function settledStep(page: Page): Promise<string> {
  await page.waitForLoadState('networkidle').catch(() => {});
  let last = '';
  let stableSince = Date.now();
  const end = Date.now() + 20000;
  while (Date.now() < end) {
    const now = await currentStep(page);
    if (now !== last) { last = now; stableSince = Date.now(); }
    else if (now && Date.now() - stableSince > 2500) return now;
    await page.waitForTimeout(300);
  }
  return last;
}

async function fillAll(page: Page, vals: Record<string, string>) {
  for (const [k, v] of Object.entries(vals)) {
    const el = fld(page, k);
    if (await el.isDisabled()) continue; // e.g. Admin Email: filled by the app from the login email and locked
    if (k === 'dateOfBirth') await el.focus();
    await el.fill(v);
  }
}

/** Visible messages: field errors and any message box. */
export async function messages(page: Page): Promise<string[]> {
  const t = [...(await page.locator('.text-danger:visible').allInnerTexts()), ...(await page.locator('.swal2-popup:visible').allInnerTexts())];
  return t.map((x) => x.trim()).filter((x) => x.length > 1);
}

/** Attach a file and wait for the real malware scan; a scan rate limit is waited out and retried. */
export async function upload(page: Page, inputSel: string, file: string) {
  const input = page.locator(inputSel).first();
  for (let attempt = 0; attempt < 4; attempt++) {
    const scan = page.waitForResponse((r) => /scan-for-malware/.test(r.url()), { timeout: 20000 }).catch(() => null);
    await input.setInputFiles(file);
    const res = await scan;
    await page.waitForTimeout(1200);
    const body = res ? await res.json().catch(() => ({})) : {};
    const all = [String(body?.message ?? ''), ...(await messages(page))].join(' | ');
    const limit = all.match(/try again in (\d+) seconds/i);
    if (limit && attempt < 3) {
      const box = page.locator('.swal2-popup:visible');
      if (await box.count()) await box.getByRole('button').first().click();
      await page.waitForTimeout((Number(limit[1]) + 2) * 1000);
      continue;
    }
    if (!res || res.status() < 200 || res.status() > 299) throw new Error(`Upload of ${path.basename(file)} into ${inputSel} failed: ${res?.status() ?? 'no scan answer'} ${all}`);
    return;
  }
  throw new Error(`Upload of ${path.basename(file)} stayed rate-limited`);
}

/** Press Save and Proceed and require a successful real save; returns the step title shown afterwards. */
export async function saveAndProceed(page: Page, from: string): Promise<string> {
  const resP = page.waitForResponse((r) => /\/auth\/users\/save$/.test(r.url()) && r.request().method() === 'POST', { timeout: /Invoice/i.test(from) ? 8000 : 30000 }).catch(() => null);
  await page.getByRole('button', { name: /Save and Proceed/ }).click();
  const res = await resP;
  const body = res ? await res.json().catch(() => ({})) : {};
  if (!res) {
    // Some steps (Invoice File) move on without a draft save; their data goes with the final submit.
    const now = await currentStep(page);
    if (now && now !== from) return now;
  }
  if (!res || res.status() < 200 || res.status() > 299) throw new Error(`Save on "${from}" failed: ${res?.status() ?? 'no save request sent'} ${body?.message ?? ''} | ${(await messages(page)).join(' | ')}`);
  await page.waitForTimeout(1500);
  const box = page.locator('.swal2-popup:visible');
  if (await box.count()) await box.getByRole('button').first().click().catch(() => {});
  const now = await currentStep(page);
  if (now === from) throw new Error(`Still on "${from}" after a successful save: ${(await messages(page)).join(' | ')}`);
  return now;
}

export async function stepBusinessInfo(page: Page, s: Supplier) {
  const b = s.business;
  await fld(page, 'businessLegalName').fill(s.legalName);
  const keys = ['commercialLicenseNumber', 'businessTrn', 'address1', 'address2', 'city', 'zipCode', 'mobileNumber', 'vatRegistrationNumber', 'websiteAddress', 'yearsInBusiness', 'natureOfBusiness', 'annualProjectedVolume', 'expectedMonthlyTransVolume', 'averageTransVolume', 'maxDailyVolume', 'highestSingleTransactionValue', 'numberOfOutlets', 'numberOfEmployees'];
  await fillAll(page, Object.fromEntries(keys.map((k) => [k, b[k]])));
  await fld(page, 'establishmentType').selectOption({ label: s.legalName.endsWith('FZE') ? 'FZE' : 'LLC' });
  await upload(page, 'input[type=file]', assetsOf(s).logo);
}

export async function stepStakeholder(page: Page, s: Supplier) {
  const sh = s.stakeholder;
  const existing = page.locator('table.stakeholder-custom-table tbody tr:not(.empty-row)');
  if ((await existing.count()) >= 1) return; // already added on an earlier (resumed) run: one stakeholder only
  await fld(page, 'idType').selectOption({ label: sh.idType }); // first: changing it later clears the ID number
  await fillAll(page, { name: sh.name, dateOfBirth: sh.dateOfBirth, nationality: sh.nationality, residency: sh.residency, sharePercentage: sh.sharePercentage, idNumber: sh.idNumber });
  await upload(page, '#idCopyInput', docs.emiratesId);
  const rows = page.locator('table.stakeholder-custom-table tbody tr:not(.empty-row)');
  const before = await rows.count();
  await page.getByRole('button', { name: /ADD STAKEHOLDER/ }).click();
  await expect(rows).toHaveCount(before + 1, { timeout: 10000 });
}

export async function stepSignatory(page: Page, s: Supplier) {
  const a = s.signatory;
  await fld(page, 'idType').selectOption({ label: a.idType });
  await fillAll(page, { name: a.name, designation: a.designation, email: a.email, dateOfBirth: a.dateOfBirth, nationality: a.nationality, residency: a.residency, idNumber: a.idNumber });
  // The step had no ID-copy box in earlier runs; if one appears, attach the Emirates ID document.
  const idBox = page.locator('input[type=file]');
  if (await idBox.count()) await upload(page, 'input[type=file]', docs.emiratesId);
}

export async function stepBank(page: Page, s: Supplier): Promise<string> {
  const b = s.bank;
  const existing = page.locator('table tbody tr').filter({ hasNot: page.locator('td[colspan]') });
  if ((await existing.count()) >= 1) return 'already added'; // one bank account only
  await fillAll(page, { bankIdentifierNumber: b.iban, accountNumber: b.accountNumber, accountName: b.accountName, bankBranch: b.bankBranch, bankEmirate: b.bankEmirate });
  await page.locator('ng-select[formcontrolname=bankName]').click();
  const opts = page.locator('.ng-dropdown-panel .ng-option');
  await expect(opts.first()).toBeVisible();
  const match = opts.filter({ hasText: b.bankMatch });
  // Owner decision 2026-11-26: banks only need to differ, not match the IBAN. If the bank is not in the UAT list,
  // pick another one from the list (rotating by supplier number) and record which one was chosen.
  if (await match.count()) await match.first().click();
  else await opts.nth(s.no % (await opts.count())).click();
  const chosen = (await page.locator('ng-select[formcontrolname=bankName]').innerText().catch(() => '')).trim();
  await fld(page, 'accountCurrency').selectOption({ label: b.currency });
  await fld(page, 'settlementCurrency').selectOption({ label: b.currency });
  await upload(page, 'input[type=file]', docs.bankLetter);
  const rows = page.locator('table tbody tr').filter({ hasNot: page.locator('td[colspan]') });
  const before = await rows.count();
  await page.getByRole('button', { name: /Add Account/ }).click();
  await expect(rows).toHaveCount(before + 1, { timeout: 10000 });
  return chosen;
}

export async function stepAdmin(page: Page, s: Supplier) {
  const a = s.admin;
  await fillAll(page, { adminName: a.adminName, adminContactNumber: a.adminContactNumber, adminEmailAddress: a.adminEmailAddress, adminCivilId: a.adminCivilId });
  await upload(page, '#file-adminDoc', docs.emiratesId);
}

export async function stepInvoices(page: Page, s: Supplier) {
  await upload(page, '#invoiceTemplate', assetsOf(s).invoicePdf);
  await upload(page, '#invoiceCsvTemplate', assetsOf(s).invoiceCsv);
}

export async function stepCompliance(page: Page) {
  for (const n of ['pepDeclaration', 'sanctionA', 'sanctionB']) await page.locator(`input[formcontrolname=${n}]`).nth(1).check({ force: true }); // nth(1) = No
}
