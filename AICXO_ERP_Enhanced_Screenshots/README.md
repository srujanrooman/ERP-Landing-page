# AICXO ERP — Enhanced (demo-data) screenshots

All inserted records are **fictional demonstration data** for the invented company
**Apex Industrial Solutions Pvt. Ltd.** (INR, DD-MM-YYYY). They are not real Rooman or customer data.
Originals are untouched in the parent folder; each enhanced copy keeps the original pixel dimensions (verified) and PNG format.

Method: the original screenshot is the base layer. Only the text cells listed below were covered with the
sampled background colour and re-typeset in Inter (the app's own typeface) at calibrated size, weight, colour and baseline.
Sidebar, top bar, buttons, icons, headers, status pills, filters and layout are untouched.

| # | File | Status | What changed |
|---|------|--------|--------------|
| 01 | `01_Setup/setup_page-demo.png` | **Unchanged copy** | The Designation list was already populated; no blank fields. Nothing forced in. |
| 02 | `02_Accounts/accounts-page-demo.png` | Enhanced | KPI card "Total Incoming Bills" → ₹ 11.40 L. "Incoming Bills (Purchase Invoice)" bar chart redrawn: y-axis 0 / 50 K / 1 L / 1.5 L / 2 L and 13 monthly bars (Dec 2025–Dec 2026) that sum to ₹11,40,000. "Accounts Payable Ageing" donut redrawn with 0-30 ₹2,10,000, 31-60 ₹1,85,000, 61+ ₹1,25,000 (total ₹5,20,000); legend values added under 0-30 and 31-60. |
| 03 | `03_Selling/selling_page-demo.png` | Enhanced | Sales Order list: 10 customer names (Apex Components, Bharat Engineering Works, Prime Industrial Supplies, Nova Manufacturing Solutions, Kaveri Auto Components, Deccan Fabricators, Shakti Hydraulics, Sundaram Precision Tools, Malabar Electricals, Gujarat Forge Industries), Grand Totals (₹1,25,000–₹4,60,000; sum ₹24,80,000 = Sales Revenue), IDs SO-2026-001…010. Dates, status pills and delivery bars unchanged. |
| 04 | `04_Buying/buying_page-demo.png` | Enhanced | Supplier list: 10 names (National Industrial Traders, Precision Components India, Metro Electrical Solutions, Southern Hardware Suppliers, …), supplier groups, IDs SUP-2026-001…010. |
| 05 | `05_Stock/stock_page-demo.png` | Enhanced | Item list: 11 items (Steel Components, Electrical Units, Industrial Bearings, Control Panels, …), item groups, item codes ITM-xxx-001. |
| 06 | `06_Projects/projects_page-demo.png` | **Unchanged copy** | Screen shows only the Activity Type list; no timesheet or billing grid is visible, so there is nowhere to add timesheet data. |
| 07 | `07_Assets/assets_page-demo.png` | **Unchanged copy** | Screen is a settings form with no records to populate. |
| 08 | `08_Quality/quality_page-demo.png` | Enhanced | Dashboard counters: Open Quality Actions 2, Open Non Conformances 1, Open Quality Reviews 1 (matches QA-2026-001 / NC-2026-001 / Monthly Quality Review in the story). |
| 09 | `09_BOS_AI/Ask-BOS-interface-demo.png` | **Unchanged copy** | Banner already complete; the product label reads "AICXO AI". |

## Consistency
Same company and names everywhere: purchases ₹11,40,000 (Accounts KPI = sum of chart bars); payables ₹5,20,000 (donut segments);
sales orders sum to ₹24,80,000; suppliers and stock items reused across screens.

## Limitations (please read)
- Long names are truncated exactly as the real UI truncates them (e.g. "National Indust…"), so the full supplier/customer names are not all readable in the Buying/Selling/Stock lists.
- Not shown in these screens, so not added: Chart of Accounts, quotations, RFQ/PO/PR records, warehouses, quantities and values, serial/batch, timesheets, assets, quality procedures — the screenshots do not contain those views. A fresh capture of those screens is needed for them.
- Accounts "Budget Variance" card (partly cut off at the bottom of the screenshot) is left empty: not enough visible space for a chart.
- Stock list header still reads "20 of 41" and Sales list keeps its original dates/statuses (original UI elements, left untouched).
- Accounts legend: the 4th legend item ("61…") is clipped by the card in the original, so its value is not shown.
- These are composited images, not live product captures. Label them as demonstration data wherever published (the landing page does).
