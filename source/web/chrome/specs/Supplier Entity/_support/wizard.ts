import type { Locator, Page } from '@playwright/test';
import { test, expect, DRAFT } from './entity';

// Helpers for the onboarding wizard of a NEW entity (Supplier Entity module, manual sections "ONBOARDING - ...").
// Locators come from implementation/plans/locator-maps/Supplier-Entity-Elements.md.
//
// NOTHING IS EVER CREATED IN UAT. "Save and Proceed" posts the whole draft to POST /auth/users/save, which would create a real
// (undeletable) draft entity. So every wizard page opened here answers that call locally with a success response and aborts any
// other write. The only real calls are GETs and the document virus scan (POST /auth/documents/scan-for-malware); the scan is also
// answered locally ("File is safe.") unless a scenario switches `w.realScan` on to test the scan itself.

export { test, expect };

export type Step = 'biz' | 'clic' | 'aoa' | 'sh' | 'as' | 'bank' | 'admin' | 'inv' | 'comp' | 'review';
const ORDER: Step[] = ['biz', 'clic', 'aoa', 'sh', 'as', 'bank', 'admin', 'inv', 'comp', 'review'];

export type W = {
  page: Page;
  /** Bodies of every draft save the wizard sent (answered locally). */
  saves: any[];
  /** Any other write the page tried (aborted). */
  writes: string[];
  /** true = document scans really go to UAT (upload scenarios); false = answered locally. */
  realScan: boolean;
  scans: { status: number; message: string }[];
};

export const file = {
  png: (name = 'se-wiz.png') => ({ name, mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex') }),
  jpg: (name = 'se-wiz.jpg') => ({ name, mimeType: 'image/jpeg', buffer: Buffer.from('ffd8ffe000104a46494600', 'hex') }),
  pdf: (name = 'se-wiz.pdf') => ({ name, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF') }),
  csv: (name = 'se-wiz.csv') => ({ name, mimeType: 'text/csv', buffer: Buffer.from('invoice_number,amount\nINV-1,100\n') }),
  exe: (name = 'se-wiz.exe') => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.from('MZ binary') }),
  eicar: (name = 'se-eicar.pdf', mimeType = 'application/pdf') => ({ name, mimeType, buffer: Buffer.from('X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR' + '-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*') }),
  corrupt: (name = 'se-corrupt.pdf', mimeType = 'application/pdf') => ({ name, mimeType, buffer: Buffer.from([0, 1, 2, 3, 255, 254]) }),
  big: (name = 'se-big.pdf', mimeType = 'application/pdf') => ({ name, mimeType, buffer: Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(1_200_000, 65)]) }),
  exactly1mb: (name = 'se-1mb.pdf', mimeType = 'application/pdf') => ({ name, mimeType, buffer: Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(1024 * 1024 - 9, 65)]) }),
  empty: (name = 'se-empty.pdf', mimeType = 'application/pdf') => ({ name, mimeType, buffer: Buffer.alloc(0) }),
};
export type F = ReturnType<typeof file.pdf>;

// ---------- opening the wizard ----------

export async function openWizard(page: Page, opts: { realScan?: boolean } = {}): Promise<W> {
  const w: W = { page, saves: [], writes: [], realScan: opts.realScan ?? false, scans: [] };
  await page.route('**/*', async (route) => {
    const r = route.request();
    if (r.method() === 'GET' || r.method() === 'OPTIONS' || !/flexcappro/.test(r.url())) return route.continue();
    if (/\/auth\/documents\/scan-for-malware/.test(r.url())) {
      if (w.realScan) return route.continue();
      const name = (r.postData() ?? '').match(/filename="([^"]*)"/)?.[1] ?? 'file';
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'File is safe.', data: name }) });
    }
    if (/\/auth\/users\/save$/.test(r.url())) {
      try { w.saves.push(JSON.parse(r.postData() ?? '{}')); } catch { w.saves.push({}); }
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'Saved', data: { id: 999999, businessId: 999999 } }) });
    }
    w.writes.push(`${r.method()} ${r.url()}`);
    return route.abort();
  });
  page.on('response', async (res) => {
    if (res.request().method() === 'POST' && /scan-for-malware/.test(res.url()) && w.realScan) {
      const body = await res.json().catch(() => ({}));
      w.scans.push({ status: res.status(), message: String(body?.message ?? '') });
    }
  });
  await page.addInitScript((d) => sessionStorage.setItem('newEntityDraft', JSON.stringify(d)), DRAFT);
  await page.goto('/airlines/onBoarding');
  await expect(page.locator('#businessLegalNameInput')).toBeVisible({ timeout: 20000 });
  return w;
}

