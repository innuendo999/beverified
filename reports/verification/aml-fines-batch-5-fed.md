# AML fines, batch 5: Federal Reserve (2025 and 2026) and OCC September 2025

Checked 8 Dec 2026. The lists were read in the owner's Chrome through Claude in Chrome (owner decision, 8 Dec 2026). Order pages were read in the browser PDF viewer, page by page, and pins were set from the printed page numbers.

## OCC, NR 2025-90 (18 Sep 2025)

No actions against banks. Five prohibition orders (PPP fraud, theft from ATMs, misappropriation) and two terminations (Gateway Bank, Vast Bank). Nothing in scope.

## Federal Reserve list

Source: the list page loads `https://www.federalreserve.gov/supervisionreg/files/ea-cms-recent.json`, which holds actions from 2025 on (`ea-old.json` has none from 2025).

### 2025: 36 actions, none in scope

- 17 prohibitions: misappropriation, embezzlement, check fraud, CARES Act loan fraud, insider lending. None for AML control failures.
- Section 19 letters and one modification: out.
- Bank of Hawaii (24 Feb 2025), Belt Valley Bank and The Halstead Bank (12 Sep 2025): flood insurance civil money penalties.
- Frankewing Bancshares C&D (20 Feb 2025): source of strength, capital, cash flow. No BSA/AML.
- Discover Financial Services consent order and $100M penalty (18 Apr 2025): interchange fees overcharged from 2007 to 2023. Not AML.

### 2026 (to 8 Dec): two in scope

| Entry | Document | In scope because |
|---|---|---|
| `fed-26-052-b-hc` | C&D 26-052-B-HC, American Express Company and TRS, 8 Oct 2026, 8 pp. | Suspicious activity reporting and transaction monitoring findings (p. 2); same case as OCC AA-ENF-2026-46/47 |
| `fed-26-040-wa-rb-sm` | Written Agreement 26-040-WA/RB-HC, 26-040-WA/RB-SM, IDFPR 2026-DB SUP-03, Iuka Bancshares and The Iuka State Bank, 15 Jul 2026, 16 pp. | Recital on AML/BSA deficiencies (p. 2); BSA/AML program article ¶14 (pp. 11-12). Only the BSA/AML items are recorded, as for OCC formal agreements |

Out: Community Bankshares C&D (14 Apr 2026), TS Banking Group (6 Jul 2026), SouthPoint Bancshares (14 Aug 2026), Ontario Bancorporation (24 Sep 2026) written agreements: capital and source of strength, no BSA/AML. Small Business Bank prompt corrective action (29 Jun 2026): capital. Jason Burns C&D (25 Jun 2026): unsafe lending. Rush F. Harding III C&D and CMP (16 Nov 2026): fiduciary duty and Regulation W.

## Checked against the documents

- American Express: position "without Amex or TRS admitting or denying" p. 3; effective date p. 8; requirements ¶1 pp. 3-4, ¶2 pp. 4-5, ¶3 p. 5, ¶4 p. 5. No civil money penalty in this order.
- Iuka: executed 15 Jul 2026 (p. 15); examination dated 27 May 2026 (p. 2). No admission clause read; position recorded as not stated.
- Excerpts are verbatim from the PDFs; `fetch.mjs` in GitHub Actions confirms them against the document text and stores hash, pages and archive copy.
