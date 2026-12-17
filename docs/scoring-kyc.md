# KYC scoring methodology, KYC 1.0 (2026-12-17)

Status: **released by the owner, 17 Dec 2026** ("давай виллємо KYC 1.0"). The buyer profile (section 2) was approved by the owner on 17 Dec 2026. The owner accepted the three v4 changes on 17 Dec 2026. v2 applied three reviews of v1; v3 applies what practitioners and supervisors say in public; v4 applies the first data pass (section 14). Same order as KYB 1.0: this spec, then the methodology section with a date, then data, then scores, then the switch on `/providers/kyc/`.

Applies to `/providers/kyc/` (rankings.yml key `kyc`, also the top 3 on the homepage hero card). URL, title and H1 stay the owner's.

## 1. Why a separate rubric

- It is the only product ranking still on the shared v3.1 score (17 Dec 2026, `main` 0d57374).
- Its scores come from two rubrics. KYCAID's 4.4 is an AML-family score (no liveness, no coverage); the other ten are identity-family scores. They cannot be compared in one list.
- The page says it includes providers with identity checks plus sanctions and PEP screening. 51 records pass that test, 11 are listed.
- v3.1 scores nothing about what happens to a good customer after a failed check, how screening lists are kept current, or how a high-risk customer is routed.