/** Open the wizard and fill every earlier step with valid data (all answered locally) until `step` is showing. */
export async function openWizardAt(page: Page, step: Step): Promise<W> {
  const w = await openWizard(page);
  const idx = ORDER.indexOf(step);
  const filler: Record<string, (w: W) => Promise<void>> = { biz: fillBiz, clic: fillDoc, aoa: fillDoc, sh: fillStakeholders, as: fillSignatory, bank: fillBanks, admin: fillAdmin, inv: fillInvoices, comp: fillCompliance };
  for (let i = 0; i < idx; i++) {
    await filler[ORDER[i]](w);
    await proceed(w);
  }
  return w;
}

export async function proceed(w: W) {
  const before = w.saves.length;
  await w.page.getByRole('button', { name: /Save and Proceed/ }).click();
  await w.page.waitForTimeout(400);
  // The next step needs a moment to render after a successful save.
  if (w.saves.length > before) await w.page.waitForTimeout(900);
}
/** true when the last Save and Proceed was accepted (a draft save was sent). */
export const advanced = (w: W, savesBefore: number) => w.saves.length > savesBefore;

// ---------- generic field helpers ----------

export const fld = (page: Page, fcn: string): Locator => page.locator(`[formcontrolname="${fcn}"]`).first();
/** The validation message under a field. */
export const errorOf = (page: Page, fcn: string): Locator => fld(page, fcn).locator('xpath=ancestor::div[contains(@class,"col-")][1]').locator('.text-danger');
export async function errorText(page: Page, fcn: string): Promise<string> {
  const e = errorOf(page, fcn);
  return (await e.count()) > 0 ? ((await e.first().innerText()) ?? '').trim() : '';
}
export async function allErrors(page: Page): Promise<string[]> {
  return (await page.locator('.text-danger:visible').allInnerTexts()).map((s) => s.trim()).filter((s) => s.length > 1);
}
const DATE_FIELDS = new Set(['dateOfBirth']);
export async function setValue(page: Page, fcn: string, value: string) {
  const el = fld(page, fcn);
  if (DATE_FIELDS.has(fcn)) await el.focus(); // the field turns into a date picker on focus
  await el.fill(value);
}
export async function touch(page: Page, fcn: string) {
  await fld(page, fcn).focus();
  await fld(page, fcn).blur();
}
const SELECT_FIELDS = new Set(['establishmentType', 'idType', 'accountCurrency', 'settlementCurrency']);
/** Type every non-null value; clear the fields the scenario set to null. Select fields are handled by the caller. */
async function applyValues(page: Page, vals: Record<string, string | null>, ov: Record<string, string | null>) {
  for (const [k, v] of Object.entries(vals)) if (v !== null && !SELECT_FIELDS.has(k)) await setValue(page, k, v);
  for (const [k, v] of Object.entries(ov)) if (v === null && !SELECT_FIELDS.has(k)) await fld(page, k).fill('');
}
export const valueOf = (page: Page, fcn: string) => fld(page, fcn).inputValue();
export const maxLengthOf = (page: Page, fcn: string) => fld(page, fcn).getAttribute('maxlength');

/** Mount point for a file field: the wrapper that shows the placeholder, the chosen file name and any message. */
export const wrapperOf = (input: Locator): Locator => input.locator('xpath=ancestor::div[contains(@class,"col-")][1]');

/**
 * Choose a file. Returns what the page showed: the attached file name (empty if none) and the visible messages for that field.
 * With w.realScan the real virus scan runs; a scan rate limit ("Too many requests... N seconds") is waited out and retried.
 */
