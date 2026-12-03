import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from '../../../fixtures/base';

// Read-only exploration of the admin (back-office) portal. Never clicks Approve / Proceed / Confirm / Assign.
// EXPLORE=login  -> login page only.  EXPLORE=summary -> super-admin login, Onboarding Management, search, open the eye (view only).
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'out');
const MODE = process.env.EXPLORE ?? 'login';
const NAME = process.env.HF_NAME ?? 'Skyvara Air';

async function dump(page: any, name: string) {
  fs.mkdirSync(OUT, { recursive: true });
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  const yml = await page.locator('body').ariaSnapshot({ timeout: 15000 }).catch((e: any) => String(e));
  const inputs = await page.$$eval('input,select,textarea,button,ng-select', (els: any[]) => els.map((e) =>
    [e.tagName, e.type, e.id, e.name, e.getAttribute('formcontrolname'), e.getAttribute('placeholder'), (e.innerText || '').trim().slice(0, 40), e.disabled ? 'disabled' : ''].join(' | ')).join('\n'));
  fs.writeFileSync(path.join(OUT, `${name}.txt`), `${page.url()}\n\n--- controls\n${inputs}\n\n--- aria\n${yml}`);
}

test('admin explore', async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await page.goto(process.env.BACKOFFICE_URL!);
  await page.waitForTimeout(3000);
  await dump(page, '01-login');
  if (MODE === 'login') return;

  await page.locator('#fpEmail').selectOption(process.env.ADMIN_EMAIL ?? 'superadmintest@yopmail.com');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(3000);
  await dump(page, '02-otp');
  const otp = page.locator('input[maxlength="1"]');
  if ((await otp.count()) >= 6) { for (let i = 0; i < 6; i++) await otp.nth(i).fill('0'); }
  else await page.locator('input').filter({ hasNot: page.locator('[type=email]') }).last().fill('000000');
  await page.getByRole('button', { name: /verify|log ?in|submit/i }).last().click();
  await page.waitForTimeout(5000);
  await dump(page, '03-home');

  await page.getByText(/Onboarding Management/i).first().click();
  await page.waitForTimeout(4000);
  await dump(page, '04-onboarding-management');
  if (MODE === 'status') {
    const sup = JSON.parse(fs.readFileSync(path.join(OUT, '..', '..', 'data', 'suppliers.json'), 'utf8'));
    const lines: string[] = [];
    for (const s of sup) {
      await page.getByPlaceholder(/business name/i).first().fill(s.legalName);
      await page.getByRole('button', { name: 'Search' }).click();
      await page.waitForTimeout(2500);
      const row = page.locator('tbody tr').filter({ hasText: s.legalName }).first();
      lines.push(`${s.id}\t${(await row.count()) ? (await row.innerText()).replace(/\s+/g, ' ') : 'NOT FOUND'}`);
    }
    fs.writeFileSync(path.join(OUT, 'status.txt'), lines.join('\n'));
    return;
  }
  await page.getByPlaceholder(/business name/i).first().fill(NAME);
  await page.keyboard.press('Enter');
  const btn = page.getByRole('button', { name: /search/i });
  if (await btn.count()) await btn.first().click();
  await page.waitForTimeout(4000);
  await dump(page, '05-search');
  if (MODE !== 'summary') return;
  // open the eye (view only)
  const row = page.locator('tr').filter({ hasText: new RegExp(NAME, 'i') }).first();
  const last = row.locator('td').last();
  fs.writeFileSync(path.join(OUT, '05-action-cell.html'), await last.innerHTML());
  await last.locator('i, img, svg, button, a, span').first().click();
  await page.waitForTimeout(6000);
  await dump(page, '06-summary');
  fs.writeFileSync(path.join(OUT, '06-summary-text.txt'), await page.locator('body').innerText());
});
