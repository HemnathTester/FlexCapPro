import { test, expect, openEntity, expandCard, cards } from './_support/entity';

// Manual: TC_ENT_CARD_08. LIVE (Buyer): only the Commercial License Proof and the Articles of Association are listed (no logo, invoice or payment file). All uploaded documents are listed by file name and clicking one opens or downloads it.
test('BE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN Uploaded Documents lists every document with its file name and clicking a document opens or downloads it', async ({ page, context }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const docs = text.slice(text.indexOf('Uploaded Documents'));
  for (const [label, file] of [['Commercial License Proof', 'Commercial_License_Proof.pdf'], ['Articles of Association', 'Articles_of_Association']]) {
    expect(docs, `document "${label}"`).toContain(`${label}:`);
    expect(docs, `file name for "${label}"`).toContain(file);
  }

  const download = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
  const popup = context.waitForEvent('page', { timeout: 10000 }).catch(() => null);
  const requests: string[] = [];
  page.on('request', (r) => { if (/document|file|download|media|s3|blob/i.test(r.url()) && !/assets\//.test(r.url())) requests.push(r.url()); });
  await cards(page).nth(0).getByText('Commercial_License_Proof.pdf').first().click();
  const [d, p] = await Promise.all([download, popup]);
  await page.waitForTimeout(1500);
  const opened = Boolean(d) || Boolean(p) || requests.length > 0 || (await page.locator('[role=dialog], .swal2-popup, iframe, embed').count()) > 0;
  expect(opened, 'clicking the document opened, downloaded or requested it').toBe(true);
});