export async function chooseFile(w: W, inputSel: string, f: F): Promise<{ attached: string; messages: string[]; scanned: boolean }> {
  const page = w.page;
  const input = page.locator(inputSel).first();
  for (let attempt = 0; attempt < 4; attempt++) {
    const scan = w.realScan ? page.waitForResponse((r) => /scan-for-malware/.test(r.url()), { timeout: 8000 }).catch(() => null) : Promise.resolve(null);
    await input.setInputFiles(f);
    const res = await scan;
    await page.waitForTimeout(w.realScan ? 1500 : 700);
    const messages = await wrapperOf(input).locator('.text-danger, small').allInnerTexts();
    const all = [...messages, ...(await page.locator('.swal2-popup:visible').allInnerTexts())].map((s) => s.trim()).filter(Boolean);
    const limit = all.map((m) => m.match(/try again in (\d+) seconds/i)).find(Boolean);
    if (limit && attempt < 3) { await page.waitForTimeout((Number(limit[1]) + 2) * 1000); continue; }
    const isFile = (t: string) => /\.[A-Za-z0-9]{2,5}$/.test(t);
    let attached = (await wrapperOf(input).locator('a').allInnerTexts()).map((t) => t.trim()).filter(isFile).join(' ');
    if (!attached) attached = (await wrapperOf(input).locator('input[type=text]').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value.trim()))).filter(isFile).join(' ');
    return { attached, messages: all, scanned: Boolean(res) };
  }
  throw new Error('upload scan stayed rate-limited');
}

// ---------- Business Info ----------

export const BIZ_VALID = {
  commercialLicenseNumber: 'RE7437853878348', businessTrn: 'REH93949234', address2: 'Near Al Barsha', zipCode: '687376', mobileNumber: '666464566',
  vatRegistrationNumber: 'RE9838948932948', websiteAddress: 'www.rehanairlines.com', yearsInBusiness: '8', natureOfBusiness: 'Airline / Air Cargo Services',
  annualProjectedVolume: '50000', expectedMonthlyTransVolume: '50000', averageTransVolume: '50000', maxDailyVolume: '50000', highestSingleTransactionValue: '50000',
  numberOfOutlets: '1', numberOfEmployees: '10',
} as const;
export const AMOUNTS = ['annualProjectedVolume', 'expectedMonthlyTransVolume', 'averageTransVolume', 'maxDailyVolume', 'highestSingleTransactionValue'] as const;

/** Fill Business Info. `ov[fcn] = null` leaves that field empty; a string replaces the default. `logo: false` skips the logo. */
export async function fillBiz(w: W, ov: Record<string, string | null> = {}, opts: { logo?: boolean } = {}) {
  const page = w.page;
  const vals: Record<string, string | null> = { ...BIZ_VALID, ...ov };
  await applyValues(page, vals, ov);
  if (!('establishmentType' in ov)) await fld(page, 'establishmentType').selectOption({ index: 1 });
  if (opts.logo !== false) await chooseFile(w, 'input[type=file]', file.png());
}

// ---------- Commercial License / Articles of Association ----------

export async function fillDoc(w: W) { await chooseFile(w, 'input[type=file]', file.pdf()); }

// ---------- Stakeholders ----------

export const SH_VALID = { name: 'Sergey Kovalenko', dateOfBirth: '1985-03-15', nationality: 'Russian', residency: 'United Arab Emirates', sharePercentage: '100', idNumber: 'A1234567' };
export async function fillStakeholderForm(w: W, ov: Record<string, string | null> = {}, opts: { idCopy?: boolean; idType?: string } = {}) {
  const page = w.page;
  const vals: Record<string, string | null> = { ...SH_VALID, ...ov };
  // Choose the ID type first: changing it afterwards can clear the ID Number.
  if (!('idType' in ov)) await fld(page, 'idType').selectOption({ label: opts.idType ?? 'Passport' });
  await applyValues(page, vals, ov);
  if (opts.idCopy !== false) await chooseFile(w, '#idCopyInput', file.pdf());
}
export const addStakeholderButton = (page: Page) => page.getByRole('button', { name: /ADD STAKEHOLDER/ });
export const stakeholderRows = (page: Page) => page.locator('table.stakeholder-custom-table tbody tr:not(.empty-row)');
export async function addStakeholder(w: W, ov: Record<string, string | null> = {}) {
  await fillStakeholderForm(w, ov);
  await addStakeholderButton(w.page).click();
  await w.page.waitForTimeout(700);
}
export async function fillStakeholders(w: W) { await addStakeholder(w); }

// ---------- Authorized Signatory ----------

export const AS_VALID = { name: 'Rehan', designation: 'Head of Management', email: 'rehan.airlines@rehanairlines.com', dateOfBirth: '1980-01-10', nationality: 'Emirati', residency: 'United Arab Emirates', idNumber: '784198012345671' };
export async function fillSignatory(w: W, ov: Record<string, string | null> = {}) {
  const page = w.page;
  const vals: Record<string, string | null> = { ...AS_VALID, ...ov };
  // Choose the ID type first: changing it afterwards clears the ID Number (live behaviour on this step).
  if (!('idType' in ov)) await fld(page, 'idType').selectOption({ label: 'Emirates ID' });
  await applyValues(page, vals, ov);
}

