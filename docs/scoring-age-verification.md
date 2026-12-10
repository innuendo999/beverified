# Age verification scoring methodology, Age Verification 1.0 (draft v1, 2026-12-10)

Status: **draft for the owner's approval** (buyer profile, eligibility, criteria and weights). Nothing here is published or scored yet. Same order as Crypto KYC 1.0: this spec, then the methodology section on /methodology/ with a date, then data, then scores, then the ranking switch.

Applies to the ranking `/providers/age-verification/` (rankings.yml key `age-verification`). The H1 and title stay as they are (owner's).

The draft was reviewed against its own weak spots before it was sent (section 10); the changes from that review are already in the criteria.

## Why age verification needs its own rubric

Today the page sorts 9 entries by the shared v3.1 score. v3.1 was built for KYC: it scores country coverage, KYB, AML screening and platform breadth, which an age check buyer does not need, and scores none of the things a regulator asks about an age check: which methods are capable of being highly effective, a challenge age or buffer, liveness on facial estimation, what data the platform and the vendor keep, and independent tests of estimation accuracy. Result: suites lead (Shufti Pro, Sumsub), and the two age specialists in our records (Yoti, VerifyMy) are below them or not ranked at all.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

GSC, 28 days to 9 Dec 2026: `/providers/age-verification/` 3,751 impressions, 6 clicks, average position 17.9. For "age verification providers" the GSC panel in the SERP showed 135 impressions in 90 days at position 27.3.

## 1. What buyers compare (live SERP and AI Mode, 10 Dec 2026)

Owner's Chrome, Google US `pws=0`, AI Mode `peek_pws=0`; full log in `claude/beverified-semantics.md`.
- **"age verification providers"**: the AI Overview groups vendors by approach (facial estimation and privacy first: Yoti, KWS, Realeyes; document IDV: Entrust/Onfido, Veriff, iDenfy, Sumsub, ID.me; other: VerifyMy, Veridas, Persona, AgeID) and asks for industry, regions, preferred method and integration (plugin or API). Organic: AVPA, Yoti, iDenfy's 2026 list, KWS, RevenueBase directory, AU10TIX's list, Entrust. Ads: Regula ("top 3 in the NIST benchmark"), Veriff, Didit (age API, no monthly fee), Yoti. BeVerified not in the top 7.
- **AI Mode, "best age verification provider for a platform under the uk online safety act"**: no single best; choice depends on users, risk and the methods they will complete. Names Yoti, OneID (open banking, UK DVS certified), Incode (PAS 1296), VerifyMy, Persona. Its criteria: Ofcom's listed methods with a waterfall of two or three, UK trust framework or PAS 1296 certification, data minimisation with token-based results that pass no date of birth to the site, and auditable logs for Ofcom.

What this changes: buyers choose by **method mix, certification, privacy and audit evidence**, not by country or document coverage. Four of the five vendors AI Mode names for the UK are not in our ranking today (OneID, Incode is ranked, VerifyMy has a review on v3.0, Yoti is ranked).

## 2. Buyer profile (ICP)

**Firm:** an online service that must keep minors out of all or part of its product, without needing to know who the user is.
- Adult content and adult-adjacent platforms (UK OSA Part 5, France SREN/Arcom, Germany JMStV, US state laws after *Free Speech Coalition v. Paxton*).
- Social media, user-to-user, dating and gaming platforms with age-restricted features (UK OSA Part 3 children's duties, EU DSA Art 28, Australia's social media minimum age).
- Age-restricted e-commerce and delivery: alcohol, tobacco and vapes, knives, some games.

**Main markets:** UK, EU (with France and Germany as the strictest national regimes), US, Australia.

**Size:** high volume and low value per check: from tens of thousands to millions of checks a month. Most users are adults who will leave if the check is slow or asks for a document.

**Buying group:**
- Trust and safety or compliance lead (accountable): will Ofcom, Arcom, KJM or the eSafety Commissioner accept this method?
- Product or growth: how many adults finish the check?
- DPO or privacy counsel: what does the vendor keep, and what does our site learn?
- Engineering: web plugin or API, on-device option, fallback routing.

Not the ICP: gambling operators, banks and other firms that must identify the user (their age check is part of KYC, so they go to Identity Verification or eKYC); parental-consent tools for children's services (COPPA consent is a different job); app stores (a separate legal regime, Texas SB 2420, Utah HB 498).

## 3. Jobs to be done and the evidence behind them

Obligations come from law, guidance and enforcement. A vendor difference needs evidence that the failure sits at the vendor's layer. Ofcom's fines so far are against services that had **no** highly effective age check at all (8579 LLC £1.35M, AVS Group £1M on 3 Dec 2025, 4chan £450,000 on 19 Mar 2026). They prove the obligation, not which vendor is better, and do not set weights.

| # | Job | Obligation | Where vendors differ | Criterion |
|---|---|---|---|---|
| 1 | Offer methods the regulator accepts, with a fallback adults will complete | Ofcom HEAA guidance (updated 27 Jun 2025): seven methods capable of being highly effective (open banking, photo-ID matching, facial age estimation, MNO checks, credit card checks, digital identity services, email-based estimation); self-declaration and debit cards are not. Arcom standard (9 Oct 2024): self-declaration not enough. EU DSA Art 28 guidelines (14 Jul 2025): verification for adult content, estimation elsewhere | Ofcom, Report on the use of age assurance (15 Jul 2026): facial estimation was 68% of completed checks on pornography services, email estimation and MNO checks 12% each, digital ID 2%; one provider removed digital ID after a week because users abandoned the long flow. Vendors differ in how many accepted methods they run themselves and whether they route a user to a second method automatically | **Accepted methods and fallback** 25% |
| 2 | Show a regulator independent evidence that the check works and is fair | Ofcom's four criteria: technical accuracy, robustness, reliability, fairness. Ofcom 2026 report: services should do regular due diligence on vendors; services often relied on third-party testing | NIST FATE AEV (ongoing, results updated 30 Nov 2026) publishes accuracy by age, sex and region per algorithm, and warns in effect that no single number ranks them; ISO/IEC 27566-1 (Dec 2025) and ACCS certify age assurance providers; KJM assesses concepts for Germany; Australia's Age Assurance Technology Trial (Aug 2025) tested more than 60 technologies from 48 vendors | **Independent assurance** 25% |
| 3 | Stop children getting through with a photo, a mask, a parent's ID or a VPN | Ofcom robustness criterion: mitigate circumvention easily accessible to children; challenge age for estimation. Arcom: facial estimation must include liveness and be set so minors are not accepted as adults; age check at each visit | Ofcom 2026 report: two facial estimation services on pornography sites did not apply a standard challenge age, and some services had not implemented liveness. About 5% of children reported using a VPN to reach age-restricted content | **Robustness against circumvention** 15% |
| 4 | Check age without collecting identity | UK GDPR and the joint Ofcom and ICO statement (25 Mar 2026); Arcom double anonymity: the site must not learn who the user is and the vendor must not learn which site; EU blueprint: prove over 18 without sharing other data | Discord, Oct 2025: about 70,000 government ID images used for age appeals exposed through a third-party support vendor. Ofcom 2026 report: users' reluctance to share data is a barrier. Vendors differ in returning only an over/under result, deleting images at once, running estimation on the device and offering a reusable token | **Privacy and data minimisation** 15% |
| 5 | Keep cost per check low at high volume | none (commercial) | Published per-check age prices (Didit and others advertise one); most suites quote only | **Pricing at volume** 10% |
| 6 | Integrate fast, handle appeals, keep evidence for the regulator | Ofcom 2026 report: appeal processes were weak, only six services gave data on upheld appeals; services must monitor appeals. AI Mode: timestamped logs for Ofcom audits | Web plugins and SDKs, sandbox, an appeal or manual review route, reports and logs the platform can export | **Integration, appeals and audit evidence** 10% |

Kept out of the score:
- **Vendor accuracy figures** ("99.6% accurate", "MAE 1.2 years"), vendor NIST rank claims and ad copy. Only the independent result itself counts, and only as presence, not rank (section 6.2).
- **Number of checks done** ("800m+ checks") and customer logos.
- **"Ofcom approved" or "Arcom approved".** Neither regulator approves vendors; a vendor that says so gets no points for it.
- **Country and document coverage.** Every candidate passes; it does not separate them for this buyer.

## 4. Ranking eligibility

1. A published BeVerified review on the current scoring version.
2. A generally available age assurance product on the vendor's own site (a page or docs for age checks, not only a KYC product that reads a date of birth).
3. At least two of Ofcom's seven methods with status `yes` (run by the vendor, not a partner).
4. Identity-only flows that need a full KYC case for every user still qualify if rule 3 holds, but rule 2 must be met.

A provider that does not qualify is left out, not scored low. No "Not in this ranking" block (owner, 2026-12-10, Crypto KYC; same rule here).

Current entries against rules 2 and 3, from records checked 2026-10 (to be re-checked in the data pass): Shufti Pro, Persona, Yoti, Incode, Socure, iDenfy, Sumsub, Veriff and VerifyMy pass on today's data. KYCAID (document only) and Ondato (facial estimation only in the record) fail rule 3 unless the data pass finds more. Didit, Jumio, Paravision, FaceTec and iProov have only one or two age keys filled and are checked in the pass.

## 5. Rules for every criterion

- Evidence: the vendor's product pages, docs and datasheets on its own site, trust centre, and the registers and test reports named below. Pages behind a login or a contact form don't count. A feature we can't find earns no points.
- `add_on` and partner-run methods count half: the buyer signs a second contract or pays a second fee.
- A certificate counts in full only when we opened the certificate or the register entry (`status: confirmed`); a vendor statement counts half; `seen_under_nda` counts as confirmed.
- Every sub-score is 1 to 5 (1 + points, capped at 5), weighted, rounded to one decimal for display; ties go to the unrounded score, then independent assurance, then the old rank.

## 6. Criteria and weights

| Criterion | Weight |
|---|---|
| Accepted methods and fallback | 25% |
| Independent assurance | 25% |
| Robustness against circumvention | 15% |
| Privacy and data minimisation | 15% |
| Pricing at volume | 10% |
| Integration, appeals and audit evidence | 10% |

### 6.1 Accepted methods and fallback (25%)

Each of Ofcom's seven methods run by the vendor (`age_facial_estimation`, `age_document`, `age_open_banking`, `age_mobile_operator`, `age_credit_card`, `age_digital_id`, `age_email_estimation`) +0.75, an add-on or partner method +0.35, capped at 3 points. Automatic step-up to a second method when an estimate is close to the threshold or a check fails (`age_step_up`) +0.5. A reusable result the user can carry to the next visit or site (`age_reusable`) +0.5.

### 6.2 Independent assurance (25%)

- A confirmed ISO/IEC 27566-1, PAS 1296 or ACCS age certificate that names the product +2 (vendor-stated +1).
- Published results in NIST FATE AEV under the vendor's own name +1.5. Presence only: NIST's tables rank differently by age, sex, region and threshold, so we do not convert a rank into points.
- A KJM positive assessment of the vendor's concept, found on the KJM's own list +1 (vendor-stated +0.5).
- An assessment in Australia's Age Assurance Technology Trial that names the vendor +0.5.
- A confirmed UK DVS register entry for the digital ID route +0.5.
- Cap 4 points. A security incident in `incidents.yml` in the last 24 months that exposed age check data costs 1.

### 6.3 Robustness against circumvention (15%)

Liveness in the age estimation flow (`age_liveness`) +1.5, raised to +2 when a confirmed iBeta, BixeLab or other accredited PAD letter covers the same SDK; injection or virtual camera detection +1; a challenge age or buffer the buyer can set (`age_challenge_age`) +1; document fraud checks on the photo-ID route +0.5.

### 6.4 Privacy and data minimisation (15%)

Returns only an over/under or age-band result to the site (`age_signal_only`) +1; images and documents deleted right after the check, with the period stated (`age_image_retention`) +1; estimation on the user's device (`age_on_device`) +1; a double-blind or zero-knowledge route, or EU blueprint or EUDI wallet support +0.5; a confirmed ISO/IEC 27001 or SOC 2 Type 2 +0.5. The incident rule in 6.2 also applies here only once (whichever criterion it hits first is the one; the scorer applies it in 6.2).

### 6.5 Pricing at volume (10%)

Cheapest published per-check price for an age check (`age_price{per_check, currency, source, checked}`) at 10,000 and 100,000 checks a month: ≤ USD 0.10 → 5, ≤ 0.25 → 4, ≤ 0.50 → 3, ≤ 1.00 → 2, else 1. A published KYC price only (no age price) falls back to the Budget KYC bands, capped at 3. Nothing published: 1.

### 6.6 Integration, appeals and audit evidence (10%)

Self-serve sandbox or free trial +1; web plugin for a common platform (Shopify, WordPress/WooCommerce) or a hosted page with no code +1; SDKs for web, iOS and Android +0.5; an appeal or manual review route for users who fail (`age_appeal`) +1; reports or logs of checks the platform can export (`age_audit_export`) +0.5.

## 7. Expected effect (no data yet, direction only)

- Moves up: specialists with certificates and independent results (Yoti, VerifyMy) and vendors with many methods behind one integration.
- Moves down: KYC suites whose age product is a document check plus a selfie estimate with no age-specific certificate, NIST result or published age price.
- The tie and evidence rules make the top of the ranking depend on what we can open, so the data pass will matter more than the weights.

## 8. What the score cannot measure

Completion rates, the real accuracy on your users, how many children get through in production, and how a regulator will judge your setup. The page keeps a plain line on this next to the table, and a "What to ask before you sign" list: the challenge age and buffer they recommend for your threshold, NIST results for the exact algorithm version you will run, what the site receives and what the vendor keeps, how appeals work, and the completion rate in a pilot on your own traffic.

## 9. New data fields

- Same shape as other capabilities (`status`, `note`, `source`, `checked`), written by `scripts/set-capabilities.py`: `age_step_up`, `age_liveness`, `age_challenge_age`, `age_signal_only`, `age_image_retention`, `age_on_device`, `age_appeal`, `age_audit_export`, `age_double_blind`.
- `capabilities.age_price{ status, per_check, currency, volume, source, checked }`.
- Certifications, standard names for the matrix: "ISO/IEC 27566-1 (ACCS)", "PAS 1296 (ACCS)", "KJM positive assessment", "NIST FATE AEV results", "AATT assessment (Australia)". Existing entries keep their names until the data pass re-checks them.
- Existing keys reused: the eight `age_*` method keys, `injection_attack_detection`, `document_fraud`, `liveness_pad` certificates, `subprocessors`, `iso_27001`, `soc2`, `manual_review`, `sandbox`, `sdks`.
- `category_scores.age-verification{ score, unrounded, breakdown[], methodology: age-1.0, scored }`, written by `scripts/rescore-age.mjs --write`, never by hand.
- Category file `age-verification.yml`: `score_source: category`, `score_label: Age verification score`, `rubric: rubricAge`, `methodology_label: Age Verification 1.0`, `methodology_anchor: '#age-verification'`.

**Candidate pool for the data pass:** the 9 current entries, Yoti and VerifyMy (VerifyMy needs its review moved to the current version), and reviewed vendors with age keys: Didit, Jumio, Socure, Paravision. Named by Google or AI Mode with no review yet: OneID, k-ID (KWS), Realeyes, Regula, AU10TIX, Veratad, AgeChecker.Net, Privately, ID.me, Entrust.

## 10. Self-review of this draft (10 Dec 2026)

| Risk | Answer in this draft |
|---|---|
| Counting methods rewards breadth bought from partners | Partner and add-on methods count half; the cap is reached only with methods run in-house |
| NIST rank as a score would reward the leaderboard of the day | Presence of published results only; NIST tables rank differently by question |
| ACCS ran Australia's trial and certifies vendors; double counting one body | The AATT point is 0.5 and separate from the certificate; both are independent of the vendor |
| Ofcom's list is UK law; the page serves the US and EU too | The seven methods match the methods named by the EU guidelines, Arcom and US state laws; no point depends on a UK-only scheme except the DVS route (0.5) |
| Conversion matters most to buyers and we can't measure it | Out of the score, stated on the page; fallback routing and reusable results are the proxies we can check |
| Gambling buyers search this page | Sent to Identity Verification and eKYC in the ICP and a FAQ line |
| Ofcom fines are against sites with no check | Used only to show the obligation; no weight rests on them |

## 11. Rollout

1. This file. Owner approves ICP, eligibility, criteria and weights.
2. Methodology page: "Age verification" section with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricAge`. Published before any score.
3. Data: rules 2 and 3 for the pool, then the new fields (`scripts/age-data/batch-1.json`), every source opened in the owner's Chrome where a page needs it.
4. `scripts/rescore-age.mjs` writes `reports/rescore-age-1.0.csv`. Owner reviews.
5. One PR: ranking re-ordered, cards, quick answer and FAQ from the records (humanizer, invisible-characters, pre-publish check).

## 12. Open questions for the owner

1. **Weights** as in section 6.
2. **ICP**: gambling and KYC-led buyers sent to Identity Verification (recommended), or kept in.
3. **New reviews before the switch**: which of OneID, k-ID, Realeyes, Regula, AU10TIX, Veratad, AgeChecker.Net, Privately go first, or switch with reviewed providers now and add later (recommended: switch now, then OneID and Regula as the first two reviews, since Google and AI Mode name them for this query).
4. **Fit filter** like Crypto KYC: "No biometrics" (non-biometric methods only) and "Runs on the device". Template change, screenshots and diff first.

## Sources

Opened on 10 Dec 2026 unless stated:
1. Ofcom, Age assurance guidance page (published 23 Feb 2024, updated 27 Jun 2025). https://ofcom.org.uk/online-safety/illegal-and-harmful-content/age-assurance
2. Ofcom, Report on the use of age assurance, 15 Jul 2026 (sections 1 to 5 read; 6 to 8 not yet). https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/information-for-industry/age-assurance-report-2026/report-on-the-use-of-age-assurance.pdf
3. Ofcom, fines: 8579 LLC £1.35M https://www.ofcom.org.uk/online-safety/protecting-children/ofcom-fines-porn-company-1.35-million-for-not-having-age-checks ; AVS Group £1M https://www.ofcom.org.uk/online-safety/protecting-children/ofcom-fines-porn-company-1million-for-not-having-robust-age-checks ; 4chan £450,000 https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/4chan-fined-450000-for-not-protecting-children-from-online-pornography (search results only)
4. NIST, FATE Age Estimation and Verification, results updated 30 Nov 2026. https://pages.nist.gov/frvt/html/frvt_age_estimation.html
5. ISO/IEC 27566-1:2025, published Dec 2025. https://www.iso.org/standard/88143.html (search result)
6. Australian Government, Age Assurance Technology Trial final report, Aug 2025. https://www.infrastructure.gov.au/department/media/publications/age-assurance-technology-trial-final-report (search result)
7. Arcom, technical standard on age verification, 9 Oct 2024; CNIL opinion, 11 Oct 2024. https://cnil.fr/fr/verification-de-lage-en-ligne-la-cnil-rend-son-avis-sur-le-referentiel-de-larcom (search result)
8. Discord, update on a security incident involving third-party customer service, 9 Oct 2025. https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service (search result); TechCrunch, 9 Oct 2025. https://techcrunch.com/2025/10/09/discord-suffers-data-breach-impacting-at-least-70000-users
9. European Commission, Guidelines on the protection of minors under Article 28 DSA, 14 Jul 2025 (cited on the live page, re-open in the data pass).
10. KJM, criteria for age verification systems, in force since 12 May 2022 (cited on the live page, re-open in the data pass).

Live SERP and AI Mode, owner's Chrome, 10 Dec 2026: see `claude/beverified-semantics.md`.
