import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../fixtures/base';
import {
  selected, register, login, settledStep, isRegistered, record, shot, dumpForm, assetsOf, docs, currentStep, saveAndProceed, messages, upload,
  stepBusinessInfo, stepStakeholder, stepSignatory, stepBank, stepAdmin, stepInvoices, stepCompliance,
} from './_support/flow';

// HF-ONBOARD-SUPPLIER: register a new supplier, log in with the static UAT OTP (000000), complete every onboarding step
// with REAL saves and press Submit Onboarding (owner decision 2026-11-25). Data: data/suppliers.json; choose with HF_ONLY
// (default 1; e.g. HF_ONLY=2-30). HF_STAGE: login = stop after login, review = stop on Review & Submit, submit (default) = submit.
// A re-run resumes: an existing account is logged into and the wizard continues from the step it shows.

const STAGE = process.env.HF_STAGE ?? 'submit';

for (const s of selected()) {
  test(`HF-ONBOARD-SUPPLIER ${s.id} ${s.legalName}`, async ({ page }) => {
    test.setTimeout(10 * 60 * 1000);
    const ev = assetsOf(s).evidence;
    fs.mkdirSync(ev, { recursive: true });
    const note = (name: string, text: string) => fs.writeFileSync(path.join(ev, name), text);

    await test.step('Register', async () => {
      if (isRegistered(s)) return; // already registered on an earlier run: go straight to login
      const r = await register(page, s);
      if (r === 'created') record(s, { registered: new Date().toISOString() });
      record(s, { lastStep: 'register' });
      await page.waitForTimeout(1500);
      await shot(page, s, '01-after-register');
    });

    await test.step('Login with static OTP', async () => {
      await login(page, s);
      await expect(page).toHaveURL(/onBoarding/i, { timeout: 30000 });
      await expect(page.locator('.timeline-row .title.current-title').first()).toBeVisible({ timeout: 20000 });
      const at = await settledStep(page);
      await shot(page, s, '02-after-login');
      note('resume.txt', `After login the wizard shows: ${at}\n`);
      record(s, { lastStep: 'login' });
    });
    if (STAGE === 'login') { note('onboarding-form.txt', `${page.url()}\n\n${await dumpForm(page)}`); return; }

    let bankChosen = '';
    for (let guard = 0; guard < 14; guard++) {
      const step = await currentStep(page);
      if (/Review/i.test(step)) break;
      await test.step(`Step: ${step}`, async () => {
        note(`form-${guard + 3}-${step.replace(/[^A-Za-z]+/g, '-')}.txt`, await dumpForm(page));
        if (/Business Info/i.test(step)) await stepBusinessInfo(page, s);
        else if (/Commercial License/i.test(step)) await upload(page, 'input[type=file]', docs.commercialLicense);
        else if (/Articles/i.test(step)) await upload(page, 'input[type=file]', docs.articles);
        else if (/Stakeholder/i.test(step)) await stepStakeholder(page, s);
        else if (/Signatory/i.test(step)) await stepSignatory(page, s);
        else if (/Bank/i.test(step)) bankChosen = await stepBank(page, s);
        else if (/Admin/i.test(step)) await stepAdmin(page, s);
        else if (/Invoice/i.test(step)) await stepInvoices(page, s);
        else if (/Compliance/i.test(step)) await stepCompliance(page);
        else throw new Error(`Unknown onboarding step "${step}"`);
        await shot(page, s, `${String(guard + 3).padStart(2, '0')}-${step.replace(/[^A-Za-z]+/g, '-')}-filled`);
        await saveAndProceed(page, step);
        record(s, { lastStep: step, ...(bankChosen ? { note: `bank: ${bankChosen}` } : {}) });
      });
    }

    await test.step('Review & Submit', async () => {
      expect(await currentStep(page)).toMatch(/Review/i);
      await page.waitForTimeout(1500);
      await shot(page, s, '20-review');
      note('review.txt', await page.locator('body').innerText());
      record(s, { lastStep: 'Review & Submit' });
    });
    if (STAGE === 'review') return;

    await test.step('Accept terms and Submit Onboarding', async () => {
      await page.locator('.custom-checkbox').first().click();
      await page.waitForTimeout(400);
      const resP = page.waitForResponse((r) => /\/auth\/users\/save$/.test(r.url()) && r.request().method() === 'POST', { timeout: 30000 }).catch(() => null);
      await page.getByRole('button', { name: 'Submit Onboarding' }).click();
      const res = await resP;
      const body = res ? await res.json().catch(() => ({})) : {};
      await page.waitForTimeout(3000);
      await shot(page, s, '21-after-submit');
      note('after-submit.txt', `${page.url()}\nHTTP ${res?.status()} ${JSON.stringify(body).slice(0, 500)}\n\n${await page.locator('body').innerText()}`);
      if (!res || res.status() < 200 || res.status() > 299) throw new Error(`Submit failed: ${res?.status() ?? 'no request'} ${body?.message ?? ''} | ${(await messages(page)).join(' | ')}`);
      record(s, { submitted: new Date().toISOString(), lastStep: 'submitted' });
    });
  });
}
