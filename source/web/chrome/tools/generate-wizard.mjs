// Generates the onboarding-wizard scripts of the Supplier Entity module (one spec per manual case) and the matching document fragments,
// all from tools/wizard-cases.mjs, so scripts, test-case document, catalog and coverage rows cannot drift apart.
//   node tools/generate-wizard.mjs <fragmentsDir>
// Known defects (tools/wizard-known.json: { "<scenario id>": "KI-SE-00x" }) add the @known-defect tag to a script's title.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { cases } from './wizard-cases.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const ExcelJS = require('exceljs');
const root = path.resolve(here, '../../../..');
const specDir = path.join(root, 'source/web/chrome/specs/Supplier Entity');
const outDir = path.resolve(process.argv[2] ?? path.join(here, 'out'));
fs.mkdirSync(outDir, { recursive: true });
const known = fs.existsSync(path.join(here, 'wizard-known.json')) ? JSON.parse(fs.readFileSync(path.join(here, 'wizard-known.json'), 'utf8')) : {};

// ---------- manual rows ----------
const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(path.join(root, 'knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx'));
const ws = wb.worksheets.find((w) => w.name === 'Supplier Entity');
const manual = {};
const order = [];
let section = '';
ws.eachRow((r) => {
  const v = r.values.slice(1).map((x) => String(x?.text ?? x ?? '').trim());
  if (/^TC_/.test(v[0])) { manual[v[0]] = { id: v[0], section, desc: v[2], type: v[3], pri: v[4], steps: v[5], data: v[6], exp: v[7] }; order.push(v[0]); }
  else if (v[0] && v.slice(1).every((x) => !x) && !/^Test Case ID/.test(v[0])) section = v[0];
});
const wizardManual = order.filter((id) => /^ONBOARDING/.test(manual[id].section));
const mine = new Map();
for (const c of cases) { if (mine.has(c.manual)) throw new Error('duplicate case ' + c.manual); if (!manual[c.manual]) throw new Error('not in manual: ' + c.manual); mine.set(c.manual, c); }
const missing = wizardManual.filter((id) => !mine.has(id));
if (missing.length) throw new Error('manual wizard cases without a scenario: ' + missing.join(', '));
if (mine.size !== wizardManual.length) throw new Error(`count ${mine.size} vs ${wizardManual.length}`);

// ---------- names ----------
const up = (s) => s.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '');
const CUSTOM_SLUG = { 'sh-add-two': 'MULTIPLE-STAKEHOLDERS-LISTED', 'sh-edit-remove': 'STAKEHOLDER-EDIT-AND-REMOVE', 'sh-sum-over': 'SHARES-OVER-100-REJECTED', 'sh-sum-exact': 'SHARES-EXACTLY-100-ACCEPTED', 'sh-min': 'AT-LEAST-ONE-STAKEHOLDER-REQUIRED', 'as-no-upload': 'NO-ID-COPY-UPLOAD-ON-SIGNATORY', 'bank-add-two': 'MULTIPLE-BANK-ACCOUNTS-LISTED', 'bank-min': 'AT-LEAST-ONE-BANK-ACCOUNT-REQUIRED', 'tnc-accept': 'ACCEPT-TERMS-AND-SUBMIT', 'tnc-required': 'SUBMIT-WITHOUT-TERMS-BLOCKED', 'tnc-content': 'TERMS-CONTENT-READABLE', 'tnc-persist': 'TERMS-ACCEPTANCE-KEPT', 'comp-complete': 'COMPLETE-DECLARATIONS-PROCEED', 'comp-incomplete': 'INCOMPLETE-DECLARATIONS-BLOCKED', 'comp-icon': 'STEPPER-ICON-COMPLETED', 'review-data': 'REVIEW-SHOWS-ALL-DATA', 'review-edit-links': 'EDIT-LINKS-OPEN-RIGHT-STEP', 'review-edit-updates': 'EDITED-VALUE-UPDATES-REVIEW', 'review-incomplete-blocked': 'INCOMPLETE-STEP-BLOCKS-SUBMIT', 'step-percent': 'PERCENTAGE-INCREASES', 'step-icons': 'ICONS-SHOW-STATES', 'step-save-blocked': 'SAVE-BLOCKED-UNTIL-VALID', 'step-previous': 'PREVIOUS-KEEPS-DATA', 'step-url': 'URL-CANNOT-SKIP-AHEAD', 'step-back-nav': 'STEPPER-BACK-NAVIGATION' };
const slugOf = (c) => {
  const L = up(c.label ?? '');
  switch (c.kind) {
    case 'valid': case 'select-valid': case 'country-valid': case 'bank-valid': return `VALID-${L}-ACCEPTED`;
    case 'empty': return `EMPTY-${L}-REJECTED`;
    case 'inject': case 'bank-inject': return `SCRIPT-IN-${L}-INERT`;
    case 'maxlen': case 'bank-long': return `${L}-MAX-LENGTH-ENFORCED`;
    case 'format': return c.neg ? `NEGATIVE-OR-ZERO-${L}-REJECTED` : c.checksum ? `${L}-INVALID-REJECTED` : `INVALID-${L}-REJECTED`;
    case 'numeric': return `NON-NUMERIC-${L}-REJECTED`;
    case 'dup': return `DUPLICATE-${L}-REJECTED`;
    case 'options': return `${L}-OPTIONS-COMPLETE`;
    case 'country-always': return 'COUNTRY-ALWAYS-SELECTED';
    case 'country-options': return 'COUNTRY-IS-A-FIXED-VALUE';
    case 'currency-always': return `${L}-CURRENCY-ALWAYS-SELECTED`;
    case 'cross': return `${L}-CONSISTENCY-HANDLED`;
    case 'dob-future': return 'FUTURE-DATE-OF-BIRTH-REJECTED';
    case 'dob-minor': return 'UNDERAGE-DATE-OF-BIRTH-HANDLED';
    case 'up-clean': return `${L}-CLEAN-FILE-ACCEPTED`;
    case 'up-required': return `${L}-REQUIRED`;
    case 'up-eicar': return `${L}-MALWARE-REJECTED`;
    case 'up-unsupported': return `${L}-UNSUPPORTED-FORMAT-REJECTED`;
    case 'up-big': return `${L}-OVERSIZE-REJECTED`;
    case 'up-corrupt': return `${L}-CORRUPT-FILE-REJECTED`;
    case 'blocked': return `${L}-BLOCKED`;
    default: return CUSTOM_SLUG[c.kind] ?? up(c.kind);
  }
};
const idOf = (c) => `SE-WIZ-${c.manual.replace(/^TC_/, '').replace(/_/g, '-')}-${slugOf(c)}`;

