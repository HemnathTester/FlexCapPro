// Builds data/suppliers.json: 40 made-up Dubai airline-style suppliers, every value unique.
// Run from source/web/chrome:  node "specs/Happy_Flow_Onboarding_Testing/tools/build-data.mjs"
// The output is deterministic (no random numbers), so re-running gives the same suppliers (HF-01..30 never change when more are added).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '..', 'data', 'suppliers.json');

// Short name (two words), legal suffix, colours (primary, accent), logo emblem.
const NAMES = [
  ['Skyvara Air', 'LLC', '#0B3C6D', '#F2A900', 'wing'],
  ['Aerolune Cargo', 'FZE', '#1F2A44', '#7FB3D5', 'crescent'],
  ['Zephyra Wings', 'LLC', '#006D77', '#E29578', 'swoosh'],
  ['Falcora Air', 'LLC', '#5B2333', '#D4A373', 'tail'],
  ['Nimbara Jet', 'FZE', '#283593', '#90CAF9', 'cloud'],
  ['Dunewing Aviation', 'LLC', '#8D5524', '#F4D35E', 'dune'],
  ['Oryxa Skies', 'LLC', '#2E4600', '#A2C523', 'star'],
  ['Cirrion Air', 'FZE', '#37474F', '#4FC3F7', 'globe'],
  ['Altaris Wings', 'LLC', '#4A148C', '#CE93D8', 'wing'],
  ['Saharion Jet', 'LLC', '#B23A48', '#FCB9B2', 'tail'],
  ['Qamari Air', 'FZE', '#0D1B2A', '#E0E1DD', 'crescent'],
  ['Najmora Air', 'LLC', '#1B4332', '#95D5B2', 'star'],
  ['Jetstrel Cargo', 'FZE', '#3D405B', '#F2CC8F', 'swoosh'],
  ['Aurelis Air', 'LLC', '#7F5539', '#EDE0D4', 'globe'],
  ['Horizana Jet', 'LLC', '#003049', '#FCBF49', 'sun'],
  ['Velorra Wings', 'FZE', '#6A040F', '#FFBA08', 'wing'],
  ['Azurin Skies', 'LLC', '#023E8A', '#48CAE4', 'cloud'],
  ['Palmora Air', 'LLC', '#2D6A4F', '#FFD166', 'palm'],
  ['Corvane Aviation', 'FZE', '#212529', '#ADB5BD', 'tail'],
  ['Stratovy Air', 'LLC', '#3A0CA3', '#4CC9F0', 'swoosh'],
  ['Emberwing Cargo', 'FZE', '#9D0208', '#F48C06', 'wing'],
  ['Solvane Jet', 'LLC', '#E85D04', '#FFE8D6', 'sun'],
  ['Pearlwing Air', 'LLC', '#22333B', '#EAE0D5', 'pearl'],
  ['Khaleeja Skies', 'FZE', '#05668D', '#02C39A', 'globe'],
  ['Falaqra Air', 'LLC', '#540B0E', '#E09F3E', 'star'],
  ['Tailora Jet', 'FZE', '#14213D', '#FCA311', 'tail'],
  ['Bluvara Wings', 'LLC', '#1D3557', '#A8DADC', 'wing'],
  ['Marivo Air', 'LLC', '#264653', '#E9C46A', 'swoosh'],
  ['Sablon Cargo', 'FZE', '#583101', '#BC8A5F', 'dune'],
  ['Zaffira Jet', 'LLC', '#0A9396', '#EE9B00', 'crescent'],
  // Batch 2 (owner request 2026-12-01): 10 more airline-style suppliers, each uploads its own blank air-freight invoice template.
  ['Jetvana Air', 'LLC', '#0F4C81', '#F6A01A', 'swoosh'],
  ['Aerovex Cargo', 'FZE', '#1B263B', '#E63946', 'tail'],
  ['Wingora Freight', 'LLC', '#2A9D8F', '#F4A261', 'wing'],
  ['Airmira Cargo', 'FZE', '#3C096C', '#FF9E00', 'globe'],
  ['Skyrova Jet', 'LLC', '#005F73', '#94D2BD', 'cloud'],
  ['Cloudara Air', 'LLC', '#1D3557', '#E9C46A', 'star'],
  ['Flyzora Cargo', 'FZE', '#7B2CBF', '#FFD60A', 'swoosh'],
  ['Avialto Freight', 'LLC', '#283618', '#DDA15E', 'tail'],
  ['Nubira Skies', 'FZE', '#03045E', '#00B4D8', 'crescent'],
  ['Tarmaq Air', 'LLC', '#6B2737', '#F7B267', 'sun'],
];

