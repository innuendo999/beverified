# KYB scoring methodology, KYB 1.0 (draft v1, 2026-12-11)

Status: **approved by the owner on 11 Dec 2026** (weights, tracked markets, scope; section 12). Primary enforcement sources opened the same day. Nothing is published or scored yet. Same order as Crypto KYC 1.0, Age Verification 1.0 and iGaming KYC 1.0: this spec, then the methodology section with a date, then data, then scores, then the ranking switch on `/providers/kyb/`.

The owner asked for KYB 1.0 on 11 Dec 2026. KYB is the last large ranking still sorted by the shared v3.1 identity score, which is why KYCAID (4.6) can sit above Sumsub (4.8) by hand and why the order says nothing about registry or ownership work.

## 1. Why a separate rubric (Ahrefs, live SERP and AI Mode, 11 Dec 2026)

- **Demand.** Ahrefs US: know your business kyb 1,700, kyb know your business 1,500, know your business 800, kyb verification 700, kyb compliance 600, kyb process 400, kyb data 400, kyb solutions 300 (KD 8, 600 global), kyb providers 250 (KD 8, 800 global), kyb software 200 (900 global), kyb platform 100, kyb tools 100, kyb api 90 (600 global), business verification api 80, kyb companies 70, perpetual kyb 60, kyb vendors 40, best kyb providers 20. "kyb" alone is mostly KYB shock absorbers (kyb shocks 3,600).
- **Our page.** GSC 28 days to 9 Dec 2026: `/providers/kyb/` 2,794 impressions, 2 clicks, average position 19.0; "kyb providers" 24, "kyb software" 56. Google AI features showed the page 1,251 times in the 28 days to 3 Nov 2026 (third on the site). Bing AI citations for KYB fell by 2,217 in November (largest drop of any ranking).
- **Google US, "kyb providers", `pws=0`:** AI Overview names Middesk, Sumsub, Persona, Alloy; organic results are vendor lists (GBG, Baselayer, Sumsub, knowyourcustomer.com, Lendflow, Middesk, Roe AI) plus Liminal's "Business and Entity Verification in Banking 2026" index. BeVerified is not in the top 10. Ads: Taktile, Signicat.
- **AI Mode, `peek_pws=0`, "best kyb providers for a fintech onboarding business customers":** Middesk, Alloy, Trulioo, Sumsub, Strise, Persona, Kyckr, Sayari, Moody's Orbis, TransactionLink, Spektr, Fenergo. Its buyer checklist: auto-approval rate on a sample of your own customers, UBO unwrapping through holding companies, event-driven monitoring of directors, status and sanctions. Its sources are vendor pages (TransactionLink, Strise, sphinxhq.com, complead.ai).

What this means: the buyer's questions are about registry sources, ownership unwrapping and monitoring; every page that answers them is written by a vendor.

## 2. Buyer profile (ICP)

**Firm:** a regulated or bank-partnered firm that onboards business customers remotely: fintechs and e-money firms with business accounts, payment providers and acquirers onboarding merchants, SME lenders, crypto platforms with corporate accounts, B2B marketplaces paying out to sellers. **Markets we track:** United States, United Kingdom, EU member states. Other markets count through the vendor's published list (section 6.1).

**Size:** from a few hundred to tens of thousands of business applications a month. Most are small companies with one layer of ownership; the cost and the risk sit in the minority with foreign holding companies, trusts and nominee structures.

**Buying group:** MLRO and compliance (will the file satisfy the regulator?), onboarding operations (how many cases need a person?), risk and credit (lending, merchant risk), product (how many applicants finish?), engineering (one API, webhooks, a hosted form?).