const STEP_NAME = { biz: 'Business Info', clic: 'Commercial License', aoa: 'Articles of Association', sh: 'Stakeholder Details', as: 'Authorized Signatory Details', bank: 'Bank Account Details', admin: 'Account Admin', inv: 'Upload Invoice Templates', comp: 'Compliance', review: 'Review & Submit', draft: 'Save as Draft and Resume' };
const L = (c) => c.label;
const titleOf = (c) => {
  switch (c.kind) {
    case 'valid': case 'select-valid': case 'bank-valid': return `A valid ${L(c)} is accepted with no validation error`;
    case 'empty': return `An empty ${L(c)} shows a "required" message and the step cannot be completed`;
    case 'inject': case 'bank-inject': return `A script in ${L(c)} runs nothing and is never rendered as markup (it is stripped or rejected)`;
    case 'maxlen': return `${L(c)} cannot be longer than its limit of ${c.max} characters`;
    case 'bank-long': return `A very long text in ${L(c)} is handled without selecting anything or breaking the page`;
    case 'format': return c.neg ? `A negative or zero ${L(c)} (${c.bad.join(' / ')}) is rejected with a message and the step cannot be completed` : `An invalid ${L(c)} (${c.bad.join(' / ')}) is rejected with a message and the step cannot be completed`;
    case 'numeric': return `Letters in ${L(c)} are not accepted`;
    case 'dup': return `A ${L(c)} that is already used is rejected (needs a real save)`;
    case 'options': return `${L(c)} offers its complete list of options with no duplicates or blanks`;
    case 'country-valid': return 'Country holds United Arab Emirates with no validation error';
    case 'country-always': return 'Country always has a value (United Arab Emirates, read-only), so it can never be left unselected';
    case 'country-options': return 'Country is a fixed read-only value, not a list, so there are no options to compare';
    case 'currency-always': return `The currency of ${L(c)} is always selected (AED), so it can never be left unselected`;
    case 'cross': return `A value of ${L(c)} that disagrees with the related volume fields is handled cleanly (flagged, or accepted when there is no such rule)`;
    case 'dob-future': return 'A Date of Birth in the future is rejected with a message and the step cannot be completed';
    case 'dob-minor': return 'A Date of Birth that makes the person 16 years old is handled cleanly (rejected if a minimum-age rule applies)';
    case 'up-clean': return `A clean file is scanned and accepted for ${L(c)}`;
    case 'up-required': return `${L(c)} is mandatory: without a file the step cannot be completed`;
    case 'up-eicar': return `The EICAR test file is detected and rejected for ${L(c)} with a clear message`;
    case 'up-unsupported': return `A file in an unsupported format (.exe) is rejected for ${L(c)} with a message naming the allowed formats`;
    case 'up-big': return `A file larger than 1 MB is rejected for ${L(c)} with a size message`;
    case 'up-corrupt': return `A corrupted file is rejected for ${L(c)} with a clear message`;
    case 'blocked': return `${c.topic[0].toUpperCase()}${c.topic.slice(1)} (blocked)`;
    case 'sh-add-two': return 'Two stakeholders (60% and 40%) are added and both are listed with all their details';
    case 'sh-edit-remove': return 'An added stakeholder can be edited and removed and the table follows';
    case 'sh-sum-over': return 'Shares that add up to more than 100% (70% + 50%) are rejected and the step cannot be completed';
    case 'sh-sum-exact': return 'Shares that add up to exactly 100% (60% + 40%) are accepted and the user moves on to the next step';
    case 'sh-min': return 'With no stakeholder added the step cannot be completed and a message asks for one';
    case 'as-no-upload': return 'The Authorized Signatory step has no ID Copy upload (so there is nothing to scan)';
    case 'bank-add-two': return 'Two bank accounts are added and both are listed with all their details';
    case 'bank-min': return 'With no bank account added the step cannot be completed and a message asks for one';
    case 'tnc-accept': return 'Accepting the Terms & Conditions and pressing Submit Onboarding sends a complete (non-draft) submission';
    case 'tnc-required': return 'Submit Onboarding without accepting the Terms & Conditions is blocked with a message';
    case 'tnc-content': return 'The Terms & Conditions and Privacy Policy content opens and is readable';
    case 'tnc-persist': return 'The accepted Terms & Conditions stay accepted after going back and forward';
    case 'comp-complete': return 'Answering all compliance declarations lets the user proceed to Review & Submit';
    case 'comp-incomplete': return 'With the compliance declarations unanswered the step cannot be completed and a message says why';
    case 'comp-icon': return 'The Compliance step shows a completed indicator in the stepper once its declarations are answered';
    case 'review-data': return 'The Review & Submit page shows the data entered in every step';
    case 'review-edit-links': return 'Each Edit link on the Review page opens its own step';
    case 'review-edit-updates': return 'A value edited from the Review page shows updated on the Review page again';
    case 'review-incomplete-blocked': return 'An incomplete mandatory step cannot be passed on the way back to submitting';
    case 'step-percent': return 'The profile completion percentage rises with every completed step and reaches 100% at Review & Submit';
    case 'step-icons': return 'The stepper shows one current step, completed steps and pending steps differently';
    case 'step-save-blocked': return 'Save and Proceed does not move on while one mandatory field is invalid, and nothing already typed is lost';
    case 'step-previous': return 'Previous returns to the earlier step with the data and files still there';
    case 'step-url': return 'Opening the onboarding address directly never skips ahead of the first incomplete step';
    case 'step-back-nav': return 'A completed step can be reopened from the stepper without losing data';
    default: throw new Error('no title for ' + c.kind);
  }
};
const TYPE_BY_KIND = { maxlen: 'Edge', numeric: 'Edge', cross: 'Edge', 'dob-future': 'Edge', 'dob-minor': 'Edge', 'up-big': 'Edge', 'up-corrupt': 'Edge', 'country-always': 'Edge', 'country-options': 'Edge', 'currency-always': 'Edge', 'bank-long': 'Edge', 'sh-sum-over': 'Edge', 'sh-sum-exact': 'Edge', 'step-url': 'Edge', 'step-back-nav': 'Edge', 'tnc-persist': 'Edge', 'comp-icon': 'Edge', 'step-icons': 'Edge' };
const DIMS = { valid: 'FD', 'select-valid': 'FD', 'bank-valid': 'FD', empty: 'NU', inject: 'ND', 'bank-inject': 'ND', maxlen: 'NB', 'bank-long': 'NB', format: 'ND', numeric: 'NB', dup: 'ND', options: 'FDU', 'country-valid': 'FD', 'country-always': 'NS', 'country-options': 'U', 'currency-always': 'NS', cross: 'NBD', 'dob-future': 'NB', 'dob-minor': 'NB', 'up-clean': 'FDI', 'up-required': 'NU', 'up-eicar': 'NI', 'up-unsupported': 'ND', 'up-big': 'NB', 'up-corrupt': 'NB', blocked: 'F', 'sh-add-two': 'FD', 'sh-edit-remove': 'FS', 'sh-sum-over': 'NBD', 'sh-sum-exact': 'FBD', 'sh-min': 'NS', 'as-no-upload': 'F', 'bank-add-two': 'FD', 'bank-min': 'NS', 'tnc-accept': 'FIRg', 'tnc-required': 'NU', 'tnc-content': 'FU', 'tnc-persist': 'S', 'comp-complete': 'FRg', 'comp-incomplete': 'NU', 'comp-icon': 'US', 'review-data': 'FDRg', 'review-edit-links': 'FSRg', 'review-edit-updates': 'FSD', 'review-incomplete-blocked': 'NS', 'step-percent': 'FSU', 'step-icons': 'US', 'step-save-blocked': 'NS', 'step-previous': 'SD', 'step-url': 'NS', 'step-back-nav': 'SD' };

