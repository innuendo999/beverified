# Crypto KYC scoring methodology, Crypto KYC 1.0 (draft, 2026-12-10)

Status: **draft for the owner's approval** (buyer profile, eligibility, criteria and weights). Nothing here is published or scored yet. Same order as eKYC 1.0 and Liveness 1.1: this spec, then the methodology section on /methodology/ with a date, then data, then scores, then the ranking switch.

Applies to the ranking `/providers/crypto/` (rankings.yml key `crypto`). The H1 and title stay as they are (owner's).

## Why crypto KYC needs its own rubric

Today the page sorts 4 entries by the shared v3.1 score, and two of them do no customer KYC: ComplyAdvantage (screening only, no identity verification) and Chainalysis (on-chain analytics, no review, no score of our own). The owner's rule of 2026-11-04 says this ranking is for providers with customer KYC, and the page's own description promises "onboarding checks, sanctions and wallet screening, and Travel Rule support". v3.1 scores none of the crypto parts, so a general IDV vendor and a vendor built for exchanges get the same score.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

GSC, 28 days to 9 Dec 2026: `/providers/crypto/` 882 impressions, 1 click, average position 17.9 (subheading audit of 9 Dec).

## 1. Buyer profile (ICP)

**Firm:** a custodial virtual asset service provider that onboards retail customers remotely: centralised exchange, broker, custodial wallet or neobank with a crypto account, on/off-ramp, crypto card programme. **Main markets: EU/EEA (MiCA CASP + AMLD/AMLR + Transfer of Funds Regulation), US (FinCEN MSB + state licences), UK (FCA registration).** Other markets have the same jobs; the score does not change by region.

**Size:** from a newly licensed CASP with a few hundred signups a month to an exchange with tens of thousands a day. Size changes price and deployment, not the jobs.

**Buying group:**
- MLRO or head of compliance (accountable): will the supervisor accept our onboarding and our sanctions controls?
- Head of product or growth: how many good customers finish, and how fast can they deposit?
- Engineering: one integration or three (KYC, wallet screening, Travel Rule)?
- Sanctions or fraud lead: can we see where the user really is, and which wallets they use?

Not the ICP: Travel Rule-only buyers (the Travel Rule ranking), blockchain analytics buyers who already run KYC elsewhere (no ranking yet; Know Your Wallet stays a glossary term, owner 2026-11-17), non-custodial wallets and DeFi front ends with no onboarding duty.

## 2. Jobs to be done and the evidence behind them

Regulators, official texts and enforcement first; law-firm summaries only to find the primary text. Accessed 10 Dec 2026.

| # | Job | Evidence | What it means for the rubric |
|---|---|---|---|
| 1 | Verify every customer before they trade or withdraw, with no "KYC-light" route | DOJ, OKX plea, 24 Feb 2025, more than $504M: until about November 2022 retail customers could open an account, move funds and trade without completing KYC. DOJ, KuCoin plea, 27 Jan 2025, about $297M: until at least July 2023 no identifying information was required. NYDFS consent order, Coinbase, 4 Jan 2023, $50M penalty: KYC/CDD treated as a check-the-box exercise | **Identity and fraud defence** is the largest criterion: the vendor must verify identity, not just collect data |
| 2 | Keep people in sanctioned or prohibited places out, including those on a VPN | OFAC settlement, Binance, 21 Nov 2023, $968.6M: IP screening let users switch IP with a VPN and keep trading after failing KYC screening. OFAC, Poloniex, 1 May 2023, $7.6M: users who gave a sanctioned-country address at KYC kept using the platform. OFAC Sanctions Compliance Guidance for the Virtual Currency Industry, Oct 2021: geolocation and IP blocking, screening known VPN IPs, improbable logins. DOJ OKX: an employee told a customer to say they were in the UAE | **Location and sanctions controls** gets its own criterion: IP geolocation, VPN and proxy detection, document vs residence vs IP mismatch, sanctions and PEP screening |
| 3 | Spot one person behind many accounts, or accounts run for someone else | EBA ML/TF Risk Factors Guidelines, Guideline 21 for CASPs (amended 16 Jan 2024): 21.5(a)(vi) IP linked to darknet or anonymising software incl. VPN; 21.5(b)(iii) an IP or mobile device linked to multiple customers; 21.5(b)(v) address, location or IP linked to other users' accounts; 21.12(j) monitor customer IPs against other customers | Device and IP linking counts under location controls |
| 4 | Know which wallets a customer uses, and prove a self-hosted wallet is theirs | EU TFR (Regulation 2023/1113): on transfers over EUR 1,000 to or from a self-hosted address the CASP checks that the customer owns or controls it. EBA Travel Rule Guidelines (EBA/GL/2024/11) para 83: at least one of unattended or attended verification under the remote onboarding guidelines, a predefined small transfer, a signed message, or other technical means; para 77: identify self-hosted addresses with blockchain analytics or third-party data. EBA GL 21.11 and 21.13: advanced analytics tools applied on a risk-sensitive basis, focus on self-hosted addresses | **Wallet and on-chain checks** gets its own criterion: wallet screening with a named data source, a wallet ownership check by a para 83 method, ongoing KYT |
| 5 | Route high-risk customers to EDD, get source of funds, act on it | FCA Final Notice, CB Payments (Coinbase group), 23 Jul 2024, £3.5M: 13,416 high-risk customers onboarded or served despite a voluntary requirement not to. NYDFS Coinbase 2023: at least 14,000 customers needing EDD not reviewed. EBA GL 21.12(c)(ii) and (d): source of wealth, and evidence of the source of funds or crypto-assets for higher-risk transactions | **Risk, EDD and ongoing monitoring**: risk scoring or rules that block or route, source of funds collection, re-KYC, case management |
| 6 | Monitor after onboarding and clear alerts, even when the work is outsourced | Central Bank of Ireland, Coinbase Europe, 6 Nov 2025, €21.5M: 30.4M transactions not properly monitored after configuration faults; monitoring was outsourced to a group company and Coinbase Europe stayed responsible. NYDFS Coinbase 2023: backlog of more than 100,000 unreviewed alerts by end of 2021 | Ongoing monitoring and case management in criterion 5; KYT in criterion 4 |
| 7 | Send and receive Travel Rule data | EU TFR: originator and beneficiary data on every CASP-to-CASP transfer, no minimum. US 31 CFR 1010.410(f): USD 3,000. FATF 7th targeted update, 16 Jul 2026: 83% of surveyed jurisdictions have passed Travel Rule laws (73% in 2025) | **Travel Rule** stays, at 10%: depth is scored in the Travel Rule ranking, here only whether it comes in the same workflow |
| 8 | Stop deepfakes and synthetic identities | FATF 7th targeted update, 16 Jul 2026: growing use of deepfakes and synthetic identities. FinCEN FIN-2024-Alert004 (13 Nov 2024): deepfake documents used to get past identity checks | Part of Identity and fraud defence (IDV 1.0 Fraud defense table) |

What the evidence does **not** support, so it stays out of the score:
- **"MiCA-compliant KYC" labels.** MiCA authorises CASPs, not KYC vendors. A vendor cannot be MiCA-licensed for KYC.
- **Crypto customer logos and counts** ("used by Bybit"). Marketing; may appear as a vendor-stated fact on the card, never in the score.
- **Number of chains or tokens covered by wallet screening.** Not comparable across vendors and not published the same way.
- **Pass rates, accuracy, conversion figures.** Same rule as IDV 1.0.

## 3. Ranking eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. **Sells customer identity verification itself** (`capabilities.identity_verification` = `yes` or `add_on`). Owner rule 2026-11-04. ComplyAdvantage and Chainalysis leave the ranking under this rule.
3. Names crypto, VASP or CASP customers as a use case on its own site or docs.
4. **At least one crypto-specific control in its own product or a named integration:** wallet screening, wallet ownership check, KYT, or Travel Rule. A general IDV vendor without any of them is ranked in Identity Verification, not here. *(Owner to confirm: without rule 4 almost every IDV vendor qualifies through rule 3.)*
5. Generally available. Announced products are listed with their status only.

A provider that fails a rule is left out, not scored low. The page shows "Not in this ranking, and why" for the providers that left it.

## 4. Rules for every criterion

As IDV 1.0 and eKYC 1.0: sub-score 1 to 5 in steps of 0.5; evidence level per sub-score; no public data = "Not publicly disclosed", weight shared out over the scored criteria; a register we checked that does not list the provider scores as "not listed"; Crypto KYC score = weighted average rounded to 0.1, stored in `category_scores.crypto`; user ratings, payment, affiliate, paid-link and sponsored status never enter. Values are read from the record, never retyped. Ranking: top 10 only, or the real count if fewer qualify.

**Named source rule (new):** a wallet screening or KYT feature counts fully only when the vendor names the data source (its own engine, or a named partner such as Chainalysis, Elliptic, TRM Labs, Crystal, Merkle Science). An unnamed source counts as vendor-stated at reduced points. This is the KYCAID con already on the page ("crypto address check names no data provider").

## 5. Criteria and weights

| Criterion | Weight | Buyer question | Who asks |
|---|---|---|---|
| Identity and fraud defence | 25% | Does every customer get a real identity check that stops forged documents, spoofs and deepfakes? | MLRO, fraud |
| Location and sanctions controls | 20% | Can we keep sanctioned and prohibited users out, even on a VPN? | Sanctions, MLRO |
| Wallet and on-chain checks | 20% | Do we know which wallets the customer uses and what they touched? | MLRO, sanctions |
| Risk, EDD and ongoing monitoring | 15% | Do high-risk customers get EDD and source of funds, and do alerts get cleared? | MLRO |
| Travel Rule | 10% | Does Travel Rule come in the same workflow? | MLRO, engineering |
| Integration | 5% | Can we test it and go live fast? | Engineering, product |
| Pricing | 5% | What will we pay? | Procurement |

### Identity and fraud defence (25%)

Read from IDV 1.0, not re-scored: sub-score = 2/3 × IDV 1.0 Fraud defense + 1/3 × IDV 1.0 Coverage, rounded to 0.5. Crypto exchanges serve many countries, so coverage stays in, with a smaller share. For a candidate without an IDV 1.0 score (Blockpass), the scorer computes both sub-scores from the record with the IDV 1.0 functions.

### Location and sanctions controls (20%)

Points, sub-score = points + 1, cap 5; `yes` and `add_on` both count:

| Evidence | Points |
|---|---|
| Sanctions and PEP screening in the same platform, with ongoing monitoring (`sanctions_pep` + `ongoing_monitoring`) | +1 |
| IP geolocation with country rules at onboarding or login (new key `capabilities.geo_ip`) | +1 |
| VPN, proxy or Tor detection (new key `capabilities.vpn_detection`) | +1 |
| Mismatch check between document country, stated residence and IP or phone country (new key `capabilities.location_mismatch`) | +0.5 |
| Device or IP linking across accounts (`capabilities.device_intelligence`) | +0.5 |

### Wallet and on-chain checks (20%)

| Evidence | Points |
|---|---|
| Wallet address screening at deposit or withdrawal, data source named (new key `capabilities.wallet_screening`, with `data_source`) | +1.5 (unnamed source +0.5) |
| Self-hosted wallet ownership check by an EBA/GL/2024/11 para 83 method: signed message, small test transfer, or verification that shows the address (new key `capabilities.wallet_ownership`, with `methods[]`) | +1 |
| Ongoing on-chain monitoring (KYT) of deposits and withdrawals, with alerts (new key `capabilities.kyt`, same named-source rule) | +1 (unnamed +0.5) |
| Wallet risk feeds the customer risk profile (new key `capabilities.wallet_risk_profile`) | +0.5 |

Sub-score = points + 1, cap 5.

### Risk, EDD and ongoing monitoring (15%)

One point each, sub-score = points + 1, cap 5:
- risk scoring or rules that route high-risk customers to EDD or block them (`risk_scoring`);
- source of funds or source of wealth collection, questionnaire and documents (new key `capabilities.source_of_funds`);
- ongoing monitoring or re-KYC (`ongoing_monitoring` or `reverification`);
- case management with alert queues (`case_management`);
- exportable, time-stamped audit trail per customer (`audit_trail`).

### Travel Rule (10%)

- Own Travel Rule product scored under Travel Rule 1.0: sub-score = its `category_scores.travel-rule` score.
- Integration with a named Travel Rule provider or network in the same workflow: 3.
- Travel Rule stated, no route named: 2.
- None found: 1.

### Integration (5%)

Points, sub-score = points + 1, cap 5: self-serve sandbox or free trial +1.5; public API docs without login +1; SDKs for web, iOS and Android +1; no-code flow builder +0.5.

### Pricing (5%)

The v3.1 Pricing table, unchanged (quote-only = 2). Per-check price for KYC only; wallet screening priced separately is shown on the card, not scored.

### Deductions

Public regulatory action or a disclosed breach in the last 24 months, -1 on the criterion it concerns (a data breach on Identity and fraud defence), from `incidents.yml` (`counted: false` is not deducted). *(Owner to confirm where the deduction sits; eKYC puts it on Assurance, this rubric has no Assurance criterion.)*

## 6. What the score cannot measure

Pass rate, how well a VPN detector catches a given VPN, the quality of a wallet screening data set, and how a given supervisor judges a setup. The page keeps a plain line on this next to the table, plus a short "What to ask before you sign" list built from jobs 2, 4 and 6: who supplies wallet data, which para 83 methods the wallet check supports, how location signals are logged for an audit, what happens to an alert the vendor's system raises.

## 7. New data fields

- `capabilities.geo_ip`, `capabilities.vpn_detection`, `capabilities.location_mismatch`, `capabilities.wallet_risk_profile`, `capabilities.source_of_funds`: same shape as other capabilities (`status`, `note`, `source`, `checked`), written by `scripts/set-capabilities.py`.
- `capabilities.wallet_screening{ status, data_source, note, source, checked }` and `capabilities.kyt{ status, data_source, note, source, checked }`. `data_source`: `own`, a partner name, or `not_named`.
- `capabilities.wallet_ownership{ status, methods[]: signed_message | test_transfer | attended | unattended | other, note, source, checked }`.
- `capabilities.travel_rule{ status, route: own | <partner name> | not_named, note, source, checked }`. Different from the Travel Rule records' own fields: this one says how a KYC vendor reaches Travel Rule.
- `category_scores.crypto{ score, breakdown[], methodology: crypto-kyc-1.0, scored }`, written by `scripts/rescore-crypto.mjs --write`, never by hand.
- Category file `crypto.yml`: `score_source: category`, `score_label: Crypto KYC score`, `rubric: rubricCrypto`, `methodology_label: Crypto KYC 1.0`, `methodology_anchor: '#crypto-kyc'`.

Data gaps on 10 Dec 2026: no record holds any of the new keys. Text mentions of crypto, wallets or Travel Rule (count of lines in the record): Blockpass 61, Sumsub 13, Didit 11, IDnow 10, Persona 9, Zyphe 9, Signicat 8, KYCAID 6, Fourthline 6, Veridas 4, Socure 3. Every candidate needs a data pass from its own site and docs (verification-spec), sources dated.

**Candidate pool for the data pass:** the two current entries that pass rule 2 (Sumsub, KYCAID) plus every reviewed IDV vendor that names crypto customers: Blockpass, Didit, Persona, Zyphe, IDnow, Signicat, Fourthline, Veridas, Socure, iDenfy, ComplyCube, Shufti Pro, Veriff, Ondato, Jumio, Incode, Onfido. Rule 3 and rule 4 are checked first; only those that pass get the full data pass.

## 8. Rollout

1. This file. Owner approves ICP, eligibility (rule 4 in particular), criteria and weights.
2. Methodology page: "Crypto KYC" section with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricCrypto`. Published before any score.
3. Data: rules 3 and 4 for the candidate pool, then the new fields for those that pass (`scripts/crypto-data/batch-1.json`).
4. `scripts/rescore-crypto.mjs` reuses the v3.1 and IDV 1.0 functions, writes `reports/rescore-crypto-1.0.csv`. Owner reviews; manual overrides only with a written reason.
5. One PR: ranking re-ordered, cards, quick answer, FAQ and "Not in this ranking, and why" rewritten from the records (humanizer, invisible-characters, pre-publish check). The explainer's "OpenVASP" mention is checked against the terms rule while the page is open.

## 9. Open questions for the owner

1. **Rule 4** (at least one crypto-specific control): keep it, or let any IDV vendor with crypto customers in?
2. **Weights** as in section 5. The main choice: location controls and wallet checks at 20% each, Travel Rule at 10%.
3. **Where the incident deduction sits** (section 5, Deductions).
4. **ComplyAdvantage and Chainalysis** leave the ranking under rule 2. Chainalysis stays in `tracked.yml`; a separate wallet screening ranking is a later question (Know Your Wallet decision of 17 Nov).
5. **Provider consultation** before publishing, as with Travel Rule 1.0, or publish directly as with eKYC 1.0?

## Sources

Opened on 10 Dec 2026 (WebFetch; the two EBA PDFs came from stored copies of 14 Nov and 12 Nov 2026):
1. EBA, Guidelines amending the ML/TF Risk Factors Guidelines (CASPs, Guideline 21), 16 Jan 2024. https://www.eba.europa.eu/sites/default/files/2024-01/a3e89f4f-fbf3-4bd6-9e07-35f3243555b3/Final%20Amending%20%20Guidelines%20on%20MLTF%20Risk%20Factors.pdf
2. EBA, Travel Rule Guidelines, EBA/GL/2024/11, 4 Jul 2024 (paras 77, 78, 83 to 86). https://www.eba.europa.eu/sites/default/files/2024-07/6de6e9b9-0ed9-49cd-985d-c0834b5b4356/Travel%20Rule%20Guidelines.pdf
3. FATF, 7th Targeted Update on VAs/VASPs, 16 Jul 2026. https://www.fatf-gafi.org/en/news/targeted-updated-va-vasps-2026.html

Primary pages seen through search results on 10 Dec 2026, to open in full before the methodology page is written:
4. DOJ SDNY, OKX pleads guilty, 24 Feb 2025. https://www.justice.gov/usao-sdny/pr/okx-pleads-guilty-violating-us-anti-money-laundering-laws-and-agrees-pay-penalties
5. DOJ SDNY, KuCoin pleads guilty, 27 Jan 2025. https://www.justice.gov/usao-sdny/pr/kucoin-pleads-guilty-unlicensed-money-transmission-charge-and-agrees-pay-penalties
6. OFAC, Enforcement release, Binance Holdings, 21 Nov 2023. https://ofac.treasury.gov/media/932351/download
7. OFAC, Enforcement release, Poloniex, 1 May 2023. https://ofac.treasury.gov/media/931701/download
8. OFAC, Sanctions Compliance Guidance for the Virtual Currency Industry, Oct 2021 (already a source of the crypto exchange checklist). https://ofac.treasury.gov/media/913571/download
9. FCA, Final Notice, CB Payments Ltd, 23 Jul 2024. https://fca.org.uk/publication/final-notices/cb-payments-limited-2024.pdf
10. Central Bank of Ireland, Enforcement action against Coinbase Europe Limited, 6 Nov 2025, and settlement notice. https://www.centralbank.ie/docs/default-source/news-and-media/legal-notices/settlement-agreements/settlement-notice-coinbase-europe-limited.pdf
11. NYDFS, Coinbase consent order, 4 Jan 2023. https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202301041
12. Regulation (EU) 2023/1113 (TFR). https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1113
13. FinCEN, FIN-2024-Alert004, 13 Nov 2024. https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf
14. 31 CFR 1010.410(f) (US Travel Rule threshold). https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.410
