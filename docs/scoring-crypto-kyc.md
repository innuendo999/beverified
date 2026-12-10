# Crypto KYC scoring methodology, Crypto KYC 1.0 (draft v2, 2026-12-10)

Status: **draft v2.1 for the owner's approval** (buyer profile, eligibility, criteria and weights). Nothing here is published or scored yet. Same order as eKYC 1.0 and Liveness 1.1: this spec, then the methodology section on /methodology/ with a date, then data, then scores, then the ranking switch.

Applies to the ranking `/providers/crypto/` (rankings.yml key `crypto`). The H1 and title stay as they are (owner's).

Draft v1 (same day) was rewritten after a self-review: it scored a crypto compliance suite rather than KYC for exchanges, built its weights on enforcement cases where no vendor could have helped, and missed account farms, data protection, KYB and price at volume. Section 10 lists the changes.

## Why crypto KYC needs its own rubric

Today the page sorts 4 entries by the shared v3.1 score, and two of them do no customer KYC: ComplyAdvantage (screening only) and Chainalysis (on-chain analytics, no review, no score of our own). The owner's rule of 2026-11-04 says this ranking is for providers with customer KYC. v3.1 scores none of the crypto parts, so a general IDV vendor and a vendor built for exchanges get the same score.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

GSC, 28 days to 9 Dec 2026: `/providers/crypto/` 882 impressions, 1 click, average position 17.9.

## 1. What buyers compare (live SERP and AI Mode, 10 Dec 2026)

Owner's Chrome, Google US `pws=0`, AI Mode `peek_pws=0`; full log in the project doc `claude/beverified-semantics.md`.
- "crypto kyc providers": the AI Overview names Sumsub, Jumio, Entrust (Onfido), Veriff, Persona, Socure and Alloy, and puts Chainalysis and ComplyAdvantage in a separate group of AML and blockchain monitoring add-ons. Organic: vendor pages and buyer lists (jewelswap.io: iDenfy, Sumsub, Entrust, Veriff, Jumio, Persona, Didit; fluidrwa.com: identity, KYB, wallet screening and Travel Rule fit). BeVerified not in the top 8.
- "kyc for crypto exchanges": consumer intent (how KYC works, no-KYC options). Not our page's intent.
- AI Mode, "best kyc provider for a crypto exchange": Sumsub, Persona, iDenfy first. Its buyer checklist: native Travel Rule and KYT so the buyer does not stitch vendors together; re-screening of existing users; KYB for institutional traders and market makers; conversion vs fraud balance (human review); cost per approved user, not per check; a pilot on the same test cohort. It then asks the buyer for regions, retail only or KYB too, and whether they already have a KYT or Travel Rule provider.

What this changes: crypto modules matter to buyers who want one vendor, and do not matter to buyers who already run Chainalysis or Notabene. So they get a moderate weight plus a fit filter, not 40% of the score. KYB and price at volume enter the rubric.

## 2. Buyer profile (ICP)

**Firm:** a custodial virtual asset service provider that onboards customers remotely: centralised exchange, broker, custodial wallet or neobank with a crypto account, on/off-ramp, crypto card programme. **Main markets: EU/EEA (MiCA CASP + AMLD/AMLR + TFR), US (FinCEN MSB + state licences), UK (FCA registration).** Other markets have the same jobs; the score does not change by region.

**Size:** from a newly licensed CASP with a few hundred signups a month to an exchange with tens of thousands a day. Bull markets bring signup spikes, so price at volume matters for both ends.

**Buying group:**
- MLRO or head of compliance (accountable): will the supervisor accept our onboarding and our sanctions controls?
- Head of fraud or risk: can it stop farmed and bought accounts?
- Head of product or growth: how many good customers finish, and at what cost per approved user?
- CISO or DPO: what happens if the vendor leaks our users' ID documents?
- Engineering: one integration or three?

Not the ICP: Travel Rule-only buyers (the Travel Rule ranking), blockchain analytics buyers who already run KYC elsewhere (no ranking; Know Your Wallet stays a glossary term, owner 2026-11-17), non-custodial wallets and DeFi front ends with no onboarding duty.

## 3. Jobs to be done and the evidence behind them

Two kinds of evidence, kept apart. **Obligations** (what the exchange must do) come from law, guidelines and enforcement. **Vendor differences** (where one vendor helps more than another) need evidence that the threat or the failure sits at the vendor's layer. Enforcement cases where the exchange chose not to verify (OKX, KuCoin) or worked around its own controls (Binance) prove the obligation, not which vendor is better; they do not set weights.

| # | Job | Obligation | Where vendors differ | Criterion |
|---|---|---|---|---|
| 1 | Stop farmed, bought and synthetic accounts | EBA ML/TF Risk Factors Guidelines, Guideline 21 for CASPs (16 Jan 2024): 21.5(b)(iii) an IP or device linked to multiple customers; 21.12(a) more than one reliable source for identity | CoinDesk (via Yahoo News, page updated 19 Oct 2021): one vendor of verified accounts said it produces 1,500 to 2,000 synthetic verified accounts a month. CertiK: a "KYC actor" can cost as little as USD 8 for a basic exchange or bank account. MIT Technology Review, 15 Apr 2026: nearly two dozen Telegram channels claiming to break major exchanges and banks; one KYC provider saw multi-step attempts including virtual-camera bypasses almost triple. FATF 7th targeted update (16 Jul 2026): deepfakes and synthetic identities growing at scale. FinCEN FIN-2024-Alert004 | **Fraud defence against account abuse** 30% |
| 2 | Keep sanctioned and prohibited users out, including on a VPN | OFAC Sanctions Compliance Guidance for the Virtual Currency Industry (Oct 2021): geolocation and IP blocking, known VPN IPs, improbable logins. OFAC Binance settlement (21 Nov 2023, $968.6M): a user could switch IP through a VPN and keep trading after failing KYC screening, and users logged in from a sanctioned country kept trading when their KYC documents came from another country. OFAC Poloniex (1 May 2023). EBA GL 21.5(a)(vi) anonymising software incl. VPN | Whether the vendor gives IP, VPN and residence-mismatch signals in the onboarding decision, or the exchange must build them | **Location and sanctions controls** 15% |
| 3 | Know the customer's wallets, prove a self-hosted wallet is theirs, send Travel Rule data | TFR (Regulation 2023/1113): ownership check over EUR 1,000 for self-hosted addresses, Travel Rule with no minimum between CASPs. EBA/GL/2024/11 para 83 (signed message, small test transfer, attended or unattended verification showing the address), para 77 (blockchain analytics or third-party data to identify self-hosted addresses). EBA GL 21.11 and 21.13 | One vendor vs three; whether the data source is named. Buyers who already run KYT and Travel Rule elsewhere do not need it (AI Mode, above) | **Crypto modules** 15% + fit filter |
| 4 | Protect users' ID documents | GDPR Art 28 and 32 for EU processors; MiCA CASPs answer for their providers | Fractal ID, a web3 KYC vendor, breach of 14 Jul 2024: names, emails, phones, addresses, wallet addresses and document scans. Coinbase Form 8-K, 15 May 2025: government ID images among the data taken by bribed support agents; USD 180M to 400M estimated cost. KYC data tied to wallets makes users targets | **Data protection** 10% |
| 5 | Route high-risk customers to EDD and keep files current | EBA GL 21.12(c)(ii) and (d): source of wealth, source of funds or crypto-assets. FCA Final Notice, CB Payments (23 Jul 2024, £3.5M): 13,416 high-risk customers onboarded or served despite a restriction. NYDFS Coinbase consent order (4 Jan 2023): onboarding treated as a check-the-box exercise; more than 100,000 unreviewed monitoring alerts by late 2021 | Risk rules that block or route, source of funds collection, re-screening, case management | **Risk, EDD and lifecycle** 10% |
| 6 | Keep cost per approved user down at volume | none (commercial) | Published per-check prices and minimums; AI Mode: compare cost per approved user | **Pricing at volume** 10% |
| 7 | Onboard institutional clients | EU AMLD/AMLR and FinCEN CDD rule for legal entities and beneficial owners | KYB registry, UBO and document checks in the same platform; AI Mode lists it for market makers and corporate accounts | **KYB for institutional clients** 5% |
| 8 | Test, go live, and keep good users passing | EBA/GL/2022/15 paras 13-17: end-to-end tests before go-live | Sandbox, public docs, SDKs, human review of undecided cases | **Integration and review** 5% |

Kept out of the score:
- **"MiCA-compliant KYC" labels.** MiCA authorises CASPs, not KYC vendors.
- **Crypto customer logos and counts** ("used by Bybit"). Marketing; may appear as a vendor-stated fact on the card.
- **Chains or tokens covered by wallet screening.** Not comparable across vendors.
- **Pass rates, accuracy, conversion figures.** Same rule as IDV 1.0. The page tells buyers to compare cost per approved user in a pilot instead.
- **Transaction monitoring of fiat and crypto flows.** Scored in AML (and in TM 1.0 when it exists), not here. The Central Bank of Ireland case against Coinbase Europe (6 Nov 2025, €21.5M) was about monitoring run by a group company, not a KYC vendor.

## 4. Ranking eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. **Sells customer identity verification itself** (`capabilities.identity_verification` = `yes` or `add_on`). Owner rule 2026-11-04. ComplyAdvantage and Chainalysis leave the ranking under this rule.
3. Names crypto, VASP or CASP customers as a use case on its own site or docs.
4. **At least one crypto-specific control in its own product or a named integration:** wallet screening, wallet ownership check, KYT, or Travel Rule. A threshold only; the points come from the Crypto modules criterion. *(Owner to confirm.)*
5. Generally available.

A provider that fails a rule is left out, not scored low. The page has no "Not in this ranking" block (owner, 10 Dec 2026): providers that fail simply do not appear.

## 5. Rules for every criterion

As IDV 1.0 and eKYC 1.0: sub-score 1 to 5 in steps of 0.5; evidence level per sub-score; no public data = "Not publicly disclosed", weight shared out over the scored criteria; Crypto KYC score = weighted average rounded to 0.1, stored in `category_scores.crypto`; user ratings, payment, affiliate, paid-link and sponsored status never enter. Values are read from the record, never retyped. Ranking: top 10 only, or the real count if fewer qualify.

**Named source rule:** a wallet screening or KYT feature counts fully only when the vendor names the data source (its own engine or a named partner). An unnamed source counts at reduced points.

**Presence is not quality.** Most criteria below count whether a control exists, not how well it works. The page says so (section 8), and the weights are set so that commodity features (IP geolocation, sanctions lists) cannot outweigh fraud defence.

## 6. Criteria and weights

| Criterion | Weight | Buyer question | Who asks |
|---|---|---|---|
| Fraud defence against account abuse | 30% | Will it stop forged, farmed, bought and injected identities? | Fraud, MLRO |
| Location and sanctions controls | 15% | Can we keep sanctioned and prohibited users out, even on a VPN? | Sanctions, MLRO |
| Crypto modules | 15% | Can we get wallet checks and Travel Rule from the same vendor? | MLRO, engineering |
| Data protection | 10% | What happens to our users' documents at the vendor? | CISO, DPO |
| Risk, EDD and lifecycle | 10% | Do high-risk customers get EDD, and do files stay current? | MLRO |
| Pricing at volume | 10% | What does an approved user cost at our volume? | Procurement, product |
| KYB for institutional clients | 5% | Can we onboard market makers and corporates in the same tool? | Compliance, sales |
| Integration and review | 5% | Can we test it, go live, and get human review? | Engineering, product |

### Fraud defence against account abuse (30%)

Sub-score = 0.7 × IDV 1.0 Fraud defense + 0.3 × account abuse controls, rounded to 0.5. IDV 1.0 Fraud defense is read from the record (for a candidate without an IDV 1.0 score, computed with the IDV 1.0 functions). Account abuse controls: points, sub-score = points + 1, cap 5:

| Evidence | Points |
|---|---|
| 1:N face search across the client's users or a blocklist (existing key `capabilities.face_search`) | +2 |
| Device or IP linking across accounts (`capabilities.device_intelligence`) | +1 |
| Document template or repeat-document detection across users (new key `capabilities.doc_reuse`) | +1 |

Coverage (180+ countries) is left out: almost every candidate scores 5 on it, so it does not separate them.

### Location and sanctions controls (15%)

Points, sub-score = points + 1, cap 5; `yes` and `add_on` both count:
- sanctions and PEP screening with ongoing re-screening (`sanctions_pep` + `ongoing_monitoring`): +1;
- IP geolocation with country rules at onboarding or login (new key `capabilities.geo_ip`): +1;
- VPN, proxy or Tor detection (new key `capabilities.vpn_detection`): +1;
- mismatch check between document country, stated residence and IP or phone country (new key `capabilities.location_mismatch`): +1.

### Crypto modules (15%)

Points, sub-score = points + 1, cap 5:
- wallet address screening, data source named (new key `capabilities.wallet_screening` with `data_source`): +1.5 (unnamed +0.5);
- self-hosted wallet ownership check by an EBA/GL/2024/11 para 83 method (new key `capabilities.wallet_ownership` with `methods[]`): +1;
- KYT on deposits and withdrawals, data source named (new key `capabilities.kyt`): +1 (unnamed +0.5);
- Travel Rule in the same workflow, own product or a named provider or network (new key `capabilities.travel_rule` with `route`): +1 (route not named +0.5).

Own Travel Rule product and a named integration earn the same point: depth is scored in the Travel Rule ranking, and v1's link to the Travel Rule 1.0 score gave Blockpass (TR 1.0 score 2.3) less than a plain integration.

**Fit filter on the page (not scored):** "I already have a KYT or Travel Rule provider" hides the Crypto modules column and shows the list with that criterion's weight shared out, labelled as a view; ranks in the main table do not change. Other filters: region (EU, US, UK), retail only or with KYB. Same pattern as the Travel Rule fit check and the liveness fit filter. *(Owner to confirm the filter; the alternative is no filter.)*

### Data protection (10%)

Points, sub-score = points + 1, cap 5:
- ISO/IEC 27001 or SOC 2 Type 2, confirmed (certificate or report opened): +1.5;
- configurable retention and deletion of documents and selfies (new key `capabilities.retention_controls`): +1;
- data residency choice (`capabilities.data_residency`): +0.5;
- public subprocessor list (`capabilities.subprocessors`): +0.5;
- published security or trust page with the vendor's data handling (new key `capabilities.trust_page`): +0.5.

Deduction: a counted data breach in the last 24 months, -1 on this criterion. A regulatory action against the vendor, -1 on the criterion it concerns. `counted: false` entries are not deducted.

### Risk, EDD and lifecycle (10%)

One point each, sub-score = points + 1, cap 5: risk scoring or rules that route or block (`risk_scoring`); source of funds or wealth collection, questionnaire and documents (new key `capabilities.source_of_funds`); re-KYC or document refresh (`reverification`); case management (`case_management`); exportable, time-stamped audit trail (`audit_trail`).

### Pricing at volume (10%)

Effective price per full check (document + liveness + face match, minimums included) at 1,000 and 10,000 checks a month, averaged, from published prices only, with the Budget KYC 1.0 bands (≤ $0.50 = 5, ≤ 0.90 = 4, ≤ 1.40 = 3, ≤ 2.00 = 2, else 1). Quote-only = 2. EUR and GBP converted at the ECB rate on the check date. Wallet screening priced separately is shown on the card, not scored.

### KYB for institutional clients (5%)

Points, sub-score = points + 1, cap 5: registry lookup (`kyb_registry`) +1; UBO discovery (`kyb_ubo`) +1.5; corporate document checks (`kyb_documents`) +0.5; ongoing business monitoring (`kyb_monitoring`) +1.

### Integration and review (5%)

Points, sub-score = points + 1, cap 5: self-serve sandbox or free trial +1.5; public API docs without login +1; SDKs for web, iOS and Android +1; human review of undecided cases with published hours or turnaround (`manual_review`) +1.

## 7. Expected effect (no data yet, direction only)

- Moves up: vendors with 1:N face search, device linking and published prices (the fraud and price criteria are 40%).
- Moves down compared with v1: suite vendors whose crypto modules are resold without a named source.
- Fraud defense carries most of the first criterion, so the ranking will look partly like Identity Verification. The difference comes from account abuse controls, location controls, crypto modules, data protection and price at volume.

## 8. What the score cannot measure

Pass rates, how well a VPN detector or a face search works, the quality of a wallet data set, and how a supervisor judges a setup. The page keeps a plain line on this next to the table, and a "What to ask before you sign" list: who supplies wallet data, which para 83 methods the wallet check supports, how long documents are kept and where, what a pilot on the same test cohort shows as cost per approved user.

## 9. New data fields

- Same shape as other capabilities (`status`, `note`, `source`, `checked`), written by `scripts/set-capabilities.py`: `geo_ip`, `vpn_detection`, `location_mismatch`, `doc_reuse`, `source_of_funds`, `retention_controls`, `trust_page`.
- `capabilities.wallet_screening{ status, data_source, … }` and `capabilities.kyt{ status, data_source, … }`; `data_source`: `own`, a partner name, or `not_named`.
- `capabilities.wallet_ownership{ status, methods[]: signed_message | test_transfer | attended | unattended | other, … }`.
- `capabilities.travel_rule{ status, route: own | <partner name> | not_named, … }`.
- Existing keys reused: `face_search` (7 records on 10 Dec 2026), `device_intelligence`, `sanctions_pep`, `ongoing_monitoring`, `risk_scoring`, `reverification`, `case_management`, `audit_trail`, `data_residency`, `subprocessors`, `manual_review`, `kyb_*`.
- `category_scores.crypto{ score, breakdown[], methodology: crypto-kyc-1.0, scored }`, written by `scripts/rescore-crypto.mjs --write`, never by hand.
- Category file `crypto.yml`: `score_source: category`, `score_label: Crypto KYC score`, `rubric: rubricCrypto`, `methodology_label: Crypto KYC 1.0`, `methodology_anchor: '#crypto-kyc'`.

**Candidate pool for the data pass:** Sumsub and KYCAID (current entries that pass rule 2), plus reviewed IDV vendors that name crypto customers or appear in the SERP above: Blockpass, Didit, Persona, iDenfy, Zyphe, IDnow, Signicat, Fourthline, Veridas, Socure, ComplyCube, Shufti Pro, Veriff, Ondato, Jumio, Incode, Onfido (Entrust). Rules 3 and 4 first; only those that pass get the full pass. Alloy, named in the AI Overview, has no review yet.

## 10. Changes from draft v1 (10 Dec 2026)

| v1 | v2 | Why |
|---|---|---|
| Identity and fraud defence 25 (IDV fraud 2/3 + coverage 1/3) | Fraud defence against account abuse 30 (IDV fraud 0.7 + face search, device linking, document reuse 0.3) | Account farms and bought accounts are the crypto-specific threat; coverage is 5 for almost everyone |
| Location and sanctions 20 | 15 | Mostly commodity features; device linking moved to fraud |
| Wallet and on-chain 20 + Travel Rule 10 | Crypto modules 15 + fit filter | Buyers with their own KYT or Travel Rule vendor do not need them; v1 rewarded resellers |
| Travel Rule = TR 1.0 score if own product | One point for own or named route | v1 scored Blockpass's own product below a plain integration |
| Risk, EDD and monitoring 15 | Risk, EDD and lifecycle 10, no transaction monitoring | TM is the AML ranking's job |
| none | Data protection 10 | Fractal ID 2024, Coinbase 2025 |
| Pricing 5 (v3.1 table) | Pricing at volume 10 (Budget KYC bands at 1,000 and 10,000) | Cost per approved user is a buyer criterion (AI Mode) |
| none | KYB 5 | Institutional clients (AI Mode) |
| Integration 5 | Integration and review 5, human review added | Conversion vs fraud balance (AI Mode) |
| Enforcement cases set the weights | Enforcement proves obligations only | Exchanges that chose not to verify say nothing about vendors |

## 11. Rollout

1. This file. Owner approves ICP, eligibility (rule 4), criteria, weights and the fit filter.
2. Methodology page: "Crypto KYC" section with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricCrypto`. Published before any score. Sources 4 to 18 opened in full before this step.
3. Data: rules 3 and 4 for the candidate pool, then the new fields (`scripts/crypto-data/batch-1.json`).
4. `scripts/rescore-crypto.mjs` reuses the v3.1, IDV 1.0 and Budget KYC functions, writes `reports/rescore-crypto-1.0.csv`. Owner reviews; manual overrides only with a written reason.
5. One PR: ranking re-ordered, fit filter, cards, quick answer and FAQ from the records (humanizer, invisible-characters, pre-publish check).

## 12. Open questions for the owner

Decided by the owner, 10 Dec 2026: fit filter yes; no "Not in this ranking" block; no provider consultation, publish directly; no buyer check before the weights are final.

Still open:
1. **Weights** as in section 6.
2. **Rule 4** as a threshold only.
3. **ComplyAdvantage and Chainalysis** leave the ranking under rule 2 (recommended: without customer KYC they would be ranked on screening alone, with the 30% fraud criterion shared out). They leave without a note on the page.

## Sources

Opened on 10 Dec 2026 (WebFetch; the two EBA PDFs came from stored copies of 14 Nov and 12 Nov 2026):
1. EBA, Guidelines amending the ML/TF Risk Factors Guidelines (CASPs, Guideline 21), 16 Jan 2024. https://www.eba.europa.eu/sites/default/files/2024-01/a3e89f4f-fbf3-4bd6-9e07-35f3243555b3/Final%20Amending%20%20Guidelines%20on%20MLTF%20Risk%20Factors.pdf
2. EBA, Travel Rule Guidelines, EBA/GL/2024/11, 4 Jul 2024 (paras 77, 78, 83 to 86). https://www.eba.europa.eu/sites/default/files/2024-07/6de6e9b9-0ed9-49cd-985d-c0834b5b4356/Travel%20Rule%20Guidelines.pdf
3. FATF, 7th Targeted Update on VAs/VASPs, 16 Jul 2026. https://www.fatf-gafi.org/en/news/targeted-updated-va-vasps-2026.html

Live SERP and AI Mode, owner's Chrome, 10 Dec 2026: see `claude/beverified-semantics.md`.

Opened in full on 10 Dec 2026: 4, 5, 6, 9, 11, 14. Seen through search results only: 7, 8, 10, 12, 13, 15 to 18 (the Central Bank of Ireland page failed to load).
4. DOJ SDNY, OKX pleads guilty, 24 Feb 2025. https://www.justice.gov/usao-sdny/pr/okx-pleads-guilty-violating-us-anti-money-laundering-laws-and-agrees-pay-penalties
5. DOJ SDNY, KuCoin pleads guilty, 27 Jan 2025. https://www.justice.gov/usao-sdny/pr/kucoin-pleads-guilty-unlicensed-money-transmission-charge-and-agrees-pay-penalties
6. OFAC, Enforcement release, Binance Holdings, 21 Nov 2023. https://ofac.treasury.gov/media/932351/download
7. OFAC, Enforcement release, Poloniex, 1 May 2023. https://ofac.treasury.gov/media/931701/download
8. OFAC, Sanctions Compliance Guidance for the Virtual Currency Industry, Oct 2021. https://ofac.treasury.gov/media/913571/download
9. FCA, Final Notice, CB Payments Ltd, 23 Jul 2024. https://fca.org.uk/publication/final-notices/cb-payments-limited-2024.pdf
10. Central Bank of Ireland, settlement notice, Coinbase Europe Limited, Nov 2025. https://www.centralbank.ie/docs/default-source/news-and-media/legal-notices/settlement-agreements/settlement-notice-coinbase-europe-limited.pdf
11. NYDFS, Coinbase consent order, 4 Jan 2023. https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202301041
12. Regulation (EU) 2023/1113 (TFR). https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1113
13. FinCEN, FIN-2024-Alert004, 13 Nov 2024. https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf
14. CoinDesk via Yahoo News, "For $200, You Can Trade Crypto With a Fake ID". https://malaysia.news.yahoo.com/200-trade-crypto-fake-id-191129249.html
15. CertiK, "Unveiling the KYC actor industry". https://www.certik.com/resources/blog/unveiling-the-kyc-actor-industry
16. MIT Technology Review, 15 Apr 2026, cyberscammers bypassing banks' security with tools sold on Telegram. https://www.technologyreview.com/2026/04/15/1135898/cyberscammers-bypassing-bank-telegram/
17. The Block, Fractal ID data breach, 17 Jul 2024. https://www.theblock.co/post/305873/gnosis-pay-and-other-crypto-projects-impacted-in-fractal-id-data-breach
18. Coinbase Form 8-K, 15 May 2025, as reported by The Register, 21 May 2025. https://www.theregister.com/2025/05/21/coinbase_confirms_insider_breach_affects/