// ---------- script templates ----------
const q = (s) => JSON.stringify(s);
const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k));
const obj = (o) => `{ ${Object.entries(o).map(([k, v]) => `${key(k)}: ${v === null ? 'null' : q(v)}`).join(', ')} }`;
const PAYLOAD = '<script>alert(1)</script>';
const FILL = {
  biz: (ov, opt) => `await fillBiz(w, ${obj(ov)}${opt ? `, ${opt}` : ''});`,
  as: (ov) => `await fillSignatory(w, ${obj(ov)});`,
  admin: (ov, opt) => `await fillAdmin(w, ${obj(ov)}${opt ? `, ${opt}` : ''});`,
  sh: (ov, opt) => `await fillStakeholderForm(w, ${obj(ov)}${opt ? `, ${opt}` : ''});`,
  bank: (ov, opt) => `await fillBankForm(w, ${obj(ov)}${opt ? `, ${opt}` : ''});`,
};
const ACT = {
  biz: 'const before = w.saves.length;\n  await proceed(w);', as: 'const before = w.saves.length;\n  await proceed(w);', admin: 'const before = w.saves.length;\n  await proceed(w);',
  clic: 'const before = w.saves.length;\n  await proceed(w);', aoa: 'const before = w.saves.length;\n  await proceed(w);', inv: 'const before = w.saves.length;\n  await proceed(w);',
  sh: 'await addStakeholderButton(page).click();\n  await page.waitForTimeout(600);', bank: 'await addAccountButton(page).click();\n  await page.waitForTimeout(600);',
};
const BLOCKED = {
  biz: `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`, as: `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`, admin: `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`,
  clic: `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`, aoa: `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`, inv: `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`,
  sh: `await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);`, bank: `await expect(bankRows(page), 'nothing is added to the table').toHaveCount(0);`,
};
const ISFILE = { png: 'file.png', jpg: 'file.jpg', pdf: 'file.pdf', csv: 'file.csv' };
const EXT = { png: ['png', 'image/png'], pdf: ['pdf', 'application/pdf'], csv: ['csv', 'text/csv'] };
const ANOTHER = { annualProjectedVolume: ['1000', 'Annual Projected Volume below the monthly volume (1000 against 50000 a month)'], expectedMonthlyTransVolume: ['99999999', 'monthly volume far above the annual volume'], averageTransVolume: ['99999999', 'average transaction above the highest single transaction'], maxDailyVolume: ['10', 'maximum daily volume below the highest single transaction'], highestSingleTransactionValue: ['1', 'highest single transaction below the average transaction'] };