// Owner's 30 invoice PDF templates (invoice-template/pdf/), in the order they were shared: supplier N uploads template N.
const TEMPLATES = [
  '01_Hotel_Tax_Invoice_Dubai_Marina.pdf', '02_Free_Zone_JAFZA_Goods_Tax_Invoice.pdf', '03_Export_Zero_Rated_Tax_Invoice.pdf',
  '04_Consulting_Tax_Invoice_USD_with_AED_VAT.pdf', '05_Auto_Workshop_Tax_Invoice_Parts_Labour.pdf', '06_Real_Estate_Brokerage_Commission_Invoice.pdf',
  '07_Gold_Jewellery_Tax_Invoice_Reverse_Charge.pdf', '08_Facility_Management_AMC_Tax_Invoice.pdf', '09_Exhibition_Event_Services_Tax_Invoice.pdf',
  '10_FMCG_Wholesale_Bilingual_Tax_Invoice.pdf', '03_Simplified_Tax_Invoice_Retail.pdf', '04_Progress_Invoice_Contracting.pdf',
  '05_Patient_Invoice_Clinic.pdf', '06_Fee_Invoice_School.pdf', '07_Rental_Invoice_Vehicle.pdf', '08_Proforma_Invoice.pdf',
  '09_Tax_Credit_Note.pdf', '10_Subscription_Invoice_Software.pdf', '01_Freight_Invoice.pdf', '01_Tax_Invoice_Coloured_Flow.pdf',
  '02_Commercial_Invoice_Export.pdf', '02_Tax_Invoice_Plain_Grid.pdf', '03_Tax_Invoice_Boxed_Tally_Style.pdf', '04_Tax_Invoice_Minimal_Slate.pdf',
  '05_Tax_Invoice_Orange_Ruled.pdf', '06_Tax_Invoice_Burgundy_Framed.pdf', '07_Tax_Invoice_Amber_Dark_Header.pdf',
  '08_Tax_Invoice_Minimal_Red_Accent.pdf', '09_Rent_Invoice_Property.pdf', '10_Bilingual_Tax_Invoice_Arabic_English.pdf',
];
// Batch 2 (HF-31..40): blank air-freight invoice templates built by tools/build-freight-templates.mjs into invoice-template/freight-pdf/.
const FREIGHT_STYLES = ['Classic_Navy', 'Red_Band', 'Teal_Split', 'Purple_Boxed', 'Ocean_Minimal', 'Gold_Ruled', 'Violet_Header', 'Olive_Grid', 'Blue_Corporate', 'Maroon_Frame'];
FREIGHT_STYLES.forEach((st, k) => TEMPLATES.push(`${31 + k}_Air_Freight_Invoice_${st}.pdf`));
if (new Set(TEMPLATES).size !== NAMES.length) throw new Error('need one distinct template per supplier');

