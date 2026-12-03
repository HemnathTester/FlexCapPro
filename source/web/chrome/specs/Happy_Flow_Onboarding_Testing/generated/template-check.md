# Invoice template check (2026-11-27)

How it was checked: Supplier portal, Invoice list, click the Invoice Number link of the single invoice (opens a PDF in a new tab).
Compared with the template PDF the supplier uploaded during onboarding. Only the layout was compared; data and amounts were ignored.

- Script: `HF-TEMPLATE-CHECK.spec.ts`.
- Files: `generated/<folder>/evidence/template/generated-invoice.pdf`.
- HF-02, 09, 24 and 27 were checked by hand. The others were compared by review agents using the same rules.

| Supplier | Uploaded template | Result | Main differences / defects |
|---|---|---|---|
| HF-02 | 02_Free_Zone_JAFZA_Goods_Tax_Invoice | Match with defects | Bill To / Ship To headings missing, Ship To stacked under Bill To; name overlaps address; TOTAL bar text misaligned; footer pushed to page 2; Arabic bank heading words reversed |
| HF-03 | 03_Export_Zero_Rated_Tax_Invoice | Match with defects | green+tan top bar now black; Arabic title word order wrong; Buyer + Invoice cards merged; Bank + Declaration merged; zero-rated box past right margin; footer on page 2 |
| HF-04 | 04_Consulting_Tax_Invoice_USD_with_AED_VAT | Match with defects | both totals tables broken (rows interleaved, TOTAL values below bars); title font changed; sidebar short |
| HF-05 | 05_Auto_Workshop_Tax_Invoice_Parts_Labour | Match with defects | red rule strikes through Arabic headings; Vehicle grid collapsed; column spacing off; signature lines merged; footer on page 2 |
| HF-06 | 06_Real_Estate_Brokerage_Commission_Invoice | Match with defects | subtitle struck through; Invoice Details + Bill To merged with misaligned rows; signature lines merged |
| HF-07 | 07_Gold_Jewellery_Tax_Invoice_Reverse_Charge | Match with SEVERE defects | logo overlaps name; Gold Rate bar shifted off page ("ATE 24K"); Arabic runs into English; notes past right margin; footer on page 2 |
| HF-08 | 08_Facility_Management_AMC_Tax_Invoice | Match with defects | Bill To + Site cards merged ("العميل" collides); KPI boxes merged; email wraps mid-word; "[Company Name]" placeholder left; footer on page 2 |
| HF-09 | 09_Exhibition_Event_Services_Tax_Invoice | Match with SEVERE defects | gradient header now black; address cut off by event strip; 3 cards merged; bank, totals, signatures and footer spill to page 2 |
| HF-10 | 10_FMCG_Wholesale_Bilingual_Tax_Invoice | Match with defects | Arabic company block left as placeholder "[اسم الشركة]"; totals values misaligned; signatures + footer on page 2 |
| HF-11 | 03_Simplified_Tax_Invoice_Retail | Match | AMOUNT PAID bar shows no value |
| HF-12 | 04_Progress_Invoice_Contracting | Match with defects | summary values in mid-page; AMOUNT DUE orange-on-orange (invisible); Due Date under wrong column |
| HF-13 | 05_Patient_Invoice_Clinic | Match with defects | totals in label column; PATIENT PAYABLE value nearly invisible |
| HF-14 | 06_Fee_Invoice_School | Match with defects | logo spills out of round placeholder; AMOUNT DUE barely readable |
| HF-15 | 07_Rental_Invoice_Vehicle | Match with defects | address runs into "Payment Mode"; BALANCE DUE barely readable |
| HF-16 | 08_Proforma_Invoice | Match with defects | address runs into "Quotation Ref"; TOTAL barely readable |
| HF-17 | 09_Tax_Credit_Note | Match with defects | header subtitle tiny/wrapped; TOTAL CREDIT faint |
| HF-18 | 10_Subscription_Invoice_Software | Match | none |
| HF-19 | 01_Freight_Invoice | Match with defects | totals in label column; TOTAL and Invoice No. faint on navy; bank values tiny |
| HF-20 | 01_Tax_Invoice_Coloured_Flow | Match | sample seller "Crescent Office Supplies LLC" not replaced by the supplier |
| HF-21 | 02_Commercial_Invoice_Export | Match with defects | TOTAL CIF invisible on black bar; Final Destination in wrong cell; uneven rows |
| HF-22 | 02_Tax_Invoice_Plain_Grid | Match | sample seller "Marwa Electricals Trading LLC" not replaced |
| HF-23 | 03_Tax_Invoice_Boxed_Tally_Style | Match with defects | page pushed down ~1 inch; PAY link overlaps footer; "Sl. No." header cut; sample seller "Gulf Horizon Packaging LLC" and old VAT-in-words text left |
| HF-24 | 04_Tax_Invoice_Minimal_Slate | Match with defects | customer address tiny and overlaps TRN; sample seller "Oryx Freight Services LLC" not replaced |
| HF-25 | 05_Tax_Invoice_Orange_Ruled | Match | address font small; sample seller "Palm Grove Catering Services" not replaced |
| HF-26 | 06_Tax_Invoice_Burgundy_Framed | **NO MATCH** | generic app layout used instead of the template |
| HF-27 | 07_Tax_Invoice_Amber_Dark_Header | **NO MATCH** | generic app layout used instead of the template (checked by hand) |
| HF-28 | 08_Tax_Invoice_Minimal_Red_Accent | **NO MATCH** | generic app layout used instead of the template |
| HF-29 | 09_Rent_Invoice_Property | **NO MATCH** | generic app layout used instead of the template |
| HF-30 | 10_Bilingual_Tax_Invoice_Arabic_English | **NO MATCH** | generic app layout used instead of the template; no Arabic at all |

## Totals

| Result | Count | Suppliers |
|---|---|---|
| Match | 5 | 11, 18, 20, 22, 25 |
| Match with defects | 19 | 02-10, 12-17, 19, 21, 23, 24 |
| No match | 5 | 26-30 |

Template sample seller left in place of the supplier's details: HF-20, 22, 23, 24, 25. Placeholder text left: HF-08, HF-10.

## Data notes (outside the template check)

- HF-02: the line VAT shows 5.10 instead of 20.40.
- HF-02: "Fils Only" is repeated in the amount in words.
