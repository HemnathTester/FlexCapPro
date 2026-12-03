import fs from 'node:fs';
import path from 'node:path';
import { test } from '../../fixtures/base';
import { selected, ROOT } from './_support/flow';
import { ADMIN_URL, SUPER_ADMIN, adminLogin, adminLogout, openSupplier, adminShot, adminNote } from './_support/admin';

// HF-DOCUSIGN-CHECK (read only, owner request 2026-11-27): for each supplier, Onboarding Management > search > eye,
// scroll down the Supplier Details page and read the DocuSign verification. Clicks nothing that changes data.
// Result table: generated/docusign-check.txt. HF_ONLY picks suppliers (default all).

test(`HF-DOCUSIGN-CHECK ${process.env.HF_ONLY ?? 'all'}`, async ({ page }) => {
  test.setTimeout(60 * 60 * 1000);
  await adminLogin(page, SUPER_ADMIN);
  const lines: string[] = [];
  for (const s of selected()) {
    let line: string;
    try {
      let row = '';
      // the tracker may load late: wait up to 20 s, and re-open the supplier once before calling it missing
      for (let attempt = 0; attempt < 2; attempt++) {
        row = await openSupplier(page, s);
        for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 3000); await page.waitForTimeout(400); }
        await page.keyboard.press('End').catch(() => {});
        const ok = await page.getByText('DocuSign Tracker').first().waitFor({ timeout: 20000 }).then(() => true, () => false);
        if (ok) { await page.waitForTimeout(1500); break; }
      }
      const body = await page.locator('body').innerText();
      // "DocuSign Tracker" block: Flexcap Pro Agreement (Sent / Supplier Signed / FCP Signed / Completed)
      // and Acquirer Agreement (Sent / Supplier Signed / Completed); it ends where "Account Details" starts.
      const m = body.match(/DocuSign Tracker([\s\S]*?)Account Details/i);
      const tracker = m ? m[1].split('\n').map((l) => l.trim()).filter(Boolean).join(' | ') : '';
      const fcp = tracker.match(/Flexcap Pro Agreement([\s\S]*?)(Acquirer Agreement|$)/i)?.[1] ?? '';
      const acq = tracker.match(/Acquirer Agreement([\s\S]*)$/i)?.[1] ?? '';
      const done = (t: string) => /Completed\s*\|\s*Completed/i.test(t) && !/Pending|Not[- ]?started|Declined|Failed/i.test(t);
      const verdict = !m ? 'NO DocuSign TRACKER ON PAGE' : done(fcp) && done(acq) ? 'COMPLETE' : 'NOT COMPLETE';
      adminNote(s, 'docusign-row.txt', row);
      adminNote(s, 'docusign-page.txt', body);
      await page.getByText('DocuSign Tracker').first().scrollIntoViewIfNeeded().catch(() => {});
      await adminShot(page, s, 'docusign-check');
      line = `${s.id}\t${s.legalName}\t${verdict}\tLIST ROW: ${row}\tTRACKER: ${tracker}`;
    } catch (e: any) {
      await adminShot(page, s, 'docusign-error').catch(() => {});
      line = `${s.id}\t${s.legalName}\tCHECK FAILED: ${String(e?.message ?? e).split('\n').slice(0, 6).join(' ')}`;
      await page.goto(`${ADMIN_URL}/landing`).catch(() => {});
    }
    lines.push(line);
    console.log(line);
    fs.appendFileSync(path.join(ROOT, 'generated', 'docusign-check.txt'), line + '\n');
  }
  await adminLogout(page).catch(() => {});
});