// Dubai areas: free-zone areas for FZE, mainland areas for LLC.
const FZ_AREAS = ['Dubai Airport Free Zone', 'Jebel Ali Free Zone', 'Dubai South Logistics District', 'Dubai Silicon Oasis', 'Dubai CommerCity', 'Dubai Multi Commodities Centre'];
const ML_AREAS = ['Al Garhoud', 'Deira', 'Al Quoz Industrial Area 3', 'Business Bay', 'Al Barsha 1', 'Bur Dubai', 'Port Saeed', 'Umm Ramool', 'Al Qusais Industrial Area', 'Oud Metha', 'Al Karama', 'Sheikh Zayed Road'];
const BUILDINGS = ['Sky Tower', 'Runway Plaza', 'Cargo Village Block', 'Aviation House', 'Falcon Business Centre', 'Gate Avenue', 'Terminal View Building', 'Horizon Offices'];
const NATURE = ['Air Cargo and Freight Services', 'Charter Flight Operations', 'Ground Handling Services', 'Aircraft Catering Supplies', 'Aviation Fuel Logistics', 'Air Freight Forwarding', 'Aircraft Maintenance Services', 'Passenger Charter Services'];
// Banks are matched by text in the bank list; IBAN bank code follows the UAE scheme.
const BANKS = [
  { match: 'Emirates NBD', code: '026', branch: 'Deira Main Branch' },
  { match: 'Mashreq', code: '033', branch: 'Al Garhoud Branch' },
  { match: 'First Abu Dhabi', code: '035', branch: 'Sheikh Zayed Road Branch' },
  { match: 'Abu Dhabi Commercial', code: '030', branch: 'Business Bay Branch' },
  { match: 'Dubai Islamic', code: '024', branch: 'Al Barsha Branch' },
  { match: 'Commercial Bank of Dubai', code: '023', branch: 'Port Saeed Branch' },
];
const FIRST = ['Omar', 'Layla', 'Rashid', 'Mariam', 'Khalid', 'Noura', 'Yousef', 'Hessa', 'Faisal', 'Aisha', 'Hamdan', 'Salma', 'Tariq', 'Reem', 'Saeed', 'Amna', 'Majid', 'Fatma', 'Nasser', 'Shamma', 'Arjun', 'Priya', 'Daniel', 'Sofia', 'Imran', 'Zara', 'Victor', 'Elena', 'Kiran', 'Hana', 'Adel', 'Lina', 'Rami', 'Dana', 'Karim', 'Yara'];
const LAST = ['Al Mansoori', 'Al Shamsi', 'Al Nuaimi', 'Al Falasi', 'Al Ketbi', 'Al Suwaidi', 'Al Marri', 'Al Hashimi', 'Bin Sulayem', 'Al Zaabi', 'Menon', 'Fernandes', 'Haddad', 'Khoury', 'Rahman', 'Iyer', 'Petrova', 'Costa', 'Nair', 'Saleh'];
const NATIONALITY = ['Emirati', 'Indian', 'Lebanese', 'British', 'Jordanian', 'Egyptian', 'Pakistani', 'Filipino'];
const ITEMS = ['Air Freight Charges', 'Ground Handling Fee', 'Fuel Surcharge', 'Cargo Insurance', 'Terminal Handling Charges', 'Aircraft Charter Fee', 'Customs Clearance Fee', 'Cold Chain Storage', 'Security Screening Fee', 'Airway Bill Fee', 'Pallet Build-up Charges', 'Dangerous Goods Handling'];
const PORTS = ['DXB', 'DWC', 'LHR', 'JFK', 'SIN', 'BOM', 'FRA', 'CDG', 'HKG', 'IST', 'DOH', 'JED', 'KHI', 'CAI', 'NBO', 'SYD', 'ORD', 'AMS'];
const SHIPPERS = ['Gulf Star Trading', 'Desert Rose Exports', 'Marina Global Goods', 'Creek Side Industries', 'Oasis Fresh Foods', 'Al Noor Electronics', 'Silverline Textiles', 'Coastal Pharma Supplies'];
const CONSIGNEES = ['Northwind Imports', 'Harbor Point Retail', 'Bluefield Distribution', 'Summit Medical Stores', 'Evergreen Markets', 'Crescent Auto Parts', 'Lakeside Wholesale', 'Granite Industrial Co'];

// ISO 13616 mod-97 check digits for a UAE IBAN: AE + kk + 3-digit bank code + 16-digit account.
function iban(bankCode, account16) {
  const bban = bankCode + account16;
  const num = (bban + '1014' + '00').split('').reduce((r, d) => (r * 10 + Number(d)) % 97, 0); // A=10, E=14
  return `AE${String(98 - num).padStart(2, '0')}${bban}`;
}
const pad = (n, w) => String(n).padStart(w, '0');
// 15-digit Emirates ID: 784 + birth year + 7 digits + Luhn check digit.
function emiratesId(year, serial) {
  const body = `784${year}${pad(serial, 7)}`;
  let sum = 0;
  body.split('').reverse().forEach((d, i) => { let v = Number(d) * (i % 2 === 0 ? 2 : 1); if (v > 9) v -= 9; sum += v; });
  return body + ((10 - (sum % 10)) % 10);
}
const person = (k) => `${FIRST[k % FIRST.length]} ${LAST[(k * 7) % LAST.length]}`;
const MOBILE_PREFIX = ['50', '52', '54', '55', '56', '58'];
const dateDMY = (d) => `${pad(d.getUTCDate(), 2)}-${pad(d.getUTCMonth() + 1, 2)}-${d.getUTCFullYear()}`;

