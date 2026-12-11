# iGaming KYC scoring methodology, iGaming KYC 1.0 (draft v1, 2026-12-10)

Status: **approved by the owner on 10 Dec 2026** (weights, markets, URL and H1; section 12). Fact-checked and reviewed by independent agents the same day. Nothing is published or scored. Same order as Crypto KYC 1.0 and Age Verification 1.0: this spec, then the methodology section with a date, then data, then scores, then the new ranking page.

The owner approved a separate iGaming KYC ranking on 10 Dec 2026, after the Age Verification review showed that gambling buyers need checks that neither the Identity Verification nor the Age rubric scores. The draft was reviewed against its own weak spots before it was sent (section 10); the answers are already in the criteria.

## 1. Why a separate ranking (live SERP, AI Mode and Ahrefs, 10 Dec 2026)

Owner's Chrome, Google US `pws=0`, AI Mode `peek_pws=0`; full log in `claude/beverified-semantics.md`.
- **Demand is small but commercial.** Ahrefs US, matching terms for "kyc gambling": 64 keywords, 1.1K US and 1.9K global a month, about a third of it players looking for "no KYC" casinos. Operator terms: online gambling kyc 200 (KD 27), kyc gambling 200 (KD 25), gambling kyc 150 (KD 31), igaming kyc 90, gambling aml kyc software 60, kyc for igaming 20, igaming kyc providers 10.
- **Google "kyc gambling"**: no AI Overview; operator guides from vendors (Sumsub, IDnow, Persona, Smile ID, Alessa), GLI's glossary, player pages. No independent ranking.
- **AI Mode, "best kyc provider for an online casino or sportsbook"**: Sumsub, Veriff, Jumio, Socure, Plaid, IDnow. Its buyer checklist: database (2+2) matching before a document upload; bonus abuse and multi-accounting defence; licence-market coverage including US self-exclusion lists; source of funds and step-up at deposit or withdrawal thresholds; PAM integrations (SOFTSWISS, EveryMatrix, Delasport). Its sources are vendor lists (Workanova, Track360, KYCAID).

What this means: a buyer checklist exists, AI answers take it from vendor listicles, and no independent page scores it.

## 2. Buyer profile (ICP)

**Firm:** a licensed online casino, sportsbook or poker operator (B2C) that onboards players remotely. **Markets we track:** Great Britain (UKGC), Germany (GGL), Netherlands (KSA), Ontario (AGCO), US states (New Jersey as the reference), Brazil (SPA/MF). Other markets have the same jobs; the score does not change by market except where a criterion names one.

**Size:** from a new licensee with a few thousand registrations a month to a multi-brand group with hundreds of thousands; registrations spike on big sporting events, so price at volume and review capacity matter.

**Buying group:** MLRO and compliance (will the regulator accept our checks, and our source of funds controls?), fraud and risk (bonus abuse, multi-accounting), product and CRM (how many depositing players finish registration?), safer gambling team (self-exclusion, financial risk), engineering and the PAM provider (one connector or a custom build?).

Not the ICP: B2B game suppliers and platform providers (they do not onboard players); land-based casinos; sweepstakes and social casinos in the US (different rules); geolocation (a separate vendor category: GeoComply and others; named on the page, not scored).

## 3. Jobs to be done and the evidence behind them

Obligations come from licence conditions, law and enforcement. A vendor difference needs evidence that the failure or the threat sits at the vendor's layer. The UKGC fines below are against operators for their own controls (source of funds, customer interaction); they show what the buyer must do, not which vendor is better, and do not set weights.