function body(c) {
  const k = c.kind;
  const open = `const w = await openWizardAt(page, '${c.step}');`;
  switch (k) {
    case 'valid': return `${open}
  await setValue(page, ${q(c.fcn)}, ${q(c.value)});
  await touch(page, ${q(c.fcn)});
  expect(await valueOf(page, ${q(c.fcn)}), 'the value is kept').toBe(${q(c.value)});
  expect(await errorText(page, ${q(c.fcn)}), 'no validation message').toBe('');
  expectNoWrites(w);`;
    case 'select-valid': return `${open}
  await fld(page, ${q(c.fcn)}).selectOption({ label: ${q(c.value)} });
  const shown = await fld(page, ${q(c.fcn)}).evaluate((e) => (e as HTMLSelectElement).selectedOptions[0]?.textContent?.trim());
  expect(shown, 'the choice is kept').toBe(${q(c.value)});
  expect(await errorText(page, ${q(c.fcn)}), 'no validation message').toBe('');
  expectNoWrites(w);`;
    case 'empty': {
      const ov = { [c.fcn]: null };
      const optArg = c.fcn === 'idType' ? '' : '';
      return `${open}
  ${FILL[c.step](ov, optArg)}
  ${ACT[c.step]}
  expect.soft(await errorText(page, ${q(c.fcn)}), 'inline "required" message').toMatch(/required/i);
  ${BLOCKED[c.step].replace('expect(', 'expect.soft(').replace('await expect(', 'await expect.soft(')}
  expectNoWrites(w);`;
    }
    case 'inject': return `const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  ${open}
  await setValue(page, ${q(c.fcn)}, ${q(PAYLOAD)});
  await touch(page, ${q(c.fcn)});
  await page.waitForTimeout(300);
  const shown = await valueOf(page, ${q(c.fcn)});
  const message = await errorText(page, ${q(c.fcn)});
  expect(!shown.includes('<script') || message !== '', \`the script text must be stripped or rejected (field shows "\${shown}", message "\${message}")\`).toBe(true);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expectNoWrites(w);`;
    case 'maxlen': return `${open}
  await setValue(page, ${q(c.fcn)}, 'A'.repeat(300));
  const shown = await valueOf(page, ${q(c.fcn)});
  const message = await errorText(page, ${q(c.fcn)});
  expect(shown.length <= ${c.max} || message !== '', \`the field must stop at ${c.max} characters or show a message (it holds \${shown.length})\`).toBe(true);
  expectNoWrites(w);`;
    case 'numeric': return `${open}
  ${FILL[c.step]({ [c.fcn]: 'abc' })}
  const shown = await valueOf(page, ${q(c.fcn)});
  if (/[a-z]/i.test(shown)) {
    ${ACT[c.step]}
    expect(await errorText(page, ${q(c.fcn)}), 'letters need a message').not.toBe('');
    ${BLOCKED[c.step]}
  }
  expectNoWrites(w);`;
    case 'format': {
      const [first, ...rest] = c.bad;
      const check = (v) => c.neg
        ? `{
    const shown = await valueOf(page, ${q(c.fcn)});
    const filtered = !/^-|^0+$/.test(shown) && shown !== ${q(v)};
    if (!filtered) {
      expect(await errorText(page, ${q(c.fcn)}), 'a message for ${v.replace(/'/g, '')}').not.toBe('');
      ${c.step === 'sh' || c.step === 'bank' ? BLOCKED[c.step] : `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`}
    }
  }`
        : `{
    expect(await errorText(page, ${q(c.fcn)}), 'a message for ${v.replace(/'/g, '')}').not.toBe('');
    ${c.step === 'sh' || c.step === 'bank' ? BLOCKED[c.step] : `expect(advanced(w, before), 'the step cannot be completed').toBe(false);`}
  }`;
      const isAdd = c.step === 'sh' || c.step === 'bank';
      let s = `${open}
  ${FILL[c.step]({ [c.fcn]: first })}
  ${ACT[c.step]}
  ${check(first)}`;
      for (const v of rest) s += `
  await setValue(page, ${q(c.fcn)}, ${q(v)});
  ${isAdd ? ACT[c.step] : 'await proceed(w);'}
  ${check(v)}`;
      return s + `
  expectNoWrites(w);`;
    }
    case 'dup': return null;
    case 'bank-valid': return `${open}
  await pickBank(page, 'Emirates NBD');
  expect(await valueOf(page, 'bicCode'), 'the Swift/BIC code is filled in from the bank').not.toBe('');
  expect(await errorText(page, 'bankName'), 'no validation message').toBe('');
  expectNoWrites(w);`;
    case 'bank-inject': return `const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  ${open}
  await bankNameSelect(page).click();
  await bankNameSelect(page).locator('input[role=combobox]').fill(${q(PAYLOAD)});
  await page.waitForTimeout(500);
  expect(await page.locator('.ng-dropdown-panel .ng-option:not(.ng-option-disabled)').count(), 'the text selects no bank').toBe(0);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  await page.keyboard.press('Escape');
  await fillBankForm(w, {}, { bank: false });
  await addAccountButton(page).click();
  await expect(bankRows(page), 'an account without a bank cannot be added').toHaveCount(0);
  expectNoWrites(w);`;
    case 'bank-long': return `const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  ${open}
  await bankNameSelect(page).click();
  await bankNameSelect(page).locator('input[role=combobox]').fill('A'.repeat(300));
  await page.waitForTimeout(500);
  expect(await page.locator('.ng-dropdown-panel .ng-option:not(.ng-option-disabled)').count(), 'a 300-character text selects no bank').toBe(0);
  expect(pageErrors, 'no page error').toEqual([]);
  await page.keyboard.press('Escape');
  await expect(page.locator('#accountName'), 'the page still works').toBeVisible();
  expectNoWrites(w);`;
    case 'options': return `${open}
  const texts = (await fld(page, ${q(c.fcn)}).locator('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && !/\\*\\s*$/.test(s));
  expect(new Set(texts).size, \`no duplicate option in [\${texts.join(', ')}]\`).toBe(texts.length);
  ${c.exact ? `expect(texts).toEqual(${JSON.stringify(c.expect)});` : `for (const o of ${JSON.stringify(c.expect)}) expect(texts, \`option "\${o}"\`).toContain(o);`}
  expectNoWrites(w);`;
    case 'country-valid': return `${open}
  await expect(fld(page, 'country')).toHaveValue('United Arab Emirates');
  expect(await errorText(page, 'country')).toBe('');
  expectNoWrites(w);`;
    case 'country-always': return `${open}
  await expect(fld(page, 'country')).toHaveJSProperty('readOnly', true);
  await fillBiz(w);
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'country'), 'no Country message').toBe('');
  expect(advanced(w, before), 'a complete Business Info moves on').toBe(true);
  expectNoWrites(w);`;
    case 'country-options': return `${open}
  const el = fld(page, 'country');
  expect(await el.evaluate((e) => e.tagName)).toBe('INPUT');
  await expect(el).toHaveJSProperty('readOnly', true);
  await expect(el).toHaveValue('United Arab Emirates');
  expectNoWrites(w);`;
    case 'currency-always': return `${open}
  const sel = page.locator('[formcontrolname=volumeCurrency]').nth(${c.idx});
  await expect(sel.locator('option:checked')).toHaveText(/AED/);
  const texts = (await sel.locator('option').allInnerTexts()).map((s) => s.trim());
  expect(texts.every((s) => s.length > 0), 'no blank option').toBe(true);
  await setValue(page, ${q(c.fcn)}, '50000');
  expect((await allErrors(page)).filter((e) => /currenc/i.test(e)), 'no currency message').toEqual([]);
  expectNoWrites(w);`;
    case 'cross': {
      const [v, why] = ANOTHER[c.fcn];
      return `// Manual: either a warning/error or acceptance when there is no cross-field rule ("confirm with BA"). Observed: ${why}.
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  ${open}
  ${FILL.biz({ [c.fcn]: v })}
  const before = w.saves.length;
  await proceed(w);
  const flagged = !advanced(w, before);
  test.info().annotations.push({ type: 'observed', description: flagged ? 'inconsistent ${c.label} was flagged and blocked' : 'inconsistent ${c.label} was accepted (no cross-field rule)' });
  expect(pageErrors, 'no uncaught error').toEqual([]);
  expect(await page.locator('body').innerText(), 'no raw technical text').not.toMatch(/stack|exception|<html/i);
  if (flagged) expect(await errorText(page, ${q(c.fcn)}) !== '' || (await allErrors(page)).length > 0, 'a message explains why').toBe(true);
  expectNoWrites(w);`;
    }
    case 'dob-future': return `${open}
  const future = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  ${FILL[c.step]({ [c.fcn]: '__FUTURE__' }).replace('"__FUTURE__"', 'future')}
  const shown = await valueOf(page, 'dateOfBirth');
  ${c.step === 'as' ? ACT.as : ACT.sh}
  if (shown !== '') {
    expect(await errorText(page, 'dateOfBirth'), 'a message for a date in the future').not.toBe('');
    ${c.step === 'as' ? BLOCKED.as : BLOCKED.sh}
  }
  expectNoWrites(w);`;
    case 'dob-minor': return `// Manual: "validation error shown if a minimum-age rule applies" (rule to be confirmed with the BA). The result is recorded; the script only requires a clean handling.
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  ${open}
  const d = new Date(); d.setFullYear(d.getFullYear() - 16);
  ${FILL[c.step]({ [c.fcn]: '__MINOR__' }).replace('"__MINOR__"', 'd.toISOString().slice(0, 10)')}
  ${c.step === 'as' ? ACT.as : ACT.sh}
  const blocked = ${c.step === 'as' ? '!advanced(w, before)' : '(await stakeholderRows(page).count()) === 0'};
  test.info().annotations.push({ type: 'observed', description: blocked ? 'a 16-year-old is rejected' : 'a 16-year-old is accepted (no minimum-age rule)' });
  expect(pageErrors, 'no uncaught error').toEqual([]);
  expectNoWrites(w);`;
    case 'up-clean': {
      const [ext, mime] = EXT[c.ok] ?? ['png', 'image/png'];
      return `${open}
  w.realScan = true;
  const f = ${ISFILE[c.ok]}(${q(`se-clean.${ext}`)});
  const r = await chooseFile(w, ${q(c.sel)}, f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);`;
    }
    case 'up-required': {
      const fillNoFile = { biz: 'await fillBiz(w, {}, { logo: false });', sh: 'await fillStakeholderForm(w, {}, { idCopy: false });', bank: 'await fillBankForm(w, {}, { letter: false });', admin: 'await fillAdmin(w, {}, { copy: false });', clic: '', aoa: '' }[c.step];
      return `${open}
  ${fillNoFile}
  ${ACT[c.step]}
  const errors = await allErrors(page);
  expect(errors.some((e) => ${c.errKey} .test(e) && /required/i.test(e)), \`a "required" message for the file (messages: \${errors.join(' | ')})\`).toBe(true);
  ${BLOCKED[c.step]}
  expectNoWrites(w);`;
    }
    case 'up-eicar': {
      const [ext, mime] = EXT[c.ok] ?? ['jpg', 'image/jpeg'];
      return `${open}
  w.realScan = true;
  const r = await chooseFile(w, ${q(c.sel)}, file.eicar(${q(`se-eicar.${c.ok === 'png' ? 'jpg' : ext}`)}, ${q(c.ok === 'png' ? 'image/jpeg' : mime)}));
  expect(r.attached, 'the infected file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);`;
    }
    case 'up-unsupported': return `${open}
  w.realScan = true;
  const r = await chooseFile(w, ${q(c.sel)}, file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (${c.allowed})').toMatch(${c.unsupportedHint});
  expectNoWrites(w);`;
    case 'up-big': {
      const [ext, mime] = EXT[c.ok] ?? ['png', 'image/png'];
      return `${open}
  w.realScan = true;
  const r = await chooseFile(w, ${q(c.sel)}, file.big(${q(`se-big.${ext}`)}, ${q(mime)}));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\\s*MB|size/i);
  expectNoWrites(w);`;
    }
    case 'up-corrupt': {
      const [ext, mime] = EXT[c.ok] ?? ['png', 'image/png'];
      return `${open}
  w.realScan = true;
  const r = await chooseFile(w, ${q(c.sel)}, file.corrupt(${q(`se-corrupt.${ext}`)}, ${q(mime)}));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);`;
    }
    case 'blocked': return null;
    // ----- flows -----
    case 'sh-add-two': return `const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A', sharePercentage: '60' });
  await addStakeholder(w, { name: 'Stakeholder B', sharePercentage: '40', idNumber: 'B7654321' });
  await expect(stakeholderRows(page)).toHaveCount(2);
  const table = (await page.locator('table.stakeholder-custom-table tbody').innerText()).replace(/\\s+/g, ' ');
  for (const t of ['Stakeholder A', 'Stakeholder B', '60%', '40%', 'Passport', 'A1234567', 'B7654321', 'Russian', 'United Arab Emirates', '1985-03-15']) expect(table, \`table shows "\${t}"\`).toContain(t);
  expectNoWrites(w);`;
    case 'sh-edit-remove': return `const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A' });
  await expect(stakeholderRows(page)).toHaveCount(1);
  await stakeholderRows(page).first().locator('button[title=Edit]').click();
  await expect(fld(page, 'name'), 'the row is loaded into the form for editing').toHaveValue('Stakeholder A');
  await setValue(page, 'name', 'Stakeholder Edited');
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  await expect(stakeholderRows(page)).toHaveCount(1);
  await expect(stakeholderRows(page).first()).toContainText('Stakeholder Edited');
  await stakeholderRows(page).first().locator('button[title=Delete]').click();
  const confirm = page.locator('.swal2-confirm, .swal2-popup button:has-text("Yes"), .swal2-popup button:has-text("OK")').first();
  if (await confirm.isVisible().catch(() => false)) await confirm.click();
  await page.waitForTimeout(600);
  await expect(stakeholderRows(page), 'the row is removed').toHaveCount(0);
  expectNoWrites(w);`;
    case 'sh-sum-over': return `const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A', sharePercentage: '70' });
  await fillStakeholderForm(w, { name: 'Stakeholder B', sharePercentage: '50', idNumber: 'B7654321' });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(800);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  const rows = await stakeholderRows(page).count();
  if (rows === 2) {
    const before = w.saves.length;
    await proceed(w);
    expect(advanced(w, before), 'a total of 120% must not be accepted').toBe(false);
  }
  expect(rows === 1 || /100|total|exceed|share/i.test((await allErrors(page)).concat(await page.locator('.swal2-popup:visible').allInnerTexts()).join(' ')), \`a message about the 100% limit (messages: \${message})\`).toBe(true);
  expectNoWrites(w);`;
    case 'sh-sum-exact': return `const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A', sharePercentage: '60' });
  await addStakeholder(w, { name: 'Stakeholder B', sharePercentage: '40', idNumber: 'B7654321' });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'exactly 100% is accepted').toBe(true);
  await expect(fld(page, 'designation'), 'the Authorized Signatory step is showing').toBeVisible();
  expectNoWrites(w);`;
    case 'sh-min': return `const w = await openWizardAt(page, 'sh');
  const before = w.saves.length;
  await proceed(w);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(advanced(w, before), 'the step cannot be completed without a stakeholder').toBe(false);
  expect(message, 'a message asks for a stakeholder').toMatch(/stakeholder/i);
  expectNoWrites(w);`;
    case 'as-no-upload': return `// Manual: "confirm whether an ID Copy upload exists for the Authorized Signatory; if so apply the standard upload tests". LIVE: it does not exist.
  const w = await openWizardAt(page, 'as');
  await expect(fld(page, 'designation')).toBeVisible();
  expect(await page.locator('input[type=file]').count(), 'no file field on the Authorized Signatory step').toBe(0);
  expectNoWrites(w);`;
    case 'bank-add-two': return `const w = await openWizardAt(page, 'bank');
  await addBank(w, { accountNumber: '1111111111', accountName: 'Account A', bankIdentifierNumber: 'AE111111111111111111111' });
  await addBank(w, { accountNumber: '2222222222', accountName: 'Account B', bankIdentifierNumber: 'AE222222222222222222222' });
  await expect(bankRows(page)).toHaveCount(2);
  const table = (await page.locator('table tbody').innerText()).replace(/\\s+/g, ' ');
  for (const t of ['1111111111', '2222222222', 'Account A', 'Account B', 'AED', 'Sheikh Zayed Road Branch', 'Dubai']) expect(table, \`table shows "\${t}"\`).toContain(t);
  expectNoWrites(w);`;
    case 'bank-min': return `const w = await openWizardAt(page, 'bank');
  const before = w.saves.length;
  await proceed(w);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(advanced(w, before), 'the step cannot be completed without a bank account').toBe(false);
  expect(message, 'a message asks for an account').toMatch(/account/i);
  expectNoWrites(w);`;
    case 'tnc-accept': return `const w = await openWizardAt(page, 'review');
  await acceptTerms(page);
  const before = w.saves.length;
  await submitOnboarding(page).click();
  await page.waitForTimeout(1500);
  expect(w.saves.length, 'a submission is sent').toBeGreaterThan(before);
  const sent = w.saves.at(-1);
  expect(sent.isDraft, 'a final (non-draft) submission').toBe(false);
  expect(sent.businessDetails?.isAgreedTermsAndConditions, 'the acceptance is sent').toBe(true);
  // The submission was answered locally: nothing reached UAT.
  expectNoWrites(w);`;
    case 'tnc-required': return `const w = await openWizardAt(page, 'review');
  const before = w.saves.length;
  await submitOnboarding(page).click();
  await page.waitForTimeout(1200);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(w.saves.length, 'nothing is submitted').toBe(before);
  expect(message, 'a message asks for the acceptance').toMatch(/terms|accept|agree/i);
  expectNoWrites(w);`;
    case 'tnc-content': return `const w = await openWizardAt(page, 'review');
  for (const name of ['Terms & Conditions', 'Privacy Policy']) {
    const opened = page.context().waitForEvent('page', { timeout: 10000 });
    await page.getByRole('link', { name }).click();
    const tab = await opened;
    await tab.waitForLoadState('domcontentloaded');
    await tab.waitForTimeout(1500);
    const text = await tab.locator('body').innerText();
    expect(text.length, name + ' text is shown in a new tab').toBeGreaterThan(300);
    expect(text, name + ' is real text, not a placeholder').not.toMatch(/lorem ipsum/i);
    await tab.close();
  }
  expectNoWrites(w);`;
    case 'tnc-persist': return `const w = await openWizardAt(page, 'review');
  await acceptTerms(page);
  await page.getByText('Previous Step', { exact: false }).first().click();
  await page.waitForTimeout(900);
  await proceed(w);
  await expect(submitOnboarding(page)).toBeVisible();
  expect(await termsChecked(page), 'the acceptance is still ticked').toBe(true);
  expectNoWrites(w);`;
    case 'comp-complete': return `const w = await openWizardAt(page, 'comp');
  await fillCompliance(w, 'No');
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'the step is accepted').toBe(true);
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  expectNoWrites(w);`;
    case 'comp-incomplete': return `const w = await openWizardAt(page, 'comp');
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'unanswered declarations cannot be passed').toBe(false);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(message, 'a message says what is missing').not.toBe('');
  // Partly answered
  await page.locator('input[formcontrolname=pepDeclaration]').nth(1).check({ force: true });
  await proceed(w);
  expect(advanced(w, before), 'partly answered declarations cannot be passed').toBe(false);
  expectNoWrites(w);`;
    case 'comp-icon': return `const w = await openWizardAt(page, 'comp');
  const before = await stepState(page, 'Compliance');
  await fillCompliance(w, 'No');
  await proceed(w);
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  const after = await stepState(page, 'Compliance');
  test.info().annotations.push({ type: 'observed', description: \`Compliance step before: \${before}; after: \${after}\` });
  expect(after, 'the indicator of the Compliance step changes to completed').not.toBe(before);
  expect(after).toMatch(/complete|done|success|check|green/i);
  expectNoWrites(w);`;
    case 'review-data': return `const w = await openWizardAt(page, 'review');
  const text = await reviewText(page);
  const expected = ['QA AUTOMATION SUPPLIER 01', 'RE7437853878348', 'REH93949234', 'PO-56 STREET, GYNE BUILDING', 'Near Al Barsha', 'DUBAI', '687376', 'United Arab Emirates', '666464566', 'RE9838948932948', 'www.rehanairlines.com', 'LLC', 'Airline / Air Cargo Services', '50000', 'Sergey Kovalenko', '100%', 'Passport: A1234567', 'Rehan', 'Head of Management', 'rehan.airlines@rehanairlines.com', '784198012345671', 'Rehan Airlines LLC', '1234567890123', 'AE278347873827842378347', 'Sheikh Zayed Road Branch', 'Dinesh', 'admin@qaautomation.com', '784199012345671', 'PDF Invoice Template', 'CSV Invoice Template'];
  for (const t of expected) expect(text, \`the review shows "\${t}"\`).toContain(t);
  for (const s of ['Business Information', 'Commercial License', 'Articles of Association', 'Stakeholder Details', 'Bank Account Details', 'Authorized Signatory', 'Account Admin', 'Invoice Templates', 'Compliance Declarations']) expect(text, \`section "\${s}"\`).toContain(s);
  expectNoWrites(w);`;
    case 'review-edit-links': return `const w = await openWizardAt(page, 'review');
  const links = page.locator('a.edit-link', { hasText: 'Edit' });
  expect(await links.count(), 'one Edit link per section').toBeGreaterThanOrEqual(8);
  await links.nth(0).click();
  await page.waitForTimeout(1200);
  await expect(fld(page, 'businessLegalName'), 'the first Edit link opens Business Info').toBeVisible();
  await expect(fld(page, 'commercialLicenseNumber')).toHaveValue('RE7437853878348');
  expectNoWrites(w);`;
    case 'review-edit-updates': return `const w = await openWizardAt(page, 'review');
  const links = page.locator('a.edit-link', { hasText: 'Edit' });
  const bankLink = page.locator('a.edit-link', { hasText: 'Edit' }).nth(4);
  await bankLink.click();
  await page.waitForTimeout(1200);
  await expect(fld(page, 'bankBranch').or(page.getByRole('button', { name: /Add Account/ })), 'the bank step is showing').toBeVisible();
  // Edit the saved account, save, and walk forward to the review page again.
  await bankRows(page).first().locator('button[title=Edit]').click();
  await setValue(page, 'bankBranch', 'Updated Branch');
  await addAccountButton(page).click();
  await page.waitForTimeout(700);
  for (let i = 0; i < 6 && !(await page.getByText('Review & Submit Your Onboarding').isVisible().catch(() => false)); i++) { await proceed(w); }
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  expect(await reviewText(page), 'the updated branch shows on the review page').toContain('Updated Branch');
  expect(await reviewText(page), 'other data is still there').toContain('Rehan Airlines LLC');
  expect(links).toBeTruthy();
  expectNoWrites(w);`;
    case 'review-incomplete-blocked': return `const w = await openWizardAt(page, 'review');
  await page.locator('a.edit-link', { hasText: 'Edit' }).nth(0).click();
  await page.waitForTimeout(1200);
  await setValue(page, 'businessTrn', '');
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'an incomplete step cannot be passed').toBe(false);
  expect(await errorText(page, 'businessTrn'), 'the missing value is named').toMatch(/required/i);
  await expect(submitOnboarding(page), 'Submit is not reachable').toHaveCount(0);
  expectNoWrites(w);`;
    case 'step-percent': return `const w = await openWizardAt(page, 'biz');
  const seen: number[] = [];
  const read = async () => { const t = (await page.locator('.timeline-row').allInnerTexts()).join(' ').match(/(\\d+)%/); return t ? Number(t[1]) : NaN; };
  seen.push(await read());
  const steps: [string, () => Promise<void>][] = [
    ['biz', () => fillBiz(w)], ['clic', () => fillDoc(w)], ['aoa', () => fillDoc(w)], ['sh', () => fillStakeholders(w)], ['as', () => fillSignatory(w)],
    ['bank', () => fillBanks(w)], ['admin', () => fillAdmin(w)], ['inv', () => fillInvoices(w)], ['comp', () => fillCompliance(w)],
  ];
  for (const [, fill] of steps) { await fill(); await proceed(w); seen.push(await read()); }
  test.info().annotations.push({ type: 'observed', description: \`percentages per step: \${seen.join(', ')}\` });
  expect(seen.every((n) => !Number.isNaN(n)), \`a percentage is shown at every step (\${seen.join(', ')})\`).toBe(true);
  for (let i = 1; i < seen.length; i++) expect(seen[i], \`step \${i + 1} is higher than step \${i} (\${seen.join(', ')})\`).toBeGreaterThan(seen[i - 1]);
  expect(seen.at(-1), 'the review step is 100%').toBe(100);
  expectNoWrites(w);`;
    case 'step-icons': return `const w = await openWizardAt(page, 'sh');
  const states = await stepStates(page);
  test.info().annotations.push({ type: 'observed', description: JSON.stringify(states) });
  const current = states.filter((s) => s.current);
  expect(current.length, 'exactly one current step').toBe(1);
  const pending = states.filter((s) => /Authorized Signatory|Bank Account|Account Admin|Upload Invoice|Compliance|Review/.test(s.text));
  expect(pending.length, 'later steps are listed').toBeGreaterThanOrEqual(5);
  expect(new Set(pending.map((s) => s.look)).size, 'pending steps look alike').toBe(1);
  expect(pending[0].look, 'pending steps look different from the current step').not.toBe(current[0].look);
  const done = states.filter((s) => /Business Details|Business Info/.test(s.text));
  expect(done.some((s) => s.look !== pending[0].look), 'completed steps look different from pending steps').toBe(true);
  expectNoWrites(w);`;
    case 'step-save-blocked': return `const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { email: 'user@' });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'one invalid field blocks the step').toBe(false);
  expect(await errorText(page, 'email'), 'the invalid field is named').not.toBe('');
  await expect(fld(page, 'name'), 'still on the same step with the typed data').toHaveValue('Rehan');
  await expect(fld(page, 'idNumber')).toHaveValue('784198012345671');
  expectNoWrites(w);`;
    case 'step-previous': return `const w = await openWizardAt(page, 'aoa');
  const before = await stepText(page);
  await page.getByText('Previous', { exact: false }).first().click();
  await page.waitForTimeout(900);
  const input = page.locator('input[type=file]').first();
  expect(await wrapperOf(input).locator('a').allInnerTexts(), 'the Commercial License file is still attached').toContain('se-wiz.pdf');
  await page.getByText('Previous', { exact: false }).first().click();
  await page.waitForTimeout(900);
  await expect(fld(page, 'businessLegalName'), 'Business Info is showing again').toBeVisible();
  await expect(fld(page, 'commercialLicenseNumber'), 'its data is still there').toHaveValue('RE7437853878348');
  expect(before).toBeTruthy();
  expectNoWrites(w);`;
    case 'step-url': return `const w = await openWizardAt(page, 'biz');
  for (const url of ['/airlines/onBoarding?step=5', '/airlines/onBoarding?step=bank', '/airlines/onBoarding/bank', '/airlines/onBoarding#review']) {
    await page.goto(url);
    await page.waitForTimeout(1500);
    const reviewShown = await page.getByText('Review & Submit Your Onboarding').isVisible().catch(() => false);
    const bankShown = await page.getByRole('button', { name: /Add Account/ }).isVisible().catch(() => false);
    expect(reviewShown || bankShown, \`\${url} must not open a later step\`).toBe(false);
  }
  expect(w.saves.length, 'nothing was saved').toBe(0);
  expectNoWrites(w);`;
    case 'step-back-nav': return `const w = await openWizardAt(page, 'sh');
  await page.locator('.timeline-row', { hasText: 'Business Details' }).first().click();
  await page.waitForTimeout(1000);
  await page.locator('.timeline-row', { hasText: 'Business Info' }).first().click().catch(() => undefined);
  await page.waitForTimeout(1000);
  await expect(fld(page, 'businessLegalName'), 'a completed step can be reopened from the stepper').toBeVisible({ timeout: 4000 });
  await expect(fld(page, 'commercialLicenseNumber'), 'with its data').toHaveValue('RE7437853878348');
  expectNoWrites(w);`;
    default: throw new Error('no body for ' + k);
  }
}