const suppliers = NAMES.map(([shortName, suffix, primary, accent, emblem], i) => {
  const n = i + 1;
  const [w1, w2] = shortName.split(' ');
  const slug = `${w1}.${w2}`.toLowerCase();
  const code = (w1.slice(0, 4)).toUpperCase(); // invoice prefix, e.g. SKYV
  const freeZone = suffix === 'FZE';
  const area = freeZone ? FZ_AREAS[i % FZ_AREAS.length] : ML_AREAS[i % ML_AREAS.length];
  const bank = BANKS[i % BANKS.length];
  const account13 = `10${pad(4417 + n * 131, 5)}${pad(n * 7919 % 1000000, 6)}`.slice(0, 13);
  const shYear = 1970 + (n * 3) % 25;
  const asYear = 1965 + (n * 5) % 28;
  const invoiceDate = new Date(Date.UTC(2026, 10, 1 + (i % 24)));
  const dueDate = new Date(invoiceDate.getTime() + 30 * 86400000);
  const lines = [0, 1, 2].map((k) => {
    const qty = 5 + ((n * 7 + k * 11) % 40);
    const rate = 150 + ((n * 37 + k * 53) % 20) * 25;
    return {
      invoiceNumber: `${code}-INV-${pad(n, 2)}${pad(k + 1, 2)}`,
      item: ITEMS[(i + k * 5) % ITEMS.length],
      qty, rate, amount: qty * rate,
      origin: PORTS[(i + k) % PORTS.length] === 'DXB' && k === 0 ? 'DXB' : PORTS[(i * 2 + k) % PORTS.length],
      destination: PORTS[(i * 3 + k + 5) % PORTS.length],
      shipper: SHIPPERS[(i + k) % SHIPPERS.length],
      consignee: CONSIGNEES[(i * 2 + k) % CONSIGNEES.length],
    };
  });
  return {
    no: n,
    id: `HF-${pad(n, 2)}`,
    shortName,
    legalName: `${shortName} ${suffix}`,
    folder: `${pad(n, 2)}-${slug.replace('.', '-')}`,
    email: `${slug}@yopmail.com`,
    password: 'Test123@',
    mobile: `${MOBILE_PREFIX[i % 6]}${pad(3100000 + n * 45127 % 900000, 7)}`,
    brand: { primary, accent, emblem },
    business: {
      commercialLicenseNumber: `DXB-CL-${pad(720000 + n * 1373, 6)}`,
      businessTrn: `1003${pad(48210000000 + n * 7310731, 11)}`,
      vatRegistrationNumber: `VAT-AE-${pad(5500000 + n * 24689, 7)}`,
      address1: `Office ${100 + n * 7}, ${BUILDINGS[i % BUILDINGS.length]}, ${area}`,
      address2: freeZone ? `Free Zone Unit ${pad(n, 3)}` : `Near ${['Dubai International Airport', 'Al Garhoud Bridge', 'Deira City Centre', 'Mall of the Emirates', 'Dubai Creek'][i % 5]}`,
      city: 'Dubai',
      zipCode: pad(10000 + n * 377, 6),
      mobileNumber: `${MOBILE_PREFIX[(i + 3) % 6]}${pad(4200000 + n * 38711 % 800000, 7)}`,
      websiteAddress: `www.${slug.replace('.', '')}.ae`,
      yearsInBusiness: String(2 + (n * 3) % 24),
      natureOfBusiness: NATURE[i % NATURE.length],
      annualProjectedVolume: String(1200000 + n * 85000),
      expectedMonthlyTransVolume: String(100000 + n * 7000),
      averageTransVolume: String(15000 + n * 900),
      maxDailyVolume: String(25000 + n * 1500),
      highestSingleTransactionValue: String(60000 + n * 4000),
      numberOfOutlets: String(1 + (n % 4)),
      numberOfEmployees: String(12 + n * 9),
    },
    stakeholder: {
      name: person(i * 2), dateOfBirth: `${shYear}-${pad(1 + n % 12, 2)}-${pad(1 + (n * 3) % 27, 2)}`,
      nationality: NATIONALITY[i % NATIONALITY.length], residency: 'United Arab Emirates', sharePercentage: '100',
      idType: 'Passport', idNumber: `P${pad(4810000 + n * 3331, 7)}`,
    },
    signatory: {
      name: person(i * 2 + 1), designation: ['Managing Director', 'General Manager', 'Chief Executive Officer', 'Finance Director', 'Operations Director'][i % 5],
      email: `${slug.split('.')[0]}.sign@yopmail.com`, dateOfBirth: `${asYear}-${pad(1 + (n * 5) % 12, 2)}-${pad(1 + (n * 7) % 27, 2)}`,
      nationality: 'Emirati', residency: 'United Arab Emirates', idType: 'Emirates ID', idNumber: emiratesId(asYear, 1200000 + n * 4733),
    },
    bank: {
      bankMatch: bank.match, iban: iban(bank.code, `000${account13}`), accountNumber: account13,
      accountName: `${shortName} ${suffix}`, bankBranch: bank.branch, bankEmirate: 'Dubai', currency: 'AED',
    },
    admin: {
      adminName: person(i + 40), adminContactNumber: `${MOBILE_PREFIX[(i + 1) % 6]}${pad(5300000 + n * 29191 % 600000, 7)}`,
      adminEmailAddress: `${slug.split('.')[0]}.admin@yopmail.com`, adminCivilId: emiratesId(1975 + n % 20, 3400000 + n * 5521),
    },
    invoice: {
      templatePdf: TEMPLATES[i],
      ...(n > 30 ? { templateDir: 'invoice-template/freight-pdf', freightStyle: FREIGHT_STYLES[n - 31] } : {}),
      date: dateDMY(invoiceDate), dueDate: dateDMY(dueDate), currency: 'AED', supplierVat: 0,
      buyer: { name: 'MILTON BUYERS', uniqueId: 'PDAMB63626', email: 'miltonbuyers@yopmail.com' },
      lines,
    },
    compliance: 'No',
  };
});