Not the ICP: enterprise client lifecycle platforms for banks' institutional clients (Fenergo and others), decisioning and orchestration layers that resell other vendors' data (Alloy, Taktile and others), and pure company-data vendors sold to analysts (Moody's Orbis, Sayari). They are named on the page as other tool types, not scored.

## 3. Jobs to be done and the evidence behind them

Obligations come from law and enforcement. The fines below are against firms for their own controls; they show what the buyer must do, not which vendor is better, and do not set weights.

| # | Job | Obligation | Where vendors differ | Criterion |
|---|---|---|---|---|
| 1 | Confirm the business exists and is what it says, from an authoritative source | UK MLR 2017 reg 28(3): obtain and verify name, registration number, registered office and principal place of business; reasonable measures for the law it is subject to, its constitution and its directors. FinCEN CDD rule 31 CFR 1010.230 and the CIP rules: identify and verify legal entity customers. AMLR (EU) 2024/1624 Art 22: identification data for legal entities | Direct connections to official registries vs aggregated or cached data, which markets have a named source, US Secretary of State and IRS TIN matching, retrieval of official extracts | **Registry verification** 25% |
| 2 | Find the people who own or control it and verify them | UK reg 28(3A) and (4): understand ownership and control, identify and verify beneficial owners; reg 30A: check the PSC register before the relationship and report material discrepancies to Companies House. FinCEN CDD: verify each 25% owner and one control person at first account opening (exceptive relief order, Feb 2026). AMLR Art 22(7): the central register is consulted in addition to the firm's own verification, not instead of it; AMLA final draft CDD RTS, 1 Oct 2026, details what to collect. Enforcement: FCA, Monzo final notice, 7 Jul 2025, £21,091,300 (its business-customer procedures did not provide for verifying all beneficial owners and PSCs, ¶5.3(3), nor for reporting material discrepancies to Companies House, ¶4.38; remediation verified about 19,198 of them, ¶4.37); FCA, Nationwide final notice, 11 Dec 2025, £44,078,500 (about 16,000 personal accounts used for business activity, ¶4.58(b); CDD did not capture sufficient data on businesses, including their beneficial owners, ¶2.10(a)); FinCEN, Canaccord Genuity consent order 2026-01, 6 Mar 2026, $80M (failed to consistently verify beneficial owners of legal entity customers, and its policies did not define control persons, section II.E.5.a) | Automatic unwrapping through holding companies and across borders, control persons, lookup of BO and PSC registers, support for discrepancy reports, KYC with liveness on owners and directors in the same flow | **Ownership and people** 25% |
| 3 | Screen the company and its people | Sanctions laws (OFAC 50% rule, EU and UK ownership and control tests), PEP rules, AMLR risk factors | Screening of the entity, directors and owners in one case, ownership-based sanctions exposure, adverse media, risk scoring, industry classification and website checks for merchants | **Screening and risk** 15% |
| 4 | Keep the file current | AMLR Art 26 and UK reg 28(11): ongoing monitoring; reg 30A(2A): register checks during ongoing monitoring | Alerts on registry status, director and ownership changes, re-screening, webhooks, scheduled refresh | **Ongoing monitoring** 15% |
| 5 | Handle the cases that do not resolve automatically | none specific (operational) | Company document parsing, case management with an audit trail, hosted business onboarding form, API, SDKs and sandbox | **Integration and case handling** 10% |
| 6 | Know the price per company before signing | none (commercial) | A published price for a company check and its minimums | **Pricing transparency** 5% |
| 7 | Protect owners' ID data and company files | GDPR, UK GDPR, DORA third-party risk for EU financial entities | Confirmed ISO/IEC 27001 or SOC 2 Type 2, a security incident in the last 24 months | **Security assurance** 5% |

Kept out of the score:
- **Coverage counts** ("240+ registries", "200+ countries", "300 jurisdictions"): vendors count in different units and none of them can be checked from outside. Only named markets with a named source score (section 6.1); the count is shown as vendor-stated.
- **Auto-approval rates, speed and pass-rate claims.** The page tells buyers to measure them in a pilot.
- **Customer logos and "trusted by" numbers.**

## 4. Ranking eligibility

1. A published BeVerified review on the current scoring version.
2. Registry verification of companies (`kyb_registry` yes), generally available, own or through a partner the vendor names.
3. Beneficial owner identification (`kyb_ubo` yes or add_on), not only a form where the applicant types its owners.

A provider that fails is left out, not scored low. No "Not in this ranking" block (owner rule, 10 Dec 2026).

## 5. Rules for every criterion

- Evidence: product pages, docs and datasheets on the vendor's own site, its trust centre, registers and certificates. Pages behind a login or a contact form don't count. A feature we can't find earns no points.
- `add_on` and named-partner features count half.
- Certificates and lab letters count in full only when we opened them (`confirmed`, or `seen_under_nda`).
- Every sub-score is 1 + points, capped at 5 and never below 1 after deductions, weighted, rounded to one decimal for display; ties go to the unrounded score, then the ownership criterion, then the old order.
- The data pass records every key for every provider in the pool, with `no` or `not_disclosed` where nothing is found, before any score.
- Sponsorship and paid links play no part; a provider with a paid link (KYCAID today) is checked with the same keys and the same depth as everyone else.

## 6. Criteria and weights

| Criterion | Weight |
|---|---|
| Registry verification | 25% |
| Ownership and people | 25% |
| Screening and risk | 15% |
| Ongoing monitoring | 15% |
| Integration and case handling | 10% |
| Pricing transparency | 5% |
| Security assurance | 5% |

### 6.1 Registry verification (25%)

Tracked markets with a named source (`kyb_markets{ markets[]: { market, source, via } }`, `via` = direct | aggregator | partner): United States with all 50 states and DC +1; United Kingdom (Companies House) +1; EU: +0.5 for 10 or more member states, +1 for all 27. A partner or aggregator route counts half. US TIN match with the IRS (`kyb_tin_match`) +0.5. Official extracts or filed documents retrieved from the registry (`kyb_registry_docs`) +0.5. A published country or registry list on the vendor's site (`kyb_coverage_list`) +0.5, because a buyer can only check coverage from a list.

### 6.2 Ownership and people (25%)

Multi-layer ownership unwrapping through corporate shareholders (`kyb_ubo_layers`) +1; control persons other than owners (directors, senior managers, signatories: `kyb_control_persons`) +0.5; lookup of BO or PSC registers (`kyb_bo_register`) +0.5; support for discrepancy reports (a flag, a report or an export for Companies House or an EU register: `kyb_discrepancy`) +0.5; KYC on owners and directors inside the KYB case (`kyb_ubo_kyc`) +1, +0.5 more when that KYC has a confirmed PAD lab letter at Level 2 or higher.

### 6.3 Screening and risk (15%)

Sanctions and PEP screening of the entity and its people (`kyb_entity_screening`) +1; ownership-based sanctions exposure, such as the OFAC 50% rule (`kyb_ownership_sanctions`) +1; adverse media on the entity (`adverse_media`) +0.5; risk score or risk rules for the business (`risk_scoring`) +0.5; industry classification (`kyb_industry_class`) +0.5; website check (`kyb_website_check`) +0.5.

### 6.4 Ongoing monitoring (15%)

Alerts on registry changes (status, address, filings: `kyb_monitoring`) +1.5; alerts on director or ownership changes (`kyb_ownership_monitoring`) +1; ongoing re-screening of the entity and people (`ongoing_monitoring`) +1; webhooks for these events (`kyb_webhooks`) +0.5.

### 6.5 Integration and case handling (10%)

Company document parsing with field extraction (`kyb_documents`) +1; case management with an exportable audit trail (`audit_trail`) +1; hosted or no-code business onboarding form (`kyb_applicant_flow`) +0.5; self-serve sandbox +1; SDKs for web, iOS and Android +0.5.

### 6.6 Pricing transparency (5%)

A published price for a company check (`kyb_pricing` yes) = 4, with minimums and fees stated = 5; partial (price for one product or one market only) = 3; quote only = 2. A price the vendor itself lists on a cloud marketplace counts as published (owner rule, 11 Dec 2026).

### 6.7 Security assurance (5%)

Confirmed ISO/IEC 27001 or SOC 2 Type 2 +2; vendor-stated only +0.5; data residency choice +0.5; public subprocessor list +0.5; a counted incident in `incidents.yml` in the last 24 months costs 1.

## 7. Expected effect (no data yet, direction only)

- Moves up: vendors with direct registry routes in the US, UK and EU, multi-layer UBO unwrapping, ownership monitoring and a published coverage list.
- Moves down: identity suites whose KYB is a document upload plus a typed owner list, and vendors that publish only a coverage count.
- US-only vendors (Middesk, Enigma) can score well on the US but lose the UK and EU points; the page says which buyers they fit.

## 8. What the score cannot measure

Auto-approval and match rates on your customers, how fresh each registry feed is, how analysts rate the case tool, and how a regulator judges your file. The page carries a plain line next to the table and a "What to ask before you sign" list: match rates per country on a sample of your own applicants, which registries are direct and which come from a data vendor, how deep UBO unwrapping goes before a person steps in, which changes trigger an alert, the price per company including documents and owner KYC.

## 9. New data fields

- `capabilities.kyb_markets{ status, markets[]: { market: US | GB | EU-xx | other, source, via: direct | aggregator | partner }, source, checked }`.
- New keys, same shape as other capabilities: `kyb_tin_match`, `kyb_registry_docs`, `kyb_coverage_list`, `kyb_ubo_layers`, `kyb_control_persons`, `kyb_bo_register`, `kyb_discrepancy`, `kyb_ubo_kyc`, `kyb_ownership_sanctions`, `kyb_ownership_monitoring`, `kyb_webhooks`, `kyb_applicant_flow`.
- Reused: `kyb_registry`, `kyb_ubo`, `kyb_entity_screening`, `kyb_monitoring`, `kyb_documents`, `kyb_pricing`, `kyb_website_check`, `kyb_industry_class`, `adverse_media`, `risk_scoring`, `ongoing_monitoring`, `audit_trail`, `data_residency`, `subprocessors`, PAD and security certificates, `integration.sandbox`, `integration.sdk_*`, `incidents.yml`.
- `category_scores.kyb{ score, unrounded, breakdown[], methodology: kyb-1.0, scored }`, written by `scripts/rescore-kyb.mjs --write`.
- Category file `src/_data/categories/kyb.yml` gets `score_source: category`, `score_label: KYB score`, `rubric: rubricKyb`, `methodology_label: KYB 1.0`, `methodology_anchor: '#kyb'`.

**Data we already hold (11 Dec 2026).** `kyb_registry` in 42 records (36 yes), `kyb_ubo` 36 (32), `kyb_entity_screening` 37 (34), `kyb_monitoring` 32 (23), `kyb_documents` 32 (22), `kyb_pricing` 24 (6 yes or partial); the merchant keys from 23 Nov 2026 in 11 records. None of the new keys exist yet.

**Candidate pool.** Ranked today: Shufti Pro, Sumsub, Veriff, KYCAID, Persona, Ondato, iDenfy, Signicat, Enigma, GBG, Middesk. Reviewed with a KYB category: Didit, Trulioo, FullCircl (nCino), RelyComply, Strise, AiPrise, Complead, Quantexa, Vespia (now Veriff), Signzy, KYC Hub, Zyphe, plus LexisNexis Risk Solutions (reviewed 11 Dec 2026). Named by AI Mode or Google but not reviewed: Kyckr, Baselayer, Dotfile, Spektr, TransactionLink, The KYB, Know Your Customer. The ranking stays top 10.

**Page:** URL `/providers/kyb/` and H1 "Best KYB Solution Providers in 2026" stay (owner's). Layout v2 with `evidence: kyb` is a separate proposal with screenshots.

## 10. Self-review of this draft (11 Dec 2026)

| Risk | Answer in this draft |
|---|---|
| Fines are about the firms' own controls, not their vendors | Used as obligations only; criteria score vendor-layer features (unwrapping, register lookup, discrepancy support, KYC on owners) |
| Coverage claims cannot be checked | No points for counts; points for named markets with a named source and for publishing a list a buyer can check |
| US, UK and EU focus favours Western vendors | Matches the ICP and our traffic (85% US on identity pages); other regions get their own country rankings |
| Identity suites win on KYC points | KYC on owners is 1.5 of 4 points in one criterion; a KYB product without registry and ownership work cannot pass rules 2 and 3 |
| Orchestration layers and data vendors appear in AI answers | Out of the ICP; named as other tool types on the page |
| "Direct registry connection" is a vendor claim | Recorded as `via: direct` only when the vendor's docs name the registry; otherwise aggregator |

## 11. Rollout

1. This file. Owner approves ICP, eligibility, weights and the tracked markets.
2. Methodology page section `#kyb` with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricKyb`.
3. Data pass for the pool (`scripts/kyb-data/batch-1.json`), sources opened in the owner's Chrome where needed.
4. `scripts/rescore-kyb.mjs`, report `reports/rescore-kyb-1.0.csv`, owner review of the order.
5. Ranking switch: cards, quick answer, FAQ, awards (humanizer, invisible-characters, pre-publish check). Template changes with screenshots first.

## 12. Owner decisions

1. ~~Weights~~ Decided 11 Dec 2026: registry 25, ownership and people 25, screening 15, monitoring 15, integration and case handling 10, pricing 5, security 5. Pricing stays low because almost every vendor quotes KYB (6 of 24 records publish a price).
2. ~~Tracked markets~~ Decided 11 Dec 2026: US, UK and EU only.
3. ~~Orchestration layers and data vendors~~ Decided 11 Dec 2026: not scored (Alloy, Taktile, Kyckr, Moody's and the rest); named on the page as other tool types.
4. New reviews before the switch: none; the switch runs on reviewed providers, as with iGaming KYC.
5. Decided 13 Dec 2026, after the first dry run: Veriff and Vespia are out (Veriff KYB still in early access, rule 2); KYC Hub is out (registry verification only as an Enterprise add-on; rule 2 needs `kyb_registry` yes, an add-on does not count); Enigma is out (it returns officers from state filings, not beneficial owners, rule 3). KYCAID: owners are declared by the applicant and then verified by KYC, with no registry-based UBO identification found on kycaid.com/kyb (re-checked 14 Dec 2026); owner decided on 14 Dec 2026 that this does not meet rule 3, so KYCAID is out until it publishes how it identifies owners from registries.
6. Decided 14 Dec 2026, after a data pass on three more candidates: ComplyCube is in (Company Search is part of the Growth plan, not an add-on, so it meets rule 2; owners and directors come from official registers, rule 3). Sardine is out (UBO Screening screens owners the customer submits; registry and TIN only through Middesk, US only; rule 3, as with KYCAID). Socure is out (its KYB is RiskOS orchestration of partner data it resells from Middesk, Kyckr, Baselayer and Markaaz, which section 2 places outside the ICP, although its own KYC verifies the owners).
7. Decided 16 Dec 2026 (page only): `/providers/kyb/` lists every provider that passes section 4 and has a KYB score (`layout: full`), not only the top 10. The edited top 10 stays in `rankings.yml`; positions 11 and up come from `category_scores.kyb`.
8. Decided 16 Dec 2026 by the owner: InfobelPRO is listed at the position its KYB score gives. This narrows decision 3 for company-data vendors: one with a published review that passes section 4 (registry verification and beneficial owners through its own product) is scored and listed like everyone else. The same test applies to the next one (Topograph is in the review queue). Weights and criteria do not change.
9. Decided 16 Dec 2026 by the owner: Socure is back in the pool (reverses its part of item 6). It passes rule 2 through partners it names, which counts half (section 5), and rule 3 with its own KYC on owners. Score 2.4, #16 of 25. An orchestration layer that leaves the owners to other vendors (Alloy, Taktile) stays out of scope.
10. 16 Dec 2026, data pass 4 (`scripts/kyb-data/batch-4.json`): after the AiPrise re-check showed gaps in the 11 to 14 Dec passes, the KYB pages of all 25 providers were searched for the same keys in Chrome. Reading rules: a module sold separately counts half (`add_on`); beta counts zero; an audit trail counts only when the page says the case can be exported, otherwise `partial`; a risk score counts only when it covers the business; industry codes passed through from the registry are `partial`, as already read for Shufti Pro and AiPrise (iDenfy moved from yes to partial, Didit recorded the same way); `kyb_ownership_sanctions` counts only when sanctioned stakes are added up (Complead is the first with a point). Report `reports/verification/kyb-data-pass-4-2026-12.md`.

## Sources

1. UK Money Laundering Regulations 2017, reg 28 (customer due diligence). https://www.legislation.gov.uk/uksi/2017/692/regulation/28
2. UK Money Laundering Regulations 2017, reg 30A (register checks and discrepancy reporting). https://www.legislation.gov.uk/uksi/2017/692/regulation/30A
3. Regulation (EU) 2024/1624 (AMLR). https://eur-lex.europa.eu/eli/reg/2024/1624/oj
4. AMLA, final report on draft RTS on customer due diligence (Art 28(1) AMLR), 1 Oct 2026, as summarised by Forvis Mazars (Art 22(7): register is a cross-check). https://www.forvismazars.com/lu/en/insights/our-publications2/articles/amla-s-final-draft-rts-implications-for-luxembourg (the AMLA final report itself was not opened; the methodology section cites only the AMLR article)
5. FinCEN, exceptive relief from CDD rule requirements (Feb 2026). https://fincen.gov/news/news-releases/fincen-issues-exceptive-relief-streamline-customer-due-diligence-requirements
6. FCA, Final Notice to Monzo Bank Limited, 7 Jul 2025 (¶2.5, 4.37, 4.38, 5.3). https://www.fca.org.uk/publication/final-notices/monzo-bank-limited.pdf
7. FCA, Final Notice to Nationwide Building Society, 11 Dec 2025 (¶2.10, 4.50, 4.58). https://www.fca.org.uk/publication/final-notices/nationwide-building-society-2025.pdf
8. FinCEN, Consent Order No. 2026-01, Canaccord Genuity LLC, 6 Mar 2026 (section II.E.5.a). https://www.fincen.gov/system/files/2026-03/Canaccord-Consent-Order-No-2026-01.pdf

Ahrefs, GSC, live SERP and AI Mode: owner's Chrome and Ahrefs MCP, 11 Dec 2026; log to `claude/beverified-semantics.md`.
