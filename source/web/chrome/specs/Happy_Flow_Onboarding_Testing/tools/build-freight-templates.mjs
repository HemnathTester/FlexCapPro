// Builds invoice-template/freight-pdf/<NN>_Air_Freight_Invoice_<Style>.pdf for HF-31..40 (owner request 2026-12-01).
// Blank airline AIR FREIGHT invoice templates (FreightPay model): every field is a label with an empty value. Only the
// supplier's own identity (logo, legal name, TRN, address) is printed in the header, so no sample seller is left behind.
// One page, A4, English. Totals and values sit on light backgrounds (lesson from the 2026-11-27 template check: values on
// dark bars were unreadable). Run from source/web/chrome:
//   node "specs/Happy_Flow_Onboarding_Testing/tools/build-freight-templates.mjs" [--only=31,32] [--png]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT = path.join(ROOT, 'invoice-template', 'freight-pdf');
const suppliers = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'suppliers.json'), 'utf8')).filter((s) => s.invoice.freightStyle);
const only = (process.argv.find((a) => a.startsWith('--only=')) ?? '').slice(7).split(',').filter(Boolean).map(Number);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Layout per style: header kind, table head kind, box kind, page frame.
const STYLE = {
  Classic_Navy: { head: 'left', th: 'fill', box: 'line', frame: false },
  Red_Band: { head: 'band', th: 'fill', box: 'line', frame: false },
  Teal_Split: { head: 'split', th: 'fill', box: 'tint', frame: false },
  Purple_Boxed: { head: 'left', th: 'tint', box: 'boxed', frame: false },
  Ocean_Minimal: { head: 'left', th: 'rule', box: 'none', frame: false },
  Gold_Ruled: { head: 'center', th: 'rule', box: 'rule', frame: false },
  Violet_Header: { head: 'band', th: 'tint', box: 'tint', frame: false },
  Olive_Grid: { head: 'split', th: 'fill', box: 'boxed', frame: false },
  Blue_Corporate: { head: 'stripe', th: 'fill', box: 'line', frame: false },
  Maroon_Frame: { head: 'center', th: 'fill', box: 'boxed', frame: true },
};

const field = (label) => `<tr><td class="k">${esc(label)}</td><td class="v"></td></tr>`;
const card = (title, labels) => `<div class="card"><div class="ct">${esc(title)}</div><table class="kv">${labels.map(field).join('')}</table></div>`;