// ---------- Bank accounts ----------

export const BANK_VALID = { bankIdentifierNumber: 'AE278347873827842378347', accountNumber: '1234567890123', accountName: 'Rehan Airlines LLC', bankBranch: 'Sheikh Zayed Road Branch', bankEmirate: 'Dubai' };
export const bankNameSelect = (page: Page) => page.locator('ng-select[formcontrolname=bankName]');
export async function pickBank(page: Page, text?: string) {
  await bankNameSelect(page).click();
  const opts = page.locator('.ng-dropdown-panel .ng-option');
  await expect(opts.first()).toBeVisible();
  if (text) await opts.filter({ hasText: text }).first().click();
  else await opts.first().click();
}
export async function fillBankForm(w: W, ov: Record<string, string | null> = {}, opts: { bank?: boolean; letter?: boolean } = {}) {
  const page = w.page;
  const vals: Record<string, string | null> = { ...BANK_VALID, ...ov };
  const noBank = ov.bankName === null;
  const forText = { ...vals };
  const ovText = { ...ov };
  if (noBank) { delete forText.bankName; delete ovText.bankName; }
  await applyValues(page, forText, ovText);
  if (opts.bank !== false && !noBank) await pickBank(page);
  if (!('accountCurrency' in ov)) await fld(page, 'accountCurrency').selectOption({ label: 'AED' });
  if (!('settlementCurrency' in ov)) await fld(page, 'settlementCurrency').selectOption({ label: 'AED' });
  if (opts.letter !== false) await chooseFile(w, 'input[type=file]', file.pdf());
}
export const addAccountButton = (page: Page) => page.getByRole('button', { name: /Add Account|Update Account/ });
export const bankRows = (page: Page) => page.locator('table tbody tr').filter({ hasNot: page.locator('td[colspan]') });
export async function addBank(w: W, ov: Record<string, string | null> = {}) {
  await fillBankForm(w, ov);
  await addAccountButton(w.page).click();
  await w.page.waitForTimeout(700);
}
export async function fillBanks(w: W) { await addBank(w); }

// ---------- Account Admin ----------

export const ADMIN_VALID = { adminName: 'Dinesh', adminContactNumber: '501234567', adminEmailAddress: 'admin@qaautomation.com', adminCivilId: '784199012345671' };
export async function fillAdmin(w: W, ov: Record<string, string | null> = {}, opts: { copy?: boolean } = {}) {
  const page = w.page;
  const vals: Record<string, string | null> = { ...ADMIN_VALID, ...ov };
  await applyValues(page, vals, ov);
  if (opts.copy !== false) await chooseFile(w, '#file-adminDoc', file.pdf());
}

// ---------- Invoice templates ----------

export async function fillInvoices(w: W) {
  await chooseFile(w, '#invoiceTemplate', file.pdf());
  await chooseFile(w, '#invoiceCsvTemplate', file.csv());
}

// ---------- Compliance / Review ----------

export async function fillCompliance(w: W, answer: 'Yes' | 'No' = 'No') {
  for (const n of ['pepDeclaration', 'sanctionA', 'sanctionB']) await w.page.locator(`input[formcontrolname=${n}]`).nth(answer === 'Yes' ? 0 : 1).check({ force: true });
}
export const submitOnboarding = (page: Page) => page.getByRole('button', { name: 'Submit Onboarding' });
export const reviewText = async (page: Page) => (await page.locator('body').innerText()).replace(/[ \t]+/g, ' ');
export const currentStepText = async (page: Page) => (await page.locator('.timeline-row .title.current-title').allInnerTexts()).join(' ').trim();

// ---------- Terms & Conditions tick box (Review page) and the left stepper ----------

