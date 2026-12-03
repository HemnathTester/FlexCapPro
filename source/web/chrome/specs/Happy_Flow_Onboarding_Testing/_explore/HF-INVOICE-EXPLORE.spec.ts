import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from '../../../fixtures/base';
import { selected, login } from '../_support/flow';

// Read-only look at the supplier portal Invoice page and the "Raise Single Invoice" form (owner task 2026-11-27).
// Opens the form, records its controls, opens the buyer box / dropdowns to see the options. Never clicks Add Invoice.
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'out');

async function dump(page: any, name: string) {
  fs.mkdirSync(OUT, { recursive: true });
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  const ctl = await page.$$eval('input,select,textarea,button,label,ng-select,mat-select', (els: any[]) => els.filter((e) => e.offsetParent).map((e) =>
    [e.tagName, e.type, e.id, e.name, e.getAttribute('formcontrolname'), e.getAttribute('placeholder'), e.readOnly ? 'readonly' : '', (e.tagName === 'SELECT' ? [...e.options].map((o: any) => o.text).join(' / ') : (e.innerText || e.value || '')).trim().replace(/\s+/g, ' ').slice(0, 120), e.disabled ? 'disabled' : ''].join(' | ')).join('\n'));
  const yml = await page.locator('body').ariaSnapshot({ timeout: 15000 }).catch((e: any) => String(e));
  fs.writeFileSync(path.join(OUT, `${name}.txt`), `${page.url()}\n\n--- controls\n${ctl}\n\n--- aria\n${yml}`);
}

test('invoice explore', async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const s = selected()[0];
  await login(page, s);
  await page.waitForTimeout(3000);
  await page.getByText(/^\s*Invoice\s*$/).first().click();
  await page.waitForTimeout(4000);
  await dump(page, 'i01-invoice-page');
  await page.getByRole('button', { name: /Raise Single Invoice/i }).first().click()
    .catch(async () => page.getByText(/Raise Single Invoice/i).first().click());
  await page.waitForTimeout(3000);
  await dump(page, 'i02-single-invoice-form');
  // buyer box: click to see the pre-populated list (do not pick)
  const buyer = page.locator('[formcontrolname*=buyer i]:visible, [placeholder*=Buyer i]:visible').first();
  if (await buyer.count()) { await buyer.click().catch(() => {}); await page.waitForTimeout(2000); await dump(page, 'i03-buyer-open'); await page.keyboard.press('Escape'); }
  // first date box: click to see the picker
  const date = page.locator('input[type=date]:visible, [formcontrolname*=date i]:visible, [placeholder*=date i]:visible').first();
  if (await date.count()) { await date.click().catch(() => {}); await page.waitForTimeout(1500); await dump(page, 'i04-date-open'); await page.keyboard.press('Escape'); }
});