Live SERP and AI Mode, 17 Dec 2026 (owner's Chrome, US, personalization off; log in the project doc `claude/beverified-kyc.md`): "best kyc providers" returns mostly vendors writing about themselves; BeVerified is not in the organic results on page one or in the AI Overview. AI Mode asks the buyer three things before recommending: region, individuals or businesses, volume.

## 2. Buyer profile (ICP), approved 17 Dec 2026

**Firm:** a regulated fintech (e-money or payment firm, neobank, lender, broker) in the UK, EU or US that onboards **individuals** remotely with a small compliance team and wants **the identity check, the screening and the customer file from one vendor**.

**When the search starts:** launch (a licence or a sponsor bank asks for a KYC process); the current vendor does not cope (rejections, manual queue, bill); a regulator, auditor or bank partner finding; a new country.

**Buying group:** MLRO or head of risk (can stop the deal), product and operations (completion, manual work), engineering (launch), finance (the whole bill).

**Not the ICP, and where they go:** identity check only (Identity Verification); a supervisor-accepted EU or UK route first (eKYC); already has identity checks and needs screening or monitoring (AML); price first (Budget KYC); crypto (Crypto KYC); gambling (iGaming KYC); companies first (KYB); large banks buying client lifecycle platforms (not ranked).

Not verified with buyers: no interviews were held (owner, 17 Dec 2026); public posts and articles by practitioners were read instead. A questionnaire follows later (section 11); the weights are reviewed when it has answers.

## 3. Jobs, evidence, criteria

Obligations come from law and enforcement. They show what the buyer must do, not which vendor is better. Where vendors differ is a separate column.

Two supervisor reviews back the order. EBA/REP/2023/18 (16 Jun 2023, payment institutions, the closest population to this buyer): the most common breaches are ongoing monitoring, internal controls, customer identification and verification, and risk assessment; remote onboarding without safeguards and poor sanctions controls are named as weaknesses. FCA review of six challenger banks (22 Apr 2022, e-money and payment firms excluded): identity technology was a strength; customer risk assessment, due diligence data and EDD were the weaknesses.

| Job | Evidence | Where vendors differ | Criterion |
|---|---|---|---|
| Decide the risk of each customer, on complete lists | FCA, Starling, 27 Sep 2024, £28,959,426: screening ran against 39 of 3,088 listed persons from 20 Jul 2017 to 30 Jan 2023 (¶4.43); only after onboarding and every 14 days (¶4.46); no record of testing (¶4.46). FCA sanctions findings, 28 May 2026: alerts named the right party in 90% of exact-name tests and 75% with small name changes; errors in vendor-supplied lists; some firms relied too much on vendor assurances. FCA, Monzo, 7 Jul 2025, £21,091,300: purpose of the account not collected (¶2.5, 4.36), "No Identified Risk" as the default (¶4.67), no EDD trigger for non-PEP customers (¶4.95), address check withdrawn in early 2019, reinstated around July 2020 (¶4.48, 4.51) | Named lists and stated update times, PEP data, match controls, risk rules that route, questionnaires, proof of address | **Risk decision** |
| Let good customers through without a manual queue | Liminal survey, March 2026 (N=100, 84 bank decision-makers): 47% of banks review over a quarter of KYC checks by hand, 62% spend 30 minutes or more on each; triggers are data mismatches (60%) and failed biometric checks (48%) | Retry in the same session, human review, a second route | **Good customers get through** |
| Stop fakes and the same person coming back | Monzo: 4,213 active customers onboarded more than once (¶4.61). Starling: 294 customers it had exited for financial crime opened new accounts (¶4.21 to 4.22). FinCEN FIN-2024-Alert004: deepfake documents used against identity checks | Lab-tested liveness, injection defence, duplicate face, device and document checks | **Fraud and repeat accounts** |
| Keep the file current and show it | Monzo: no review of existing records (¶4.39). AMLR Art 26(2): updates at least yearly for higher risk, every five years for the rest | Scheduled refresh, case management, audit trail, export | **File and audit** |
| Serve the markets we are licensed in | Liminal: capability gaps and geography are the main reasons firms add vendors; 87% of banks prefer one broad platform | Named data sources by market; country counts do not separate vendors (section 6.5) | **Market coverage** |
| Know the whole bill | Own records: minimums, screening sold as an extra, different rules for failed checks | Published price of check plus screening, billing of failed checks | **Cost of a full KYC** |
| Launch and test | EBA/GL/2022/15 ¶13 to 17: test before go-live | Sandbox, open docs, hosted flow, SDKs | **Launch and pilot** |
| Defend the choice of vendor, and survive its failure | HM Treasury approved guidance, 26 Feb 2026: digital identity services not on the DVS register "cannot reliably be deemed suitable" for identity checks under UK MLR reg 28. UK MLR reg 39(7) and AMLR Art 18: the firm stays liable. AMLA draft guidelines, 26 Nov 2026 (not final, consultation to 26 Feb 2027): remote CDD critical in principle; audit, subcontractor and exit terms. FXCM told clients that ID documents were exposed at an unnamed onboarding vendor, 19 Oct to 25 Nov 2026 (Finance Magnates) | Public identity scheme entry, confirmed security certificate, subprocessors, retention, exit terms, incidents | **Vendor assurance** |

Monzo's missing PEP definition (¶4.99) is **not** used as a failing: the Skilled Person did not call it a regulatory breach.

Kept out of the score: pass rates, accuracy and "conversion uplift" (different samples); country and document counts; customer logos; analyst badges and awards; KYB (a fit question, shown in the table); document forensics (30 of 34 candidates have it); user ratings; payment, affiliate or sponsor status.

## 4. Ranking eligibility

1. Published BeVerified review on v3.1.
2. Sells a remote identity check for individuals: ID document, liveness and selfie match. It may be core, a paid module or licensed technology, if the vendor sells it under its own contract and the result lands in the same customer record as the screening. Does not qualify: a check that needs a separate contract, a marketplace connector, a phone-only or data-only check, a check of business owners only.
3. Sanctions and PEP screening and ongoing re-screening of names, under the same contract and record test. Transaction monitoring does not count as re-screening.
4. Dropped, owner, 17 Dec 2026: the list includes every reviewed provider that sells KYC. `kyc_offer` stays as a recorded fact.
5. Generally available.

The test for rules 2 and 3 is stored as a new key `kyc_delivery`: `one_contract`, `separate_contract` or `not_disclosed`, for every provider in the pool, with its source. `not_disclosed` means re-check, not a silent exclusion. The `add_on` status is not used for eligibility: in our schema it means a separate module, a plan tier or a partner, which are different things.

A provider that fails is left out, not scored low, with no "Not in this ranking" block. Every provider that passes is listed (full-list layout).

**State on 17 Dec 2026 (provisional until `kyc_delivery` and `kyc_offer` are collected).** All 11 providers listed today have the needed capabilities on record.
- Likely to join from the AML and fraud side: SEON (own engine, iBeta letter in its name). Record liveness and the contract test first: MemberCheck, SmartSearch, RelyComply, KYC Hub, Strise, Sardine, KYC360, Experian CrossCore.
- Out on record: NameScan (no ongoing monitoring), Prove (no liveness), Middesk (business owners only). NICE Actimize and Feedzai: monitoring `partial`. Blockpass, WIDTH and Block Infrastructure: no v3.1 review.
- Pass on record but need a check: LexisNexis (its `ongoing_monitoring` cites transaction monitoring), IDfy, HyperVerge, Signzy, ADVANCE.AI, Yoti and HorusCheck (rule 4).
- Ondato (FaceTec liveness) and KYCAID (liveness letter held by an unnamed SDK supplier) pass under the same test as everyone else.

## 5. Rules for every criterion

- A feature we cannot find on public pages earns no points and its weight is not shared out. Before scoring, every key is recorded for every provider in the pool (`yes`, `add_on`, `partial`, `no`, `not_disclosed`), so a gap in our research never reads as a gap in the product.
- `partial`, `beta` and announced features earn nothing.
- `add_on` earns **full** points, unlike KYB and iGaming: the buyer gets the feature under the same contract. Only screening is in the cost criterion; adverse media, monitoring and proof of address are sold on different bases, so their prices are shown on the card, not scored.
- Certificates and lab letters count in full only when we opened them (`confirmed` or `seen_under_nda`).
- Sub-score = 1 + points, between 1 and 5. Score = weighted average, one decimal. Ties: unrounded score, then Risk decision, then the old order.
- Any evidence comes from the vendor's own public pages, registers and lab letters. A login or a contact form means not public.

## 6. Criteria and weights

| Criterion | Weight | Buyer question |
|---|---|---|
| Risk decision | 25% | Will we catch the customer we must not take, and can we show why? |
| Good customers get through | 10% (15% before the weight rule) | What happens to a real customer the machine rejects? |
| Fraud and repeat accounts | 20% | Will it stop fakes and the same person returning? |
| File and audit | 15% (10% before the weight rule) | Is the file current, and can we hand it to a regulator? |
| Market coverage | 10% | Does it have data in our markets? |
| Cost of a full KYC | 5% | What do we pay for check and screening together? |
| Launch and pilot | 5% | Can we test it on our own cases before signing? |
| Vendor assurance | 10% | Can we defend this vendor to our bank or auditor? |

### 6.1 Risk decision (25%)
+0.5 each: sanctions lists named (`list_coverage`); update time stated (`list_updates`); PEP levels or relatives and close associates (`pep_tiers`); adverse media; match controls the customer can set (`fuzzy_matching`); source of funds collection (`source_of_funds`); configurable questions such as purpose of the account (new `cdd_questionnaire`); proof of address. Risk score or rules that route or block at onboarding (`risk_scoring`): +1. Cap 5. Testing name matching is a question for the pilot (section 9), not a score: only 2 of the 19 vendors we could settle document a full test on the customer's own names.

### 6.2 Good customers get through (15%)
- Retry of a failed check in the same session, or a repeat of only the failed steps (new `retry_flow`): +1.5. A client setting counts. (Wording made exact 17 Dec 2026: KYCAID was `partial` for the same evidence that gave Didit `yes`; it is now `yes`, #24 to #22.) Retaking a photo before it is sent is only `partial`.
- Human review of undecided cases (`manual_review`): +0.5; with published hours or turnaround: +0.5 more.
- A second route in the same flow when the document or selfie fails, for example eID, bank, database or video (new `fallback_route`): +1.5. Any documented second route counts, in either direction.

We score the levers, never the vendor's pass rate. `decline_reasons` is recorded and can be shown, but earns nothing: 81% of the vendors we could settle pass a reason, so it does not separate them. Its point went to retry and the second route (+0.5 each), so 5 can still be reached.

**Weight rule:** if `retry_flow` is `yes` or `add_on` for fewer than half of the eligible providers once every open cell is closed, this criterion drops to 10% and File and audit rises to 15%. `partial` does not count as documented, because it earns nothing. v3 fixed this rule before the data for `retry_flow` and `decline_reasons` together; v4 reworded it when 16 of 43 were full, 12 partial and 12 still open, so the result was not known. **Applied 17 Dec 2026:** 18 of 46 document it; 10 are still open, so the count could still pass half. Decided on what is documented: the weights are 10 and 15. With 15 and 10 the first six places are the same.

### 6.3 Fraud and repeat accounts (20%)
0.7 x IDV 1.0 Fraud defense + 0.3 x repeat-account controls (1:N face search +2, device or IP linking +1, document reuse +1; 1 + points, cap 5), rounded to 0.5, as in Crypto KYC 1.0. Face search is read from `capabilities{}` or `liveness{}`.

### 6.4 File and audit (10%)
A new check when the document expires (new `refresh_expiry`) +0.5; a new check by risk level, trigger or time (new `refresh_risk`) +0.5; timed re-screening of names alone is only `partial`; re-check of the person later (`reverification`) +0.5; case management +0.5; time-stamped audit trail +1; export of the full evidence file (new `evidence_export`) +1. Ongoing monitoring earns nothing here: it is an entry rule.

### 6.5 Market coverage (10%)
A public list of supported countries and documents (new `document_list`) +1; person data from a named source (`db_verification`) in the UK +1, the US +1, at least one EU member state +0.5; NFC chip reading +0.5. No points for "180+ countries": almost the whole pool claims it.

### 6.6 Cost of a full KYC (5%)
Published price for document, liveness, face match **and** one sanctions and PEP screen, minimums included, at 1,000 checks a month, in USD at the ECB rate on the check date. 10,000 is not scored: several vendors only quote there (Veriff from 5,000).

| Price per customer | Sub-score |
|---|---|
| up to $0.75 | 5 |
| up to $1.15 | 4 |
| up to $1.65 | 3.5 |
| above $1.65, or a published range without volumes | 3 |
| Incomplete official price: screening not priced, or only a plan fee or minimum | 2.5 |
| Quote only | 2 |

The bands are the Budget KYC bands ($0.50, $0.90, $1.40) plus a $0.25 allowance for one screen; they are not fitted to vendor prices. Quote-only stays at 2 as in v3.1 and the sibling rubrics; a published price always scores above it. The range is narrow on purpose: Budget KYC ranks on price, this criterion rewards a price the buyer can plan with. Public-sector framework prices (G-Cloud) are not counted. Billing of failed checks, monitoring and adverse media prices are shown on the card, not scored: vendors mean different things by "failed", and price monitoring per check, per person per month or year, or as a flat fee.

### 6.7 Launch and pilot (5%)
Self-serve sandbox or trial +1.5; public API docs +1; hosted or no-code flow +1; SDKs for web, iOS and Android +0.5.

### 6.8 Vendor assurance (10%)
- The identity service is on a public scheme, entry opened by us: UK DVS register, ETSI TS 119 461 conformity, or Kantara NIST 800-63 IAL2: +1.5. One entry is enough; a second earns nothing more.
- Confirmed ISO/IEC 27001 or SOC 2 Type 2: +1 (vendor-stated +0.5).
- Public subprocessor list: +0.5.
- Retention and deletion controls: +0.5.
- Published terms on exit, data return or customer audit rights, for example in a public DPA (new `exit_terms`): +0.5.

A counted incident in the last 24 months: -1 each. Incidents are not deducted anywhere else. A missing UK entry is shown on the card for UK buyers, not only in the score.

## 7. Data we hold (pool of 34, 17 Dec 2026)

| Criterion | State |
|---|---|
| Risk decision | Weak: named lists empty for 24, update times for 29, PEP levels for 28, match controls for 27, source of funds for 16 |
| Good customers get through | Weakest: three of four keys do not exist yet; human review known for 18 (`yes` or `add_on` for 13), hours or turnaround published by iDenfy and AU10TIX |
| Fraud and repeat accounts | Half: liveness letters and injection good; face search empty for 13, device linking for 17 |
| File and audit | Half: audit trail and case management good, two new keys |
| Market coverage | Half: `db_verification` empty for 15, one new key |
| Cost of a full KYC | 8 have both prices in `budget{}` ($0.53 to $1.85) and 2 the check only; Ondato and Blockpass publish both prices but have no `budget{}` yet; records without `budget{}` must be read before they count as quote-only |
| Launch, assurance | Half to good |

**40% of the weight rests on the two thinnest criteria.** A score calculated today would rank our research, not the products, so this draft carries no provisional order. The data pass comes first.

## 8. Expected effect (direction only)

- The order will move: KYCAID gets its first identity-based score in this list; Didit, Jumio and probably SEON enter if rules 2 to 4 hold.
- Up: vendors that document retries, a second route and list updates, and publish the full price.
- Down: biometric specialists that resell screening and say little about it.
- Fraud and liveness still count, but a lab letter alone no longer wins the page.

## 9. What the score cannot measure

How many of your good customers pass, how many false alerts your team gets, and how a regulator reads your file. The page says so and gives a pilot list:
1. Run 200 or more of your own past cases through two vendors, with old phones, poor light and foreign documents.
2. Count real customers rejected, retries needed, cases sent to a person and minutes per case.
3. Screen a set of known names with small changes: titles, one-word names, long names, non-Latin scripts. Ask if the sandbox lets you use your own names, when each list was last updated and why a name did not alert.
4. Try to onboard the same person twice.
5. Export one complete file and show it to whoever audits you.
6. Ask for the bill for that pilot, including failed checks.
7. Ask what happens to your applicants during an outage, and how you get your data back when you leave.

## 10. The page (proposal, needs separate approval)

Full-list layout as on KYB. Each entry answers four questions from the record: what happens after a wrong rejection, is screening in the price, what 1,000 full KYCs cost, what can be exported. "Best pick" rows follow the four search moments in section 2 instead of industries. Table marks: UK / US / EU data, KYB yes or no.

## 11. Rollout

1. Owner approves eligibility, weights and the price bands.
2. Methodology section `#kyc`, `site.json v3.rubricKyc`, changelog with a date, before any score.
3. Data pass for the pool: twelve new keys (ten capability keys, `kyc_offer` and `kyc_delivery`; `decline_reasons` and `screening_test` are recorded, not scored) plus the empty ones, read on live vendor pages in Chrome.
4. `scripts/rescore-kyc.mjs`, report with old and new place for every provider, owner reviews.
5. Ranking switch, homepage card, llms.txt. Awards fixed for 2026 stay until 1 Jan 2027.
6. Buyer questionnaire (later, owner). If buyers order the jobs differently, weights change as KYC 1.1 with a changelog entry, for all providers at once.

## 12. Self-review

| Risk | Answer |
|---|---|
| Weights rest on judgement, not buyer interviews | Said in section 2; questionnaire in section 11 |
| Liminal's sample is mostly banks, 65% Europe, and the report was read as a licensed reprint on Shufti's site | Used for direction, not for exact weights; not cited on the page without the original |
| Fines concern the firms' own controls | Used as obligations; points go only to vendor-layer features |
| "Good customers" scores features, not results | Said in the criterion and in section 9 |
| Overlap with Identity Verification | Fraud depth is 14 of 100 points here (0.7 x 20), 30 there. On today's partial data the order still correlates 0.90 with IDV, so the new keys have to be filled first |
| Paid link (KYCAID) | Its price sub-score is 4 under v1 and v2; the same delivery test applies to it; scoring before the data pass would flatter its fuller record |

## 13. Owner decisions

All points below are settled by the release of 17 Dec 2026. Open data: `reports/rescore-kyc-1.0.csv`, column open_cells, and the best rank each vendor could reach if every open cell were met.

1. ICP: decided 17 Dec 2026 (section 2).
2. Weights 25 / 15 / 20 / 10 / 10 / 5 / 5 / 10 (order of section 6) and the fallback rule in 6.2: approved, then 15 / 10 became 10 / 15 under that rule.
3. Eligibility by delivery test (one contract, one record): approved; the UK, EU or US rule is dropped.
4. Price table in 6.6: approved.
5. No points for `decline_reasons`, `screening_test` to the pilot list, file refresh split in two: accepted 17 Dec 2026. The +0.5 moved to retry and to the second route follows from the first change and needs a look.

## 14. Changes from v1 to v2 (three independent reviews, 17 Dec 2026)

- Weights: Risk decision 20 to 25, Good customers 20 to 15. The second rests on one survey, mostly of banks, and two of its keys have no data.
- Eligibility: from `identity_verification: yes` to the delivery test. v1 kept SEON out with its own engine and let in vendors with unnamed suppliers.
- Price: quote-only back from 1 to 2, floor of 3 for a full published price, bands derived from Budget KYC, failed-check bonus removed, 1,000 checks only.
- Corrected counts in section 7.

### v2 to v3 (public voice of practitioners and supervisors, 17 Dec 2026)

- Vendor assurance 5 to 10 and Cost 10 to 5. Practitioners writing in public raise liability, vendor breaches, exit and certification; none of the posts read raised price. Cost at 5 matches eKYC 1.0 and KYB 1.0.
- A public identity scheme entry now earns the most in Vendor assurance, after the HM Treasury guidance.
- Two new keys: `screening_test`, `exit_terms`.
- Pilot list (section 9): harder name tests, outage and exit questions.
- Limits: a small, self-selected set of posts found by keyword search, many of them by people who sell services. It shows which topics come up, not how often. It does not replace a practitioner reading this draft.

### v3 to v4 (first data pass, 43 providers, 17 Dec 2026)

- `decline_reasons` and `screening_test` leave the score; `file_refresh` becomes `refresh_expiry` and `refresh_risk`.
- The delivery test stays an entry rule, but it removes almost nobody: every vendor we could settle sells the check and the screening under one contract. Rule 4 (regulated firms in the UK, EU or US) will decide more cases.
- Records corrected on the way: Ondato names its liveness supplier (FaceTec) in its public sub-processor list, so section 4 now says so.

## Sources

1. FCA, Final Notice, Monzo Bank Limited, 7 Jul 2025. https://www.fca.org.uk/publication/final-notices/monzo-bank-limited.pdf
2. FCA, Final Notice, Starling Bank Limited, 27 Sep 2024. https://fca.org.uk/publication/final-notices/starling-bank-limited-2024.pdf
3. UK Money Laundering Regulations 2017, reg 39. https://www.legislation.gov.uk/uksi/2017/692/regulation/39
4. Regulation (EU) 2024/1624 (AMLR). https://eur-lex.europa.eu/eli/reg/2024/1624/oj (articles as recorded in `docs/scoring-ekyc.md`)
5. EBA/GL/2022/15 and FinCEN FIN-2024-Alert004: as recorded in `docs/scoring-ekyc.md`
6. EBA/REP/2023/18, ML/TF risks associated with payment institutions, 16 Jun 2023. https://www.eba.europa.eu/sites/default/files/document_library/Publications/Reports/2023/1056453/Report%20on%20ML%20TF%20risks%20associated%20with%20payment%20institutions.pdf
7. FCA, Financial crime controls at challenger banks, 22 Apr 2022. https://www.fca.org.uk/publications/multi-firm-reviews/financial-crime-controls-at-challenger-banks
8. HM Treasury, Using digital identities with the Money Laundering Regulations, 26 Feb 2026. https://www.gov.uk/government/publications/using-digital-identities-with-the-money-laundering-regulations/using-digital-identities-with-the-money-laundering-regulations
9. FCA, Sanctions systems and controls in our firms: our findings, 28 May 2026. https://www.fca.org.uk/publications/good-and-poor-practice/sanctions-systems-and-controls-our-firms-our-findings
10. AMLA, consultation paper on outsourcing, reliance and third-party arrangements, 26 Nov 2026 (draft). https://www.amla.europa.eu/document/download/38dbab1f-5ffe-41ac-a646-dded75ddbb57_en
11. Finance Magnates on the FXCM client notice, Dec 2026. https://www.financemagnates.com/forex/brokers/fxcm-warns-clients-of-identity-theft-risks-after-third-party-incident-exposes-onboarding-ids/
12. Liminal, 2026 Index for KYC in Banking, licensed reprint. https://shuftipro.com/wp-content/uploads/FinCrimes_Compliance_KYC_INDEX_CUSTOM_Shufti.pdf

FCA and EBA documents were read through a page-reading tool on 17 Dec 2026. Open them by eye before anything is published.