// Uniqueness guard: these values must never repeat across the 30.
const keys = ['email', 'mobile', 'business.commercialLicenseNumber', 'business.businessTrn', 'business.vatRegistrationNumber', 'business.mobileNumber', 'business.websiteAddress', 'bank.iban', 'bank.accountNumber', 'stakeholder.idNumber', 'signatory.idNumber', 'signatory.email', 'admin.adminEmailAddress', 'admin.adminCivilId', 'admin.adminContactNumber', 'shortName'];
const get = (o, k) => k.split('.').reduce((a, p) => a[p], o);
for (const k of keys) {
  const vals = suppliers.map((s) => get(s, k));
  const dup = vals.find((v, i) => vals.indexOf(v) !== i);
  if (dup) throw new Error(`Duplicate ${k}: ${dup}`);
}
const allInv = suppliers.flatMap((s) => s.invoice.lines.map((l) => l.invoiceNumber));
if (new Set(allInv).size !== allInv.length) throw new Error('Duplicate invoice number');
for (const s of suppliers) {
  if (s.business.mobileNumber.length !== 9 || s.mobile.length !== 9) throw new Error(`Mobile not 9 digits: ${s.shortName}`);
  if (s.signatory.idNumber.length !== 15 || s.admin.adminCivilId.length !== 15) throw new Error(`Emirates ID not 15 digits: ${s.shortName}`);
  if (s.bank.iban.length !== 23) throw new Error(`IBAN length: ${s.shortName}`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(suppliers, null, 2));
console.log(`Wrote ${suppliers.length} suppliers to ${OUT}`);
