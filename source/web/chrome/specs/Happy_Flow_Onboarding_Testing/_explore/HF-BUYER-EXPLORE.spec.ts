import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from '../../../fixtures/base';
import { selected, login } from '../_support/flow';

// Read-only look at the supplier portal Buyers page and the Add Buyer pop-up (owner task 2026-11-27).
// Opens the pop-up, records its controls, closes it. Never clicks Save and Proceed.
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'out');

async function dump(page: any, name: string) {
  fs.mkdirSync(OUT, { recursive: true });
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  const ctl = await page.$$eval('input,select,textarea,button,label,ng-select,mat-select', (els: any[]) => els.filter((e) => e.offsetParent).map((e) =>
    [e.tagName, e.type, e.id, e.name, e.getAttribute('formcontrolname'), e.getAttribute('placeholder'), (e.innerText || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 60), e.disabled ? 'disabled' : ''].join(' | ')).join('\n'));
  const yml = await page.locator('body').ariaSnapshot({ timeout: 15000 }).catch((e: any) => String(e));
  fs.writeFileSync(path.join(OUT, `${name}.txt`), `${page.url()}\n\n--- controls\n${ctl}\n\n--- aria\n${yml}`);
}

test('buyer explore', async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const s = selected()[0];
  await login(page, s);
  await page.waitForTimeout(4000);
  await dump(page, 'b01-dashboard');
  await page.getByText(/^\s*Buyers\s*$/).first().click();
  await page.waitForTimeout(4000);
  await dump(page, 'b02-buyers');
  await page.getByRole('button', { name: /Add Buyer/i }).first().click();
  await page.waitForTimeout(3000);
  await dump(page, 'b03-add-buyer-popup');
  await page.keyboard.press('Escape').catch(() => {});
});