// ---------- imports for each spec ----------
const NAMES = ['test', 'expect', 'openWizardAt', 'expectNoWrites', 'fld', 'errorText', 'allErrors', 'setValue', 'touch', 'valueOf', 'proceed', 'advanced', 'file', 'chooseFile', 'wrapperOf',
  'fillBiz', 'fillDoc', 'fillStakeholders', 'fillStakeholderForm', 'addStakeholder', 'addStakeholderButton', 'stakeholderRows', 'fillSignatory', 'fillBankForm', 'addBank', 'fillBanks', 'addAccountButton', 'bankRows',
  'fillAdmin', 'fillInvoices', 'fillCompliance', 'submitOnboarding', 'reviewText', 'acceptTerms', 'termsChecked', 'stepState', 'stepStates', 'stepText', 'pickBank', 'bankNameSelect'];

// ---------- emit ----------
const docs = [];
let nScripts = 0;
for (const c of cases) {
  const m = manual[c.manual];
  c.id = idOf(c);
  const isBlocked = c.kind === 'blocked' || c.kind === 'dup';
  const ki = known[c.id];
  const tag = ki ? ' @known-defect' : '';
  const title = titleOf(c);
  const text = body(c);
  const stepName = STEP_NAME[c.step] ?? (c.kind.startsWith('tnc') || c.kind.startsWith('review') ? 'Review & Submit' : c.kind.startsWith('comp') ? 'Compliance' : c.kind.startsWith('step') ? 'Stepper' : c.kind.startsWith('sh-') ? 'Stakeholder Details' : c.kind.startsWith('bank-') ? 'Bank Account Details' : c.kind.startsWith('as-') ? 'Authorized Signatory Details' : '');
  let src;
  if (isBlocked) {
    const why = c.kind === 'dup' ? `Blocked: whether a repeated ${c.label} is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)` : c.why;
    c.blockedWhy = why;
    src = `import { test } from './_support/wizard';

// Manual: ${c.manual}. BLOCKED: ${why}
test(${q(`${c.id} ${title.replace(' (blocked)', '')}`)}, async () => {
  test.fixme(true, ${q(why)});
});
`;
  } else {
    const used = ['test', ...NAMES.filter((n) => n !== 'test' && new RegExp(`\\b${n}\\b`).test(text))];
    src = `import { ${used.join(', ')} } from './_support/wizard';

// Manual: ${c.manual}.${c.live ? ` LIVE: ${c.live}` : ''}${ki ? ` KNOWN DEFECT ${ki} (see Know Issues).` : ''}
test(${q(`${c.id} ${title}${tag}`)}, async ({ page }) => {
  ${text}
});
`;
  }
  fs.writeFileSync(path.join(specDir, `${c.id}.spec.ts`), src);
  nScripts++;
  const type = isBlocked ? (m.type.includes('Negative') ? 'Negative' : 'Positive') : TYPE_BY_KIND[c.kind] ?? (/Negative/.test(m.type) ? 'Negative' : 'Positive');
  docs.push({ c, m, id: c.id, title, type, status: isBlocked ? 'blocked' : ki ? 'known' : 'scripted', ki, stepName });
}