| # | Job | Obligation | Where vendors differ | Criterion |
|---|---|---|---|---|
| 1 | Verify identity and age before the first deposit or bet, without losing good players | UKGC Licence Condition 17: name, address and date of birth verified before the customer gambles; SR code 3.2.11: age verified before the customer can deposit, play free-to-play games or gamble; both since 7 May 2019. New Jersey N.J.A.C. 13:69O-1.3: verified date of birth, the full or last four digits of the SSN if voluntarily provided, and the verification method and date recorded. Brazil, Portaria SPA/MF 1.231/2024: CPF and facial recognition with liveness at registration (Art. 31); facial recognition again for data changes, withdrawals, periodic re-confirmation and account closure (Art. 36 §2). Ontario AGCO standards 7.1, 7.9, 7.12: identity validated before account creation, re-checked when prohibited or excluded lists change, authentication at every login. Germany GlüStV 2021: identification of every player | Database (eIDV) routes per market, document and liveness as fallback, NFC and eID in Germany, a confirmed PAD lab letter for the face step | **Player verification routes** 25% |
| 2 | Stop bonus abuse, multi-accounting and account farms | Licensing terms on one account per person; AML duty to know the real player. UKGC, Platinum Gaming, 22 Oct 2025, £10M: its risk assessment ignored accounts already closed for money laundering, so blocked customers opened new accounts | LexisNexis Risk Solutions survey of 993 North American gaming decision makers (5 Mar 2026; vendor research, LexisNexis sells this tooling): 78% of respondents name bonus abuse among their top threats, account creation and withdrawal hold about 60% of fraud exposure. Sumsub (vendor, 2026, no dataset given): bonus abuse 63.8% of iGaming fraud. Shufti (vendor, H1 2026): shared devices in 38.07% of the fraud cases eligible for device fingerprinting; 22.73% of its VPN and proxy cases aimed at restricted markets. Vendors differ in 1:N face search, device linking, document reuse checks and VPN detection | **Bonus abuse and multi-accounting** 20% |
| 3 | Screen players and get source of funds evidence when spend rises | UKGC LC 12.1.1 and SRCP 3.4.3; MLR 2017; EU AMLD; FinCEN rules for casinos. UKGC actions: Entain, 17 Aug 2022, £17M (a customer deposited £742,000 in 14 months without appropriate source of funds checks); QuinnBet, 20 Aug 2026, £609,104 payment in lieu of a penalty including £193,118 disgorgement (over-reliant on source of wealth in some circumstances, customers depositing without source of funds established); Casumo, 25 Mar 2021, £6M (payslips and invoices not corroborated with bank statements) | Sanctions and PEP screening with ongoing monitoring, SoF document collection and parsing, open banking statements, risk rules that trigger step-up at thresholds | **AML, source of funds and step-up** 20% |
| 4 | Check self-exclusion registers | GAMSTOP (GB, mandatory since 31 Mar 2020), OASIS (Germany: GlüStV 2021 § 8(3) with § 6h, checked before play starts and at each re-activation, in practice each session), CRUKS (NL), BetGuard (Ontario, run by iGaming Ontario since 14 May 2026), SPA's Autoexclusão Centralizada (Brazil, Portaria 2.579/2025, integrated with SIGAP), New Jersey's internet self-exclusion list (N.J.A.C. 13:69G-2.3; 13:69O-1.11 separately matches the Division's prohibited-persons list by full SSN, then last four and date of birth, then last name and date of birth) | Documented connectors to national registers. The check is the operator's duty and often runs in the PAM, so this weighs little; financial risk data is scored under criterion 3 | **Self-exclusion connectors** 5% |
| 5 | Integrate with the PAM, handle event-day spikes and re-checks | none specific (operational) | Published PAM connectors, SDKs, sandbox, manual review with stated hours, re-verification at login or withdrawal | **Integration and operations** 10% |
| 6 | Keep cost per depositing player low | none (commercial) | Published per-check prices and minimums; AI Mode asks buyers to compare cost per approved user | **Pricing at volume** 10% |
| 7 | Protect players' ID documents | GDPR, UK GDPR; Brazil requires ISO 27001 for the data centre that hosts the betting system (Portaria SPA/MF 722/2024 Art. 4 §2) | Confirmed ISO/IEC 27001 or SOC 2 Type 2, retention controls, data residency, a security incident in the last 24 months | **Data protection** 10% |

Kept out of the score:
- **iGaming customer logos and "trusted by" counts.** Marketing; may appear as a vendor-stated fact on the card.
- **Pass rates, approval uplift, fraud-stopped figures** (including the vendor figures in job 2, which explain the job but never score a vendor).
- **"Licensed in 30 jurisdictions" claims.** Licences belong to operators; a KYC vendor is at most a registered supplier.
- **Geolocation.** Required by US states and others, sold by other vendors; the page names it in the buyer checklist.

## 4. Ranking eligibility

1. A published BeVerified review on the current scoring version.
2. The vendor offers its product for gambling on its own site (an iGaming or gambling page, docs or case study), not only a generic KYC page.
3. Document verification with liveness, plus at least one database verification route in a tracked market, both generally available.

A provider that fails is left out, not scored low. No "Not in this ranking" block (owner rule, 10 Dec 2026).

## 5. Rules for every criterion

- Evidence: product pages, docs and datasheets on the vendor's own site, its trust centre, PAM marketplaces, registers and lab letters. Pages behind a login or a contact form don't count. A feature we can't find earns no points.
- `add_on` and partner features count half, a partner by name only when the vendor names it.
- Certificates and lab letters count in full only when we opened them (`confirmed`, or `seen_under_nda`).
- Every sub-score is 1 + points, capped at 5 and never below 1 after deductions, weighted, rounded to one decimal for display; ties go to the unrounded score, then the bonus abuse criterion, then the old order.
- A feature we can't find earns no points. The data pass records every key for every provider in the pool, with `no` or `not_disclosed` where nothing is found, before any score: today the abuse keys exist only for the providers in the Crypto KYC pass, and scoring on that would rank our research coverage, not the products.
- Rule 2 is recorded as `capabilities.gambling_offer{ status, url, checked }`.
- Sponsorship and paid links play no part; a provider with a paid link (KYCAID today) is checked with the same keys and the same depth as everyone else.

## 6. Criteria and weights

| Criterion | Weight |
|---|---|
| Player verification routes | 25% |
| Bonus abuse and multi-accounting | 20% |
| AML, source of funds and step-up | 20% |
| Self-exclusion connectors | 5% |
| Integration and operations | 10% |
| Pricing at volume | 10% |
| Data protection | 10% |

### 6.1 Player verification routes (25%)

Database verification in each tracked market (`db_verification{ markets[]: { market, data_source } }`: GB, US, DE, NL, CA, BR) +0.5 each, cap 2.5; a market counts only with the data source named (credit bureau, electoral roll, Receita Federal CPF, bank or telco) and only when that source holds data about the person: a name with a date of birth or an ID number. Address or property registers without those fields (a land registry, for example) do not count (owner, 11 Dec 2026). Document and liveness with a confirmed PAD lab letter at Level 2 or higher +1 (no letter: +0.5). NFC chip reading or a German eID route (`nfc`, `eid`) +0.5. Database first, document only on a miss, in one configured flow (`db_first_fallback`) +0.5, only for markets whose rules allow database-only onboarding (Pennsylvania, for example, requires an ID upload and liveness).

### 6.2 Bonus abuse and multi-accounting (20%)

1:N face search across the operator's players (`face_search`) +1.5; device fingerprinting or linking (`device_intelligence`) +1; document reuse across accounts (`doc_reuse`) +0.5; VPN and proxy detection (`vpn_detection`) +0.5; email and phone risk signals (`digital_footprint`) +0.5. No credit for a vendor's abuse statistics.

### 6.3 AML, source of funds and step-up (20%)

Sanctions and PEP screening (`sanctions_pep`) +1, ongoing monitoring of the player base (`ongoing_monitoring`) +0.5; source of funds collection (`source_of_funds`) +1, with document parsing or open banking statements +0.5 more; risk rules or scores that trigger step-up at deposit or withdrawal thresholds (`risk_scoring`, `reverification`) +1; an exportable audit trail of checks and decisions (`audit_trail`, which New Jersey's record of method and date needs) +0.5; financial risk or affordability data from a credit reference agency or open banking (`financial_risk`) +1.

### 6.4 Self-exclusion connectors (5%)

Each national self-exclusion register for which the vendor offers a documented connector to the operator (`self_exclusion{ registers[] }`, tracked markets only: GAMSTOP, OASIS, CRUKS, BetGuard, Brazil's Autoexclusão Centralizada, the New Jersey list) +0.75, cap 3. The check itself stays the operator's legal duty, often run in the PAM, and the page says so.

### 6.5 Integration and operations (10%)

Each published PAM connector (`pam_connectors[]`, on the vendor's page or the PAM's marketplace) +0.5, cap 1.5; self-serve sandbox +1; SDKs for web, iOS and Android +0.5; manual review with published hours or turnaround (`manual_review`) +1.

### 6.6 Pricing at volume (10%)

Budget KYC bands on the cheapest `budget{}` option at 1,000 and 10,000 checks a month, the volumes our records hold (most vendors quote above that). A price the vendor itself lists on a cloud marketplace counts as its public price, as in Budget KYC (owner, 11 Dec 2026). Without `budget{}` the v3.1 pricing score, capped at 2. The dry run reports this criterion's spread before the owner confirms its weight.

### 6.7 Data protection (10%)

Confirmed ISO/IEC 27001 or SOC 2 Type 2 +1.5; retention controls +1; data residency choice +0.5; public subprocessor list +0.5; a counted incident in `incidents.yml` in the last 24 months costs 1.

## 7. Expected effect (no data yet, direction only)

- Moves up: vendors with database routes in several tracked markets, face search and device linking, and published PAM connectors.
- Moves down: document-only vendors and vendors without gambling-specific evidence (they fail rule 2 or 3).
- The ranking will share names with Identity Verification; the difference comes from database routes, abuse controls, self-exclusion and PAM fit.

## 8. What the score cannot measure

Approval rates in your markets, how many abusers get through, how a regulator judges your source of funds process, and event-day latency. The page carries a plain line next to the table and a "What to ask before you sign" list: database hit rates per market on your own traffic, whether face search runs across all your brands, which registers the vendor checks and how often, how the vendor plugs into your PAM, cost per depositing player in a pilot.

## 9. New data fields

- `capabilities.db_verification{ status, markets[]: { market: GB | US | DE | NL | CA | BR | other, data_source }, source, checked }`.
- `capabilities.gambling_offer{ status, url, checked }` (rule 2).
- `capabilities.self_exclusion{ status, registers[]: gamstop | oasis | cruks | betguard | br_central | nj_list, source, checked }`.
- `capabilities.financial_risk`, `capabilities.db_first_fallback`, `capabilities.digital_footprint`: same shape as other capabilities.
- `integration.pam_connectors[]`: names of PAM platforms with a published connector, each with a source.
- Reused: `face_search`, `device_intelligence`, `doc_reuse`, `vpn_detection`, `sanctions_pep`, `ongoing_monitoring`, `source_of_funds`, `risk_scoring`, `reverification`, `manual_review`, `nfc`, `eid`, `retention_controls`, `data_residency`, `subprocessors`, PAD certificates, `budget{}`, `integration.sandbox`, `integration.sdk_*`.
- `category_scores.igaming-kyc{ score, unrounded, breakdown[], methodology: igaming-kyc-1.0, scored }`, written by `scripts/rescore-igaming.mjs --write`.
- New category file `src/_data/categories/igaming-kyc.yml` with `score_source: category`, `score_label: iGaming KYC score`, `rubric: rubricIGaming`, `methodology_label: iGaming KYC 1.0`, `methodology_anchor: '#igaming-kyc'`, layout v2.

**Candidate pool (rules 2 and 3 first).** First check, 10 Dec 2026, vendor sites through search results: likely fails are Ondato (no gambling page, no database route) and AU10TIX (no database route); Persona and ComplyCube have database routes but no gambling page found yet; Yoti's database route returns only over or under 18, which may not meet rule 3. Seventeen show both. Re-open all in the data pass. Pool: reviewed vendors named by AI Mode or with a gambling page: Sumsub, Veriff, Jumio, Socure, IDnow, Persona, Shufti Pro, iDenfy, Ondato, Incode, Onfido (Entrust), GBG, Trulioo, KYCAID, Signicat, ComplyCube, Didit, Veridas, AU10TIX, Prove, SEON (fraud; KYC route to check), Yoti. Not reviewed: Plaid, LexisNexis Risk Solutions, Experian, TransUnion, Smile ID, Xpoint. Launch at 8 scored providers or more, like Payment Fraud.

**Page (owner approved, 10 Dec 2026):** URL `/providers/igaming-kyc/`, H1 "Best KYC Providers for Online Gambling in 2026".

## 10. Self-review of this draft (10 Dec 2026)

| Risk | Answer in this draft |
|---|---|
| UKGC fines are about operators' own source of funds checks, not vendors | Used as obligations only; AML 20%, scored on vendor-layer features (collection, parsing, open banking, step-up rules) |
| Bonus abuse figures come from vendors who sell the fix, LexisNexis included | All of them are labelled vendor research; they explain the job and never score a vendor. No non-vendor source sizes bonus abuse, which is one reason the weight is open (section 12) |
| Market-by-market database routes favour large suites | Capped at five markets (2.5 points); document and liveness still earn points everywhere |
| Self-exclusion checks often sit in the PAM, not the KYC vendor | 5% only, scored on documented connectors; the page says so |
| PAM connector lists are marketing | Count only a connector shown on the vendor's own page or the PAM's marketplace |
| Geolocation is a must in the US but not a KYC feature | Out of scope, named in the buyer checklist |
| Overlap with Identity Verification and Crypto KYC | Shared parts (liveness, PAD, face search) reuse the same fields; weights differ by job |

## 11. Rollout

1. This file. Owner approves ICP, eligibility, weights, URL and H1.
2. Methodology page section with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricIGaming`.
3. Data pass for the pool: rules 2 and 3, then the new fields (`scripts/igaming-data/batch-1.json`), sources opened in the owner's Chrome where needed.
4. `scripts/rescore-igaming.mjs`, report `reports/rescore-igaming-1.0.csv`, owner review.
5. New ranking page on layout v2, quick answer, FAQ, link from Identity Verification and Age Verification (humanizer, invisible-characters, pre-publish check). Template changes with screenshots first.

## 12. Open questions for the owner

1. ~~Weights~~ Decided 10 Dec 2026: routes 25, bonus abuse 20, AML, source of funds and step-up 20 (financial risk and audit trail moved here), self-exclusion connectors 5, integration 10, pricing 10, data protection 10. Why: abuse figures are vendor research; self-exclusion checks are the operator's duty; AML and data protection carry the regulator and breach risk.
2. ~~Tracked markets~~ Decided 10 Dec 2026: GB, DE, NL, Ontario, US (NJ as reference), BR stay. Spain, Italy and US states get their own country iGaming rankings later (content plan); the fact-check notes for them (Spain DGOJ, Pennsylvania PGCB, Italy SPID/CIE) are kept for those specs.
3. ~~URL and H1~~ Decided 10 Dec 2026: `/providers/igaming-kyc/`, H1 "Best KYC Providers for Online Gambling in 2026".
4. ~~Reviews before launch~~ Decided 10 Dec 2026: launch first on reviewed providers; Plaid and LexisNexis Risk Solutions are reviewed after the launch and added if they pass.

## Sources

Checked against the primary texts by an independent agent on 10 Dec 2026 (full log in the session's verification report); the GGL brochure and Italy's ADM page could not be opened:
1. UKGC, Licence Condition 17.1.1 Customer identity verification. https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/17-1-1-customer-identity-verification
2. UKGC, new age and identity verification rules from 7 May 2019 (3 May 2019). https://gamblingcommission.gov.uk/news/article/new-age-and-identity-verification-rules-changes-to-the-lccp-from-tuesday-7 ; SR code 3.2.11 https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-2-11-remote-sr-code
3. UKGC, QuinnBet (Gibraltar) Limited public statement, 20 Aug 2026. https://www.gamblingcommission.gov.uk/public-register/public-statement/detail/quinnbet-gibraltar-limited-public-statement
4. UKGC, £10m fine for Platinum Gaming Limited, 22 Oct 2025. https://www.gamblingcommission.gov.uk/news/article/gbp10m-fine-for-online-operator-platinum-gaming-limited
5. UKGC, Entain to pay £17 million, 17 Aug 2022. https://www.gamblingcommission.gov.uk/news/article/entain-to-pay-gbp17-million-for-regulatory-failures
6. UKGC, regulatory action against Casumo, 25 Mar 2021. https://www.gamblingcommission.gov.uk/news/article/regulatory-action-against-casumo
7. N.J.A.C. 13:69O-1.3 (Justia). https://regulations.justia.com/states/new-jersey/title-13/chapter-69o/subchapter-1/section-13-69o-1-3 ; 13:69O-1.11 prohibited persons https://regulations.justia.com/states/new-jersey/title-13/chapter-69o/subchapter-1/section-13-69o-1-11
8. Brazil, Portaria SPA/MF 1.231/2024 (Arts. 31, 36) https://www.normasbrasil.com.br/norma/portaria-1231-2024_462714.html ; Portaria SPA/MF 722/2024 (Art. 4 §2) https://www.normasbrasil.com.br/norma/portaria-722-2024_458565.html ; Portaria 2.579/2025 (centralised self-exclusion); SPA webinar on centralised self-exclusion (Portaria 1.231). https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/apresentacoes/apresentacao-webnar_autoexclusao-centralizada-19-11-2.pdf
9. GlüStV 2021 §§ 6c (limit file, €1,000 a month), 6h (activity file), 8 (OASIS); GGL brochure (blocked to automated reading, to open in the owner's browser). https://gluecksspiel-behoerde.de/images/pdf/231101_Broschuere_Gluecksspielregulierung%20in%20Deutschland.pdf
10. LexisNexis Risk Solutions, Online Gaming Fraud Pulse North America, press release 5 Mar 2026. https://lexisnexisrisk.com/en-us/business-services/press-room/2026/online-gaming-report
11. Sumsub, iGaming bonus abuse prevention guide 2026 (vendor). https://sumsub.com/guides-reports/igaming-bonus-abuse-prevention_guide_2026/ ; Shufti, iGaming fraud report H1 2026 (vendor). https://shuftipro.com/resources/whitepapers-reports/igaming-fraud-report/

Live SERP, AI Mode and Ahrefs, owner's Chrome, 10 Dec 2026: see `claude/beverified-semantics.md`.