function html(s, logo) {
  const st = STYLE[s.invoice.freightStyle];
  const p = s.brand.primary;
  const a = s.brand.accent;
  const b = s.business;
  const identity = `<div class="nm">${esc(s.legalName)}</div>
    <div>${esc(b.address1)}, ${esc(b.city)}, United Arab Emirates</div>
    <div>TRN: ${esc(b.businessTrn)}</div>`;
  const title = `<div class="ti">TAX INVOICE</div><div class="st">AIR FREIGHT</div>`;
  const header = {
    left: `<div class="h h-left"><img src="${logo}"><div class="id">${identity}</div><div class="tt">${title}</div></div>`,
    band: `<div class="h h-band"><div class="lg"><img src="${logo}"></div><div class="id">${identity}</div><div class="tt">${title}</div></div>`,
    split: `<div class="h h-split"><div class="l"><img src="${logo}"><div class="id">${identity}</div></div><div class="r">${title}</div></div>`,
    center: `<div class="h h-center"><img src="${logo}"><div class="id">${identity}</div>${title}</div>`,
    stripe: `<div class="h h-stripe"><img src="${logo}"><div class="id">${identity}</div><div class="tt">${title}</div></div>`,
  }[st.head];
  const rows = Array.from({ length: 6 }, (_, i) => `<tr><td class="c">${i + 1}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 10.5px; color: #1c1c1c; }
  .page { width: 210mm; min-height: 297mm; padding: 12mm 13mm 10mm; ${st.frame ? `border: 3px double ${p}; margin: 0; padding: 11mm;` : ''} ${st.head === 'stripe' ? `border-left: 9mm solid ${p}; padding-left: 9mm;` : ''} }
  img { height: 58px; }
  .nm { font-size: 15px; font-weight: 700; color: ${p}; margin-bottom: 2px; }
  .id div { margin: 1px 0; }
  .ti { white-space: nowrap; font-size: 22px; font-weight: 700; letter-spacing: 1px; color: ${p}; }
  .st { font-size: 11px; letter-spacing: 4px; color: #555; margin-top: 2px; }
  .h { margin-bottom: 12px; }
  .h-left, .h-stripe { display: flex; align-items: center; gap: 14px; border-bottom: 2px solid ${p}; padding-bottom: 10px; }
  .h-left .tt, .h-stripe .tt { margin-left: auto; text-align: right; }
  .h-band { display: flex; align-items: center; gap: 14px; background: ${p}; color: #fff; padding: 12px 14px; border-radius: 4px; }
  .h-band .lg { background: #fff; padding: 4px; border-radius: 4px; } .h-band .nm, .h-band .ti { color: #fff; } .h-band .st { color: ${a}; }
  .h-band .tt { margin-left: auto; text-align: right; }
  .h-split { display: flex; border: 1px solid ${p}; } .h-split .l { flex: 1; display: flex; gap: 12px; align-items: center; padding: 10px; }
  .h-split .r { width: 62mm; background: ${a}33; border-left: 4px solid ${p}; display: flex; flex-direction: column; justify-content: center; align-items: center; }
  .h-center { text-align: center; border-bottom: 1px solid ${a}; padding-bottom: 8px; } .h-center .id { margin: 4px 0 6px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-bottom: 9px; }
  .grid.three { grid-template-columns: 1fr 1fr 1fr; }
  .card { ${{ line: `border: 1px solid #999;`, tint: `background: ${a}22; border: 1px solid ${a}88;`, boxed: `border: 1.5px solid ${p};`, none: `border-top: 1px solid #bbb;`, rule: `border-top: 2px solid ${a};` }[st.box]} padding: 6px 8px; border-radius: ${st.box === 'boxed' ? '0' : '3px'}; }
  .ct { font-weight: 700; color: ${p}; text-transform: uppercase; font-size: 10px; letter-spacing: .6px; margin-bottom: 3px; }
  table.kv { width: 100%; border-collapse: collapse; } table.kv td { padding: 2.5px 0; }
  table.kv td.k { width: 44%; color: #444; white-space: nowrap; padding-right: 6px; } table.kv td.v { border-bottom: 1px dotted #aaa; }
  table.items { width: 100%; border-collapse: collapse; margin: 4px 0 9px; }
  table.items th { font-size: 9.5px; text-align: left; padding: 5px; ${{ fill: `background: ${p}; color: #fff;`, tint: `background: ${a}44; color: ${p}; border-bottom: 2px solid ${p};`, rule: `border-top: 2px solid ${p}; border-bottom: 2px solid ${p}; color: ${p};` }[st.th]} }
  table.items td { height: 22px; border-bottom: 1px solid #ccc; ${st.th === 'fill' || st.box === 'boxed' ? 'border: 1px solid #bbb;' : ''} padding: 3px 5px; }
  table.items td.c { text-align: center; width: 7%; color: #888; }
  .bottom { display: grid; grid-template-columns: 1.15fr 1fr; gap: 9px; }
  table.tot { width: 100%; border-collapse: collapse; } table.tot td { padding: 5px 8px; border: 1px solid #bbb; } table.tot td.k { width: 55%; }
  table.tot tr.g td { font-weight: 700; color: ${p}; background: ${a}33; border-color: ${p}; font-size: 12px; }
  .words { margin: 9px 0; padding: 6px 8px; border: 1px dashed #999; } .words b { color: ${p}; }
  .sign { display: flex; justify-content: space-between; margin-top: 22px; } .sign div { width: 45%; border-top: 1px solid #333; padding-top: 4px; text-align: center; }
  .terms { margin-top: 10px; font-size: 9px; color: #555; } .terms ol { margin: 3px 0 0 14px; padding: 0; }
  .foot { margin-top: 10px; text-align: center; font-size: 9px; color: #777; border-top: 1px solid #ddd; padding-top: 5px; }
  </style></head><body><div class="page">
  ${header}
  <div class="grid">
    ${card('Invoice Details', ['Invoice No.', 'Invoice Date', 'Payment Due Date', 'Currency', 'Place of Supply'])}
    ${card('Bill To (Buyer)', ['Buyer Name', 'Buyer Unique ID', 'Buyer Email ID', 'Buyer Address', 'Buyer TRN'])}
  </div>
  <div class="grid three">
    ${card('Shipment', ['AWB No.', 'Flight No.', 'Flight Date', 'Port of Origin', 'Final Destination'])}
    ${card('Parties', ['Shipper', 'Consignee', 'Notify Party', 'Incoterms', 'Commodity'])}
    ${card('Cargo', ['No. of Pieces', 'Gross Weight (kg)', 'Chargeable Wt (kg)', 'Volume (CBM)', 'Rate Class'])}
  </div>
  <table class="items"><tr><th>S.No</th><th style="width:30%">Charge Description</th><th>Quantity</th><th>Rate per Unit</th><th>Amount</th><th>VAT %</th><th>VAT Amount</th><th>Total</th></tr>${rows}</table>
  <div class="bottom">
    ${card('Bank Details', ['Beneficiary Name', 'Bank Name', 'Account Number', 'IBAN', 'SWIFT Code'])}
    <table class="tot"><tr><td class="k">Sub Total</td><td></td></tr><tr><td class="k">VAT</td><td></td></tr><tr><td class="k">Other Charges</td><td></td></tr><tr class="g"><td class="k">TOTAL AMOUNT DUE</td><td></td></tr></table>
  </div>
  <div class="words"><b>Amount in words:</b></div>
  <div class="terms"><b>Terms &amp; Conditions</b><ol><li>Payment is due by the Payment Due Date shown above.</li><li>Charges are based on chargeable weight as per the Air Waybill.</li><li>All bank charges are on the customer's account.</li></ol></div>
  <div class="sign"><div>Received by (Buyer)</div><div>Authorised Signatory · ${esc(s.legalName)}</div></div>
  <div class="foot">${esc(s.legalName)} · ${esc(b.websiteAddress)} · ${esc(s.email)}</div>
  </div></body></html>`;
}

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
for (const s of suppliers) {
  if (only.length && !only.includes(s.no)) continue;
  const logo = `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'generated', s.folder, 'logo.png')).toString('base64')}`;
  await page.setContent(html(s, logo), { waitUntil: 'load' });
  const file = path.join(OUT, s.invoice.templatePdf);
  await page.pdf({ path: file, format: 'A4', printBackground: true, pageRanges: '1' });
  // one page only: a template that spills onto page 2 is a defect (2026-11-27 check)
  const h = await page.evaluate(() => document.querySelector('.page').scrollHeight);
  if (process.argv.includes('--png')) await page.screenshot({ path: file.replace(/\.pdf$/, '.png'), fullPage: true });
  console.log(`${s.id} ${s.legalName}: ${path.basename(file)} ${(fs.statSync(file).size / 1024).toFixed(0)} KB, content height ${h}px of 1123`);
}
await browser.close();
