import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../fixtures/base';
import { selected, login, shot, ROOT } from './_support/flow';

// HF-TEMPLATE-CHECK (owner request 2026-11-27, read only): for each supplier, Invoice list > click the Invoice Number
// link of the single invoice (opens a new tab) > save what the new tab shows (PDF file or page screenshot) so it can be
// compared with the invoice template PDF the supplier uploaded during onboarding (data/suppliers.json invoice.templatePdf).
// Changes nothing. Output: generated/<folder>/evidence/template/.

for (const s of selected()) {
  test(`HF-TEMPLATE-CHECK ${s.id} ${s.legalName}`, async ({ page, context }) => {
    test.setTimeout(10 * 60 * 1000);
    const dir = path.join(ROOT, 'generated', s.folder, 'evidence', 'template');
    fs.mkdirSync(dir, { recursive: true });
    const rec = JSON.parse(fs.readFileSync(path.join(ROOT, 'created-suppliers.json'), 'utf8'));
    const mine = (Array.isArray(rec) ? rec : Object.values(rec)).find((r: any) => r.id === s.id || r.email === s.email) as any;
    let invNo: string = mine?.invoiceNumber ?? '';
    if (!invNo) {
      const line = fs.readFileSync(path.join(ROOT, 'generated', 'invoice-check.txt'), 'utf8').split('\n').find((l) => l.startsWith(`${s.id}\t`));
      invNo = line?.split('\t')[2] ?? '';
    }
    expect(invNo, 'invoice number of the single invoice').toMatch(/^INV-/);

    for (let attempt = 0; ; attempt++) {
      try { await login(page, s); break; } catch (e: any) {
        const m = String(e?.message ?? e).match(/try again in (\d+) seconds/i);
        if (!m || attempt >= 4) throw e;
        await page.waitForTimeout((Number(m[1]) + 5) * 1000);
      }
    }
    await page.getByText(/^\s*Invoice\s*$/).first().click();
    const link = page.getByText(invNo, { exact: true }).first();
    await link.waitFor({ timeout: 60000 });

    // the link opens a new tab; it may be a PDF (download / viewer) or a web page
    const pdfResp: Buffer[] = [];
    context.on('response', async (r) => {
      if (/application\/pdf/i.test(r.headers()['content-type'] ?? '')) pdfResp.push(await r.body().catch(() => Buffer.alloc(0)));
    });
    const [tab] = await Promise.all([context.waitForEvent('page', { timeout: 30000 }), link.click()]);
    await tab.waitForLoadState('load').catch(() => {});
    await tab.waitForTimeout(6000);
    // HF_HOLD=<seconds>: keep the invoice tab in front so the owner can watch it (headed runs)
    if (process.env.HF_HOLD) { await tab.bringToFront(); await tab.waitForTimeout(Number(process.env.HF_HOLD) * 1000); }
    const url = tab.url();
    fs.writeFileSync(path.join(dir, 'tab-url.txt'), `${invNo}\n${url}\n`);
    await tab.screenshot({ path: path.join(dir, 'generated-invoice-tab.png'), fullPage: true }).catch(() => {});
    const pdf = pdfResp.filter((b) => b.length > 1000).pop();
    if (pdf) fs.writeFileSync(path.join(dir, 'generated-invoice.pdf'), pdf);
    else if (/^https?:/.test(url)) {
      // a direct file URL: fetch it with the logged-in context
      const r = await context.request.get(url).catch(() => null);
      if (r && /pdf/i.test(r.headers()['content-type'] ?? '')) fs.writeFileSync(path.join(dir, 'generated-invoice.pdf'), await r.body());
      else fs.writeFileSync(path.join(dir, 'generated-invoice-page.txt'), await tab.locator('body').innerText().catch(() => ''));
    }
    fs.writeFileSync(path.join(dir, 'template.txt'), `uploaded template: invoice-template/pdf/${s.invoice.templatePdf}\ngenerated invoice: ${invNo}\n`);
    await shot(page, s, 'template-00-list');
  });
}