export const termsBox = (page: Page) => page.locator('.custom-checkbox').first();
export async function acceptTerms(page: Page) {
  await termsBox(page).click();
  await page.waitForTimeout(300);
}
export async function termsChecked(page: Page): Promise<boolean> {
  const cls = (await termsBox(page).getAttribute('class')) ?? '';
  return /checked|active|selected|ticked/i.test(cls);
}
/** One entry per stepper row: its title, whether it is the current one and how its circle looks (the state classes of the circle). */
export async function stepStates(page: Page): Promise<{ text: string; current: boolean; look: string }[]> {
  return page.locator('.timeline-row').evaluateAll((rows) =>
    rows.map((r) => {
      const circle = r.querySelector('.big-circle');
      const look = [...(circle?.classList ?? [])].filter((c) => !/^(big-circle|d-flex|align-items-center|justify-content-center|cursor-pointer)$/.test(c)).join(' ') || 'pending';
      return { text: (r.querySelector('.title')?.textContent ?? '').trim(), current: /current/.test(look), look };
    }),
  );
}
export async function stepState(page: Page, text: string): Promise<string> {
  return (await stepStates(page)).find((s) => s.text.includes(text))?.look ?? 'missing';
}
export const stepText = currentStepText;

/** Standard checks for scripts: nothing may reach UAT. */
export function expectNoWrites(w: W) {
  expect(w.writes, 'no write other than the locally answered draft save').toEqual([]);
}

// ---------- Upload slots: replace / clear scenarios ----------

export type Slot = {
  step: Step;
  input: string;
  /** Fill the whole form of the step, including this file. */
  fill: (w: W) => Promise<void>;
  /** Try to complete the step; true when it went through (or, for Add buttons, when a row was added). */
  submit: (w: W) => Promise<boolean>;
  good: (name: string) => F;
  isLogo?: boolean;
};
const viaProceed = async (w: W) => { const b = w.saves.length; await proceed(w); return advanced(w, b); };
export const SLOTS: Record<string, Slot> = {
  logo: { step: 'biz', input: 'input[type=file]', fill: (w) => fillBiz(w), submit: viaProceed, good: (n) => file.png(n), isLogo: true },
  clic: { step: 'clic', input: 'input[type=file]', fill: fillDoc, submit: viaProceed, good: (n) => file.pdf(n) },
  aoa: { step: 'aoa', input: 'input[type=file]', fill: fillDoc, submit: viaProceed, good: (n) => file.pdf(n) },
  idcopy: { step: 'sh', input: '#idCopyInput', fill: (w) => fillStakeholderForm(w), submit: async (w) => { const n = await stakeholderRows(w.page).count(); await addStakeholderButton(w.page).click(); await w.page.waitForTimeout(700); return (await stakeholderRows(w.page).count()) > n; }, good: (n) => file.pdf(n) },
  letter: { step: 'bank', input: 'input[type=file]', fill: (w) => fillBankForm(w), submit: async (w) => { const n = await bankRows(w.page).count(); await addAccountButton(w.page).click(); await w.page.waitForTimeout(700); return (await bankRows(w.page).count()) > n; }, good: (n) => file.pdf(n) },
  eid: { step: 'admin', input: '#file-adminDoc', fill: (w) => fillAdmin(w), submit: viaProceed, good: (n) => file.pdf(n) },
  invpdf: { step: 'inv', input: '#invoiceTemplate', fill: async (w) => { await chooseFile(w, '#invoiceTemplate', file.pdf()); await chooseFile(w, '#invoiceCsvTemplate', file.csv()); }, submit: viaProceed, good: (n) => file.pdf(n) },
  invcsv: { step: 'inv', input: '#invoiceCsvTemplate', fill: async (w) => { await chooseFile(w, '#invoiceTemplate', file.pdf()); await chooseFile(w, '#invoiceCsvTemplate', file.csv()); }, submit: viaProceed, good: (n) => file.csv(n) },
};
/** Name of the file the slot shows ('' when none). */
export async function slotName(page: Page, s: Slot): Promise<string> {
  if (s.isLogo) { const t = ((await page.locator('#businessLogoInput').getAttribute('title')) ?? '').trim(); return /^Business Logo [*]/.test(t) ? '' : t; }
  const a = page.locator(s.input).first().locator('xpath=..').locator('a');
  return (await a.count()) > 0 ? (await a.first().innerText()).trim() : '';
}
export const slotClear = (page: Page, s: Slot): Locator => s.isLogo ? page.locator('i[title="Clear selected file"]') : page.locator(s.input).first().locator('xpath=..').locator('i.bi-x-circle');
/** The "OK" button of the message box the app opens after a failed save. */
export async function dismissMessageBox(page: Page) {
  const box = page.locator('.swal2-popup:visible');
  if (await box.count()) await box.getByRole('button').first().click();
  await page.waitForTimeout(300);
}
export const messageBoxText = async (page: Page) => (await page.locator('.swal2-popup:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' ').trim();
