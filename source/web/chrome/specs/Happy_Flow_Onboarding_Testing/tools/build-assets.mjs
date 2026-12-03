// Builds generated/<NN-name>/{logo.png, invoice-template.pdf, invoice-template.csv} for every supplier in data/suppliers.json.
// Run from source/web/chrome:  node "specs/Happy_Flow_Onboarding_Testing/tools/build-assets.mjs" [--only=1,2]
// Logos are original drawings (no real brand). The PDF follows the layout of the owner's reference invoice; the CSV keeps the
// 18 columns of invoice-template/Demo_Invoicee.csv (reference only) with each supplier's own values.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const suppliers = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'suppliers.json'), 'utf8'));
const only = (process.argv.find((a) => a.startsWith('--only=')) ?? '').slice(7).split(',').filter(Boolean).map(Number);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---------- logo ----------
function emblem(kind, p, a) {
  switch (kind) {
    case 'wing': return `<path d="M40 150 C110 70 200 60 260 70 C200 90 150 115 120 150 Z" fill="${a}"/><path d="M70 160 C130 110 200 100 250 105 C200 120 160 140 140 165 Z" fill="#fff" opacity=".85"/>`;
    case 'crescent': return `<circle cx="150" cy="110" r="62" fill="${a}"/><circle cx="175" cy="95" r="55" fill="${p}"/><path d="M95 150 L215 85 L205 100 L110 158 Z" fill="#fff"/>`;
    case 'swoosh': return `<path d="M35 160 Q150 40 270 80 Q160 70 60 170 Z" fill="${a}"/><path d="M175 72 l40 -18 l-8 14 l22 4 l-30 10 Z" fill="#fff"/>`;
    case 'tail': return `<path d="M95 175 L150 40 L215 40 L180 175 Z" fill="${a}"/><path d="M135 150 L165 75 L190 75 L168 150 Z" fill="#fff" opacity=".9"/>`;
    case 'cloud': return `<path d="M70 150 a35 35 0 0 1 20 -64 a50 50 0 0 1 95 -10 a40 40 0 0 1 45 74 Z" fill="${a}"/><path d="M100 128 L230 92 L220 106 L112 136 Z" fill="${p}"/>`;
    case 'dune': return `<path d="M30 170 Q110 90 180 140 Q230 110 280 170 Z" fill="${a}"/><circle cx="215" cy="70" r="24" fill="#fff" opacity=".9"/><path d="M60 95 L170 60 L162 72 L70 102 Z" fill="#fff"/>`;
    case 'star': return `<polygon points="150,35 168,90 225,90 179,123 196,178 150,145 104,178 121,123 75,90 132,90" fill="${a}"/><path d="M85 160 L225 115 L215 130 L95 168 Z" fill="#fff"/>`;
    case 'globe': return `<circle cx="150" cy="105" r="65" fill="none" stroke="${a}" stroke-width="10"/><ellipse cx="150" cy="105" rx="28" ry="65" fill="none" stroke="${a}" stroke-width="6"/><line x1="85" y1="105" x2="215" y2="105" stroke="${a}" stroke-width="6"/><path d="M70 60 L245 135 L228 140 L80 72 Z" fill="#fff"/>`;
    case 'sun': return `<circle cx="150" cy="120" r="50" fill="${a}"/><rect x="40" y="150" width="220" height="10" fill="${a}"/><path d="M70 105 L240 80 L228 94 L78 113 Z" fill="#fff"/>`;
    case 'palm': return `<path d="M148 175 Q152 120 150 80" stroke="${a}" stroke-width="10" fill="none"/><path d="M150 80 Q110 50 70 70 Q115 65 150 85 Q190 50 235 65 Q190 70 150 85 Q120 95 95 130 Q130 95 150 85 Q180 100 205 130 Q170 95 150 85Z" fill="${a}"/><path d="M60 45 L200 30 L190 42 L70 52 Z" fill="#fff"/>`;
    case 'pearl': return `<circle cx="150" cy="105" r="55" fill="#fff"/><circle cx="135" cy="90" r="18" fill="${a}" opacity=".7"/><path d="M60 160 C120 120 200 120 250 150" stroke="${a}" stroke-width="12" fill="none"/>`;
    default: return '';
  }
}
function logoSvg(s) {
  const { primary: p, accent: a, emblem: e } = s.brand;
  const [w1, w2] = s.shortName.split(' ');
  // Fit the name into the 280px to the right of the emblem (bold capitals are about 0.74 em wide).
  const size = Math.min(58, Math.floor(280 / (w1.length * 0.74)));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300">
  <rect width="600" height="300" rx="28" fill="${p}"/>
  <g transform="translate(0,40)">${emblem(e, p, a)}</g>
  <text x="300" y="140" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="700" fill="#fff">${esc(w1.toUpperCase())}</text>
  <text x="302" y="190" font-family="Arial, Helvetica, sans-serif" font-size="34" letter-spacing="8" fill="${a}">${esc(w2.toUpperCase())}</text>
  <text x="302" y="230" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="3" fill="#fff" opacity=".75">DUBAI · UAE</text>
</svg>`;
}

// ---------- invoice ----------
const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
function words(n) {
  if (n === 0) return 'Zero';
  const chunk = (x) => {
    let out = '';
    if (x >= 100) { out += `${ONES[Math.floor(x / 100)]} Hundred `; x %= 100; }
    if (x >= 20) { out += `${TENS[Math.floor(x / 10)]} `; x %= 10; }
    if (x > 0) out += `${ONES[x]} `;
    return out;
  };
  let out = '';
  if (n >= 1000000) { out += `${chunk(Math.floor(n / 1000000))}Million `; n %= 1000000; }
  if (n >= 1000) { out += `${chunk(Math.floor(n / 1000))}Thousand `; n %= 1000; }
  out += chunk(n);
  return out.trim();
}
function invoiceHtml(s, logoDataUrl) {
  const inv = s.invoice;
  const total = inv.lines.reduce((t, l) => t + l.amount, 0);
  const rows = inv.lines.map((l, i) => `<tr><td>${i + 1}</td><td>${esc(l.item)}<div class="sub">${esc(l.invoiceNumber)} · ${esc(l.origin)} → ${esc(l.destination)}</div></td><td>-</td><td class="r">${l.qty}</td><td class="r">${inv.supplierVat.toFixed(2)}</td><td class="r">0.00</td><td class="r">${money(l.rate)}</td><td class="r">${money(l.amount)}</td></tr>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; } body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #111; margin: 0; padding: 28px 30px; }
  .head { text-align: center; } .head img { height: 90px; } .head .l { margin: 3px 0; } .title { font-size: 18px; font-weight: 700; margin: 8px 0 18px; color: ${s.brand.primary}; }
  .meta { display: flex; justify-content: space-between; margin-bottom: 14px; font-size: 13px; } b { font-weight: 700; }
  .boxes { display: flex; gap: 14px; margin-bottom: 18px; } .box { flex: 1; border: 1px solid #555; padding: 12px; }
  .box table td { padding: 2px 6px 2px 0; vertical-align: top; } .box table td:first-child { font-weight: 700; width: 46%; }
  table.items { width: 100%; border-collapse: collapse; } table.items th, table.items td { border: 1px solid #555; padding: 4px 5px; }
  table.items th { background: ${s.brand.primary}; color: #fff; text-align: left; } .r { text-align: right; } .sub { color: #666; font-size: 10px; }
  .tot td { font-weight: 700; } .foot { margin-top: 26px; } .pay { margin-top: 60px; text-align: center; font-size: 22px; font-weight: 700; color: ${s.brand.primary}; }
  .stamp { margin-top: 30px; font-size: 10px; color: #777; text-align: center; }
  </style></head><body>
  <div class="head"><img src="${logoDataUrl}"><div class="l"><b>${esc(s.legalName)}</b></div><div class="l"><b>TRN:</b> ${esc(s.business.businessTrn)}</div>
  <div class="l"><b>Address:</b> ${esc(s.business.address1)}, ${esc(s.business.city)}, United Arab Emirates</div><div class="title">TAX INVOICE</div></div>
  <div class="meta"><div><div><b>Place of supply:</b> Dubai</div><div><b>No:</b> ${esc(inv.lines[0].invoiceNumber)}</div></div><div><div><b>Date:</b> ${esc(inv.date)}</div><div><b>Due Date:</b> ${esc(inv.dueDate)}</div></div></div>
  <div class="boxes">
   <div class="box"><table><tr><td>Invoice to:</td><td>${esc(inv.buyer.name)}</td></tr><tr><td>Customer ID:</td><td>${esc(inv.buyer.uniqueId)}</td></tr><tr><td>Customer Email:</td><td>${esc(inv.buyer.email)}</td></tr><tr><td>Reference:</td><td>Airfreight</td></tr></table></div>
   <div class="box"><table><tr><td>Beneficiary's Name:</td><td>${esc(s.legalName)}</td></tr><tr><td>Beneficiary's A/C:</td><td>${esc(s.bank.accountNumber)}</td></tr><tr><td>Beneficiary's Bank:</td><td>${esc(s.bank.bankMatch)}</td></tr><tr><td>IBAN:</td><td>${esc(s.bank.iban)}</td></tr></table></div>
  </div>
  <table class="items"><tr><th>S.N</th><th>Item Description</th><th>Unit</th><th>Qty</th><th>VAT %</th><th>VAT Amt (per quantity)</th><th>Price per Unit</th><th>Amount</th></tr>${rows}
  <tr class="tot"><td colspan="7">Net Amount:</td><td class="r">${money(total)}</td></tr>
  <tr class="tot"><td colspan="7">Value Added Tax:</td><td class="r">0.00</td></tr>
  <tr class="tot"><td colspan="7">TOTAL: ${esc(words(total))} Dirhams Only</td><td class="r">${money(total)}</td></tr></table>
  <div class="foot"><b>For payments by cheque:</b><br>To be issued in favour of: <b>${esc(s.legalName)}</b><br>Note: All bank charges are on Customer's Account.</div>
  <div class="pay">Click here to PAY</div>
  <div class="stamp">Sample invoice template for QA onboarding (UAT) · ${esc(s.id)}</div>
  </body></html>`;
}

// ---------- csv ----------
const CSV_HEAD = ['Invoice Number', 'Invoice Date', 'Payment Due Date', 'Currency', 'Supplier Email ID', 'Port Of Origin', 'Shipper', 'Bank Account Number', 'Buyer Name', 'Buyer Unique ID', 'Buyer Email ID', 'Final Destination', 'Consignee', 'Item Name', 'Quantity', 'Rate Per Unit', 'Supplier VAT', 'Amount'];
const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
function invoiceCsv(s) {
  const inv = s.invoice;
  const rows = inv.lines.map((l) => [l.invoiceNumber, inv.date, inv.dueDate, inv.currency, s.email, l.origin, l.shipper, s.bank.accountNumber, inv.buyer.name, inv.buyer.uniqueId, inv.buyer.email, l.destination, l.consignee, l.item, l.qty, l.rate, inv.supplierVat, l.amount]);
  return [CSV_HEAD, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
}

// ---------- main ----------
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 600, height: 300 }, deviceScaleFactor: 1 });
for (const s of suppliers) {
  if (only.length && !only.includes(s.no)) continue;
  const dir = path.join(ROOT, 'generated', s.folder);
  fs.mkdirSync(dir, { recursive: true });
  await page.setContent(`<html><body style="margin:0;background:transparent">${logoSvg(s)}</body></html>`);
  const logo = await page.locator('svg').screenshot({ omitBackground: true });
  fs.writeFileSync(path.join(dir, 'logo.png'), logo);
  // The invoice PDF is the owner's template (invoice-template/pdf/, see data/suppliers.json invoice.templatePdf).
  // invoiceHtml() is kept only for a generated PDF, which is NOT used any more (owner shared 30 templates on 2026-11-25).
  if (process.argv.includes('--own-pdf')) {
    const pdfPage = await browser.newPage();
    await pdfPage.setContent(invoiceHtml(s, `data:image/png;base64,${logo.toString('base64')}`), { waitUntil: 'load' });
    await pdfPage.pdf({ path: path.join(dir, 'generated-invoice.pdf'), format: 'A4', printBackground: true });
    await pdfPage.close();
  }
  fs.writeFileSync(path.join(dir, 'invoice-template.csv'), invoiceCsv(s));
  const sizes = ['logo.png', 'invoice-template.csv'].map((f) => `${f} ${(fs.statSync(path.join(dir, f)).size / 1024).toFixed(0)} KB`);
  console.log(`${s.id} ${s.legalName}: ${sizes.join(', ')}`);
}
await browser.close();