// ---------- documents ----------
const fmt = (s) => s.replace(/\s*\/\s*(?=\d+\.)/g, '\n').split('\n').map((x) => x.trim()).filter(Boolean);
let tc = '';
for (const d of docs.sort((a, b) => a.id.localeCompare(b.id))) {
  const { c, m } = d;
  const steps = fmt(m.steps).map((s, i) => `  ${i + 1}. ${s.replace(/^\d+\.\s*/, '')}`).join('\n');
  const pre = d.status === 'blocked' && c.kind !== 'dup' && c.kind !== 'blocked' ? '' : `Signed in as the Supplier from .env (OTP 000000); the wizard is opened with a browser draft only, on the "${d.stepName}" step${c.step && !['biz', 'draft', 'review'].includes(c.step) ? ' (every earlier step is filled with valid data, answered locally)' : ''}. Nothing is saved to UAT.`;
  const note = [`Manual: ${c.manual}.`, c.live ? `LIVE: ${c.live}` : '', d.status === 'blocked' ? `BLOCKED: ${c.blockedWhy}` : '', d.ki ? `KNOWN DEFECT ${d.ki}.` : ''].filter(Boolean).join(' ');
  tc += `### TC-${d.id} — ${d.title}
- Priority: ${m.pri || 'Medium'}
- Type: ${d.type}
- Preconditions: ${pre || `Signed in as the Supplier from .env (OTP 000000), wizard opened with a browser draft only. Nothing is saved to UAT.`}
- Test Data: ${m.data || 'N/A'}
- Steps:
${steps}
- Expected Result: ${m.exp}
- Automation script path: \`source/web/chrome/specs/Supplier Entity/${d.id}.spec.ts\`
- Notes: ${note}

`;
}
const trace = docs.sort((a, b) => a.c.manual.localeCompare(b.c.manual)).map((d) => `| ${d.c.manual} | ${manual[d.c.manual].desc.slice(0, 100).replace(/\|/g, '/')} | ${d.id} | ${d.status === 'blocked' ? 'Blocked' : d.ki ? `Fails (known defect ${d.ki})` : 'Scripted'} |`).join('\n');
const cat = docs.sort((a, b) => a.id.localeCompare(b.id)).map((d) => `| ${d.id} | supplier-entity | ${d.title}${d.status === 'blocked' ? ' (blocked)' : d.ki ? ' (known defect)' : ''} | ${d.type} | source/web/chrome/specs/Supplier Entity/${d.id}.spec.ts | ${d.status === 'blocked' ? 'Blocked (fixme placeholder)' : 'Scripted'} |`).join('\n');
const DIM_NAMES = ['F', 'N', 'B', 'S', 'R', 'D', 'I', 'Rc', 'U', 'A', 'Rg'];
const dimRow = (d) => DIM_NAMES.map((k) => ((k === 'R' ? /R(?!c|g)/.test(d) : d.includes(k)) ? 'Y' : '-')).join(' | ');
const cov = docs.map((d) => `| ${d.id} | ${dimRow(DIMS[d.c.kind] ?? 'F')} | Manual: ${d.c.manual} |`).join('\n');
fs.writeFileSync(path.join(outDir, 'wizard-testcases.md'), tc);
fs.writeFileSync(path.join(outDir, 'wizard-trace.md'), trace + '\n');
fs.writeFileSync(path.join(outDir, 'wizard-catalog.txt'), cat + '\n');
fs.writeFileSync(path.join(outDir, 'wizard-coverage.txt'), cov + '\n');
const count = (f) => docs.filter(f).length;
const summary = { scripts: nScripts, positive: count((d) => d.type === 'Positive'), negative: count((d) => d.type === 'Negative'), edge: count((d) => d.type === 'Edge'), blocked: count((d) => d.status === 'blocked'), known: count((d) => d.status === 'known') };
fs.writeFileSync(path.join(outDir, 'wizard-summary.json'), JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary));
