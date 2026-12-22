# Age verification scoring methodology, Age Verification 1.0 (v3, approved 2026-12-10)

Status: **approved by the owner on 10 Dec 2026** (v2 in the afternoon; v3 weights after the independent review, approved the same evening). Nothing is published or scored yet. Same order as Crypto KYC 1.0: this spec, then the methodology section on /methodology/ with a date, then data, then scores, then the ranking switch.

Applies to the ranking `/providers/age-verification/` (rankings.yml key `age-verification`). The H1 and title stay as they are (owner's).

Draft v1 (same day) was reviewed a second time at the owner's request, and v2 was fact-checked by an independent agent on 10 Dec 2026 (corrections applied, weights unchanged): facts in the evidence table re-checked at the source, the method list checked against US law, and the first two criteria tried on our records (section 7). Section 11 lists what changed.

Owner decisions, 10 Dec 2026: switch the ranking on providers that already have a review and add new ones after their reviews; OneID (new review) and Regula (review exists, age data missing) go into the content plan; fit filter yes (proposal PR #376, screenshots, waiting for approval).

## Why age verification needs its own rubric

Today the page sorts 9 entries by the shared v3.1 score. v3.1 was built for KYC: it scores country coverage, KYB, AML screening and platform breadth, which an age check buyer does not need, and scores none of the things a regulator asks about an age check: which methods are accepted, a challenge age or buffer, liveness on facial estimation, what data the platform and the vendor keep, and independent tests of estimation accuracy. Result: suites lead (Shufti Pro, Sumsub), and the two age specialists in our records (Yoti, VerifyMy) are below them or not ranked at all.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

GSC, 28 days to 9 Dec 2026: `/providers/age-verification/` 3,751 impressions, 6 clicks, average position 17.9.

## 1. What buyers compare (live SERP, AI Mode and Ahrefs, 10 Dec 2026)

Owner's Chrome, Google US `pws=0`, AI Mode `peek_pws=0`; full log in `claude/beverified-semantics.md`.
- **"age verification providers"**: the AI Overview groups vendors by approach (facial estimation: Yoti, KWS, Realeyes; document IDV: Entrust/Onfido, Veriff, iDenfy, Sumsub, ID.me; other: VerifyMy, Veridas, Persona, AgeID) and asks for industry, regions, preferred method and plugin or API. Ads: Regula, Veriff, Didit, Yoti. BeVerified not in the top 7.
- **AI Mode, UK Online Safety Act**: no single best. Names Yoti, OneID, Incode, VerifyMy, Persona. Criteria: Ofcom's methods with a waterfall of two or three, UK trust framework or PAS 1296 certification, token-based results that pass no date of birth to the site, auditable logs.
- **Ahrefs US, 10 Dec 2026**: age verification system 2.1K (KD 67), age verification companies 800 (KD 41), age verification software 700 (KD 9), facial age estimation 500 (KD 32, but its parent topic is the consumer "how old do i look"), age assurance 350, best age verification software 300, age verification solutions 250, age verification api 200, age verification providers 150.

What this changes: buyers choose by **method mix, certification, privacy and audit evidence**, not by country or document coverage.

## 2. Buyer profile (ICP)

**Firm:** an online service that must keep minors out of all or part of its product, without needing to know who the user is.
- Adult content and adult-adjacent platforms (UK OSA Part 5, France SREN and Arcom, Germany JMStV, US state laws after *Free Speech Coalition v. Paxton*).
- Social media, user-to-user, dating and gaming platforms with age-restricted features (UK OSA Part 3, EU DSA Art 28, Australia's social media minimum age).
- Age-restricted e-commerce and delivery: alcohol, tobacco and vapes, knives.

**Main markets:** UK, EU (France and Germany as the strictest national regimes), US, Australia.

**Size:** high volume and low value per check, from tens of thousands to millions of checks a month. Most users are adults who leave if the check is slow or asks for a document.

**Buying group:** trust and safety or compliance lead (will the regulator accept this method?), product or growth (how many adults finish?), DPO (what does the vendor keep, what does our site learn?), engineering (plugin or API, on-device option, fallback routing).

Not the ICP: gambling operators and other firms that must identify the user (their age check is part of KYC: Identity Verification today, a separate iGaming KYC ranking if the owner approves it, see section 12); parental-consent tools for children's services (COPPA consent is a different job); app stores (Texas SB 2420; Utah SB 142 of 2025, amended by HB 498 of 2026).

## 3. Jobs to be done and the evidence behind them

Obligations come from law, guidance and enforcement. A vendor difference needs evidence that the failure sits at the vendor's layer. Ofcom's fines so far are against services that had **no** highly effective age check (8579 LLC £1.35M, 23 Feb 2026; AVS Group £1M, decision 3 Dec 2025; 4chan £450,000 for the age-check breach, part of £520,000 in total, 19 Mar 2026). They prove the obligation, not which vendor is better, and do not set weights.

| # | Job | Obligation | Where vendors differ | Criterion |
|---|---|---|---|---|
| 1 | Offer methods the regulators in your markets accept, with a fallback adults will complete | Ofcom HEAA guidance (updated 27 Jun 2025): seven methods capable of being highly effective (open banking, photo-ID matching, facial age estimation, MNO checks, credit card checks, digital identity services, email-based estimation); self-declaration, debit cards or payment methods that do not require the user to be 18, and general contractual restrictions are not. Texas HB 1181 (Civ. Prac. & Rem. Code 129B.003): digital identification, government-issued ID, or a commercially reasonable method that relies on public or private transactional data; in its 7 Mar 2024 opinion the Fifth Circuit listed facial appearance among the available means, while calling it only "allegedly" commercially reasonable (footnote 16). 129B.002(b) also bars keeping identifying information. Arcom standard (9 Oct 2024): self-declaration not enough | Ofcom, Report on the use of age assurance (15 Jul 2026; data Jul to Nov 2025): facial estimation 68% of completed checks on the pornography services analysed, email estimation and MNO checks 12% each, digital ID 2%; one provider removed digital ID after a week because its user flow was long; only five services offered a single method. Vendors differ in how many accepted methods they run themselves and whether they route a user to a second method automatically | **Accepted methods and fallback** 20% |
| 2 | Stop children getting through with a photo, a mask, a parent's ID or an older-looking face | Ofcom: robustness criterion and a challenge age for estimation. Arcom: facial estimation must include liveness and be set so minors are not accepted as adults. KJM: a five-year buffer (estimated age at least 23 for 18+ content) and a liveness test as a technical requirement | Ofcom 2026 report: about a third of facial estimation services set no challenge age (two pornography services, four of five social media services, several dating services; the most common challenge age was 21, range 20 to 25); liveness was more common (25 of 29 facial estimation services cited it, two of four dating services had none). Ofcom also expects repeat checks after the first gate | **Robustness against circumvention** 25% |
| 3 | Show a regulator independent evidence that the check works and is fair | Ofcom's four criteria: technical accuracy, robustness, reliability, fairness; regular due diligence on vendors (2026 report). Arcom standard, part 4: sets what an audit by an independent auditor covers (real-world error rates, circumvention, attack risks) and encourages a yearly audit; the 2024 law lets Arcom require one. Ofcom annex A2: services lack evidence of demographic fairness | NIST FATE AEV (ongoing, results updated 30 Nov 2026) reports accuracy per algorithm by age, sex and region; ISO/IEC 27566-1 (Dec 2025), PAS 1296 and ACCS certify providers; KJM assesses concepts for Germany (102 approved systems by Nov 2022, so approval alone separates little); Australia's trial (Aug 2025) tested more than 60 technologies from 48 vendors | **Independent assurance** 25% |
| 4 | Check age without collecting identity | UK GDPR and the joint Ofcom and ICO statement (25 Mar 2026); Arcom double anonymity; EU blueprint: prove over 18 without sharing other data; some US states forbid keeping the data used for the check | Discord (posted 3 Oct 2025, updated 9 Oct): about 70,000 users may have had government-ID photos exposed through 5CA, a third-party support vendor that handled age appeals. Vendors differ in returning only an over/under result, deleting images at once, estimating on the device and offering a reusable token | **Privacy and data minimisation** 15% |
| 5 | Keep cost per check low at high volume | none (commercial) | Published per-check age prices; most suites quote only | **Pricing at volume** 5% |
| 6 | Integrate fast, handle appeals, keep evidence for the regulator | Ofcom 2026 report: appeal processes were weak, only six services gave data on upheld appeals | Web plugins and SDKs, sandbox, an appeal or manual review route, logs the platform can export | **Integration, appeals and audit evidence** 10% |

Kept out of the score:
- **Vendor accuracy figures and NIST rank claims in marketing** ("99.6% accurate", "top 3 in the NIST benchmark"). Only a NIST result under the vendor's own name counts, and only as presence.
- **Number of checks done** and customer logos.
- **"Ofcom approved" or "Arcom approved".** Neither regulator approves vendors.
- **Country and document coverage.** It does not separate vendors for this buyer.

## 4. Ranking eligibility

1. A published BeVerified review on the current scoring version.
2. A generally available age assurance product on the vendor's own site (a page or docs for age checks, not only a KYC product that reads a date of birth).
3. At least two accepted methods (section 6.1) with status `yes`. Each one is run by the vendor, or by a partner that the vendor names on its own site or in its public terms and that comes in the same contract and price (`run_by: <partner name>`). An `add_on` that needs a second contract or fee does not count here. Changed 22 Dec 2026 (owner); before, both methods had to be run by the vendor.
   - Why: KYB 1.0 already accepts a named partner for entry and gives it half, and section 6.1 already gives a partner method 0.35 instead of 0.75, about half. The entry rule was the only place where a partner method counted for nothing. Points are unchanged.
   - What prompted it: Navexa AgeCheck, which asked for a paid fast-track review; both its methods run through Didit. Dry run the same day: no other reviewed provider enters or leaves, and no score moves.
   - A partner's lab letters, certificates and test results stay the partner's evidence and earn the reseller nothing in 6.3 and 6.4. The one exception stays as written in 6.3: NIST results of an engine the vendor's own docs name.

A provider that does not qualify is left out, not scored low. No "Not in this ranking" block (owner, 2026-12-10).

Current entries against rules 2 and 3, records checked 2026-10 (re-checked in the data pass): Shufti Pro, Persona, Yoti, Incode, Socure, iDenfy, Sumsub, Veriff and VerifyMy pass on today's data. KYCAID (document only) and Ondato (facial estimation only in the record) fail rule 3 unless the data pass finds more.

## 5. Rules for every criterion

- Evidence: the vendor's product pages, docs and datasheets on its own site, trust centre, and the registers and test reports named below. Pages behind a login or a contact form don't count. A feature we can't find earns no points.
- `add_on` and partner-run methods count less: the buyer signs a second contract or pays a second fee.
- A certificate counts in full only when we opened the certificate or the register entry (`status: confirmed`, or `seen_under_nda`); a vendor statement counts half or less, as stated per item.
- Every sub-score is 1 + points, capped at 5 and never below 1 after deductions, weighted, rounded to one decimal for display; ties go to the unrounded score, then robustness, then the old rank.
- A feature we can't find earns no points; its weight is not shared out among the other criteria (unlike IDV 1.0). The data pass records every key for every provider in the pool, with `no` or `not_disclosed` where nothing is found, so a gap in our research never reads as a gap in the product.
- Each age method key records who runs it (`run_by: own | <partner name>`); a partner method counts as an add-on.
- A price counts only when the item states a per-check amount for an age check and the volume it applies to; a "from" teaser with no volume falls back to the KYC bands.
- Incidents: a security incident in `incidents.yml` in the last 24 months that exposed age-check or ID data costs 1 under 6.3; a regulator's privacy fine about age checks costs 0.5 under 6.4. Each event counts once.
- Every eligible provider is written to `category_scores.age-verification` and listed (owner, 16 Dec 2026; before: top 10 only). The edited top 10 stays in `rankings.yml`.
- VerifyMy and Paravision kept v3.0 under rule 4 of `docs/scoring-v3.1.md` until their category had its own methodology. With Age Verification 1.0 in place, such a specialist meets rule 1 once its facts are re-checked (`last_verified` within 90 days); its overall review score is not changed. VerifyMy was re-checked on 10 Dec 2026.

## 6. Criteria and weights

| Criterion | Weight |
|---|---|
| Accepted methods and fallback | 20% |
| Robustness against circumvention | 25% |
| Independent assurance | 25% |
| Privacy and data minimisation | 15% |
| Pricing at volume | 5% |
| Integration, appeals and audit evidence | 10% |

### 6.1 Accepted methods and fallback (20%)

Accepted methods: Ofcom's seven (`age_facial_estimation`, `age_document`, `age_open_banking`, `age_mobile_operator`, `age_credit_card`, `age_digital_id`, `age_email_estimation`) plus a database or transactional data check (`age_database`: credit file, public records, bank or telco data), which Texas and other US states accept. Each one run by the vendor +0.75, an add-on or partner method +0.35, capped at 3 points (four methods: the AI Mode checklist asks for a waterfall of two or three). Automatic step-up to a second method when an estimate is close to the threshold or a check fails (`age_step_up`) +1. A reusable result the user can carry to the next visit or site (`age_reusable`) +0.5.

### 6.2 Robustness against circumvention (25%)

Liveness in the age estimation flow (`age_liveness`) +1, raised to +1.5 only when a confirmed iBeta, BixeLab or other accredited PAD letter names the age estimation SDK itself (a letter for the KYC selfie SDK does not count); injection or virtual camera detection (`injection_detection`) +1; a challenge age or buffer the buyer can set (`age_challenge_age`) +1.5; document forensics on the photo-ID route (`doc_forensics`) +0.5.

### 6.3 Independent assurance (25%)

- A confirmed ISO/IEC 27566-1, PAS 1296 or ACCS age certificate that names the product +2 (vendor-stated +1).
- Published results in NIST FATE AEV under the vendor's own name in the NIST report PDF +1.5. Presence only: NIST's tables rank differently by age, sex, region and threshold. A vendor that runs another company's estimation engine gets this only when its own docs name that engine and the engine has NIST results (`age_engine{ owner, source }`).
- A published audit against the Arcom standard by an independent auditor +1.
- A KJM positive assessment found in a KJM release or on the KJM's own list +0.5 (vendor-stated +0.25).
- An assessment in Australia's Age Assurance Technology Trial that names the vendor +0.5.
- A confirmed UK DVS register entry for the digital ID route +0.5.
- Cap 4 points. A security incident in `incidents.yml` in the last 24 months that exposed age check data costs 1.

### 6.4 Privacy and data minimisation (15%)

Returns only an over/under or age-band result to the site (`age_signal_only`) +1; images and documents deleted right after the check, with the period stated (`age_image_retention`, or `retention_controls`) +1; estimation on the user's device (`age_on_device`) +1; a double-blind or zero-knowledge route, or EU blueprint or EUDI wallet support (`age_double_blind`) +0.5; a confirmed ISO/IEC 27001 or SOC 2 Type 2 +0.5.

### 6.5 Pricing at volume (5%)

Cheapest published per-check price for an age check (`age_price{per_check, currency, source, checked}`) at 10,000 and 100,000 checks a month: up to USD 0.10 → 5, up to 0.25 → 4, up to 0.50 → 3, up to 1.00 → 2, else 1. A published KYC price only (no age price) falls back to the Budget KYC bands, capped at 3. Nothing published: 1. If fewer than four ranked providers publish an age price, the dry-run report shows the spread of this criterion and the owner decides whether to keep its weight.

### 6.6 Integration, appeals and audit evidence (10%)

Self-serve sandbox or free trial (`integration.sandbox`) +1; web plugin for a common platform (Shopify, WordPress/WooCommerce) or a hosted page with no code +1; SDKs for web, iOS and Android (`integration.sdk_*`) +0.5; an appeal or manual review route for users who fail (`age_appeal`, or `manual_review`) +1; logs of checks the platform can export (`audit_trail`) +0.5.

## 7. Dry run of two criteria on today's records (10 Dec 2026)

Sub-scores (1 to 5) from the keys and certificates in the records now, before the data pass. Not scores: the other four criteria have no data yet.

| Provider | Methods `yes` | Accepted methods (6.1) | Independent assurance (6.3) |
|---|---|---|---|
| Yoti | 6 | 4.5 | 2.0 (3.5 with its NIST results) |
| Persona | 6 | 4.5 | 1.25 |
| Shufti Pro | 5 | 4.5 | 1.25 (2.75 with its NIST results) |
| Incode | 6 | 4.0 | 2.25 (3.75 with its NIST results) |
| VerifyMy | 5 | 4.0 | 3.25 |
| Socure | 5 | 4.0 | 1.0 |
| iDenfy | 3 | 3.75 | 1.0 |
| Sumsub | 3 | 3.25 | 1.25 |
| Veriff | 2 | 2.5 | 1.25 |

What it shows:
- The methods criterion saturates at four methods: six vendors sit between 4.0 and 4.5. That is intended (a buyer needs two or three), and it moves the separation to robustness, assurance and privacy.
- Independent assurance in the records rests on vendor-stated KJM approvals and one recorded NIST entry (Ondato). The NIST report PDF (pages.nist.gov/frvt/reports/aev/fate_aev_report.pdf, checked 10 Dec 2026) also names Yoti, Incode, Shufti, Jumio, Onfido, Paravision, Privately and Regula; VerifyMy, Persona, Socure, iDenfy, Sumsub and Veriff are not in it. The bracketed figures add those results. The records need these entries before any score.
- No record has `age_step_up`, `age_liveness`, `age_challenge_age`, `age_signal_only` or `age_on_device` yet; the order will be decided by the data pass, not by these two columns.

## 8. What the score cannot measure

Completion rates, the real accuracy on your users, how many children get through in production, and how a regulator will judge your setup. The page keeps a plain line on this next to the table, and a "What to ask before you sign" list: the challenge age and buffer they recommend for your threshold, NIST results for the exact algorithm version you will run, whose estimation engine it is, what the site receives and what the vendor keeps, how appeals work, and the completion rate in a pilot on your own traffic.

## 9. New data fields

- Same shape as other capabilities (`status`, `note`, `source`, `checked`), written by `scripts/set-capabilities.py`: `age_database`, `age_step_up`, `age_liveness`, `age_challenge_age`, `age_signal_only`, `age_image_retention`, `age_on_device`, `age_appeal`, `age_double_blind`.
- `capabilities.age_engine{ status, owner: own | <company>, source, checked }`.
- `capabilities.age_price{ status, per_check, currency, volume, source, checked }`.
- Certifications, standard names for the matrix: "ISO/IEC 27566-1 (ACCS)", "PAS 1296 (ACCS)", "KJM positive assessment", "NIST FATE AEV results", "Arcom standard audit", "AATT assessment (Australia)".
- Existing keys reused: the eight `age_*` method keys already in the schema, `injection_detection`, `doc_forensics`, PAD certificates, `retention_controls`, `subprocessors`, `manual_review`, `audit_trail`, `integration.sandbox`, `integration.sdk_web`, `sdk_ios`, `sdk_android`.
- `category_scores.age-verification{ score, unrounded, breakdown[], methodology: age-1.0, scored }`, written by `scripts/rescore-age.mjs --write`, never by hand.
- Category file `age-verification.yml`: `score_source: category`, `score_label: Age verification score`, `rubric: rubricAge`, `methodology_label: Age Verification 1.0`, `methodology_anchor: '#age-verification'`.

**Candidate pool for the data pass:** the 9 current entries, Yoti and VerifyMy (VerifyMy needs its review moved to the current version), reviewed vendors with age keys (Didit, Jumio, Socure, Paravision), and reviewed vendors with no age data yet: Regula, AU10TIX, Onfido (Entrust). New reviews: OneID first (content plan); named by Google or AI Mode with no review: k-ID (KWS), Realeyes, Veratad, AgeChecker.Net, Privately, ID.me.

## 10. Second review (10 Dec 2026): risks and answers

| Risk | Answer in v2 |
|---|---|
| Ofcom's list misses the US route: Texas and other states accept transactional data | `age_database` added as an accepted method |
| Assurance at 25% rewarded paying for certificates more than what regulators test | Assurance 20%, robustness 20%: challenge age and liveness are the gaps Ofcom found and the KJM and Arcom requirements |
| KJM approval is common (102 systems by Nov 2022) | KJM down to 0.5 (0.25 vendor-stated) |
| Suites resell another company's estimation engine, so NIST presence could be borrowed | NIST counts only for a named engine (`age_engine`) |
| Arcom sets out an independent audit with real-world error rates and encourages one each year | Published Arcom audit +1 |
| Fallback is the main lever on drop-off | Step-up raised from 0.5 to 1 |
| Few vendors publish an age price, so the criterion may not separate | Spread reported in the dry run; owner decides on its weight |
| Counting methods rewards breadth bought from partners | Partner and add-on methods count less; cap at four methods |
| Conversion matters most to buyers and we can't measure it | Out of the score, stated on the page; fallback and reusable results are the proxies |

## 11. Changes from draft v1

| v1 | v2 | Why |
|---|---|---|
| Methods: Ofcom's seven | Ofcom's seven + database or transactional data | Texas HB 1181 129B.003 |
| Step-up +0.5 | +1 | Drop-off (Ofcom 2026 report) |
| Independent assurance 25 | 20 | See section 10 |
| Robustness 15 | 20 | Challenge age and liveness gaps (Ofcom, KJM, Arcom) |
| KJM +1 | +0.5 | 102 approved systems by Nov 2022 |
| NIST for any vendor that claims it | Only under the vendor's name or a named engine | Resold engines |
| none | Arcom audit +1 | Arcom standard, part 4 (audit encouraged yearly) |
| Field names `sandbox`, `sdks`, `injection_attack_detection` | `integration.sandbox`, `integration.sdk_*`, `injection_detection`, `audit_trail`, `retention_controls` | Match the schema |
| Regula, AU10TIX "no review yet" | Reviewed, age data missing | Records exist |

## 12. Rollout and open questions

Rollout: (1) this file, owner approves; (2) methodology page section with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricAge`; (3) data pass `scripts/age-data/batch-1.json`, sources opened in the owner's Chrome where needed; (4) `scripts/rescore-age.mjs`, report `reports/rescore-age-1.0.csv`, owner review; (5) one PR with the ranking switch, cards, quick answer and FAQ (humanizer, invisible-characters, pre-publish check), on the layout from PR #376 if approved.

Decided by the owner, 10 Dec 2026: weights as in section 6; fit filter and layout v2 approved (PR #376); a separate iGaming KYC ranking with its own rubric, started the same day (`docs/scoring-igaming-kyc.md`). Gambling buyers go there once it launches, to Identity Verification until then.

## 13. Changes from v2 to v3 (owner approved, 10 Dec 2026)

| v2 | v3 | Why |
|---|---|---|
| Methods 25 | 20 | Six vendors already sit at the cap; a buyer needs two or three methods |
| Robustness 20 | 25 | The gaps Ofcom found in practice are challenge age and liveness |
| Assurance 20 | 25 | NIST results exist under vendors' own names; fairness evidence is what Ofcom says services lack |
| Pricing 10 | 5 | Ofcom 2026 report: median cost about £0.06 per check, most at or under £0.10, so nearly every vendor lands in the top band; cost was a secondary factor for services |
| Liveness +1.5 (+2 with a letter), challenge age +1 | Liveness +1 (+1.5 with a letter), challenge age +1.5 | About a third of facial estimation services set no challenge age; 25 of 29 cited liveness |

## Sources

Opened on 10 Dec 2026 unless stated:
1. Ofcom, Age assurance guidance page (published 23 Feb 2024, updated 27 Jun 2025). https://ofcom.org.uk/online-safety/illegal-and-harmful-content/age-assurance
2. Ofcom, Report on the use of age assurance, 15 Jul 2026 (read in full, annexes included, 10 Dec 2026). https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/information-for-industry/age-assurance-report-2026/report-on-the-use-of-age-assurance.pdf
3. Ofcom fines (search results only): 8579 LLC https://www.ofcom.org.uk/online-safety/protecting-children/ofcom-fines-porn-company-1.35-million-for-not-having-age-checks ; AVS Group https://www.ofcom.org.uk/online-safety/protecting-children/ofcom-fines-porn-company-1million-for-not-having-robust-age-checks ; 4chan https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/4chan-fined-450000-for-not-protecting-children-from-online-pornography
4. NIST, FATE Age Estimation and Verification, results updated 30 Nov 2026. https://pages.nist.gov/frvt/html/frvt_age_estimation.html ; developer names in the report PDF https://pages.nist.gov/frvt/reports/aev/fate_aev_report.pdf
5. ISO/IEC 27566-1:2025, published Dec 2025 (search result). https://www.iso.org/standard/88143.html
6. Australian Government, Age Assurance Technology Trial final report, dated Aug 2025, released 31 Aug 2025; Part A names no vendors (search result). https://www.infrastructure.gov.au/department/media/publications/age-assurance-technology-trial-final-report
7. Arcom, decision 2024-20 of 9 Oct 2024 adopting the technical standard, Journal officiel 22 Oct 2024 https://www.dalloz-actualite.fr/document/arcom-9-oct-2024-delib-n-2024-20-jo-22-oct ; CNIL opinion https://cnil.fr/fr/verification-de-lage-en-ligne-la-cnil-rend-son-avis-sur-le-referentiel-de-larcom
8. Texas HB 1181, enrolled text (129B.002(b), 129B.003) https://capitol.texas.gov/tlodocs/88R/billtext/html/HB01181F.HTM ; Free Speech Coalition v. Paxton, Fifth Circuit opinion of 7 Mar 2024 (footnote 16)
9. KJM: five-year buffer and 102 approved systems by 7 Nov 2022, IRIS 2023-1:1/20 https://merlin.obs.coe.int/download/9627/pdf ; liveness ("life recognition") as a mandatory requirement and the first biometric approvals (Yoti, Ondato, KYC AVC UK), IRIS 2022-8:1/21 https://merlin.obs.coe.int/article/9561
10. Discord, update on a security incident, posted 3 Oct 2025, updated 9 Oct 2025 https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service ; TechCrunch, 9 Oct 2025 https://techcrunch.com/2025/10/09/discord-suffers-data-breach-impacting-at-least-70000-users
11. European Commission, Guidelines on the protection of minors under Article 28 DSA, 14 Jul 2025 (cited on the live page, re-open in the data pass).

Live SERP, AI Mode and Ahrefs, owner's Chrome, 10 Dec 2026: see `claude/beverified-semantics.md`.
