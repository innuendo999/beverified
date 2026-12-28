# Liveness scoring methodology, Liveness 1.0 (draft, 2026-11-25)

Status: **1.0 approved by the owner on 2026-11-25; revision 1.1 (section 4) proposed on 2026-12-01 after the owner asked for a critique against the buyer's jobs and approved the same day; built on 2026-12-01 (`scripts/rescore-liveness.mjs`, data in `liveness{}`, page with ranking tools)**: one ranking for platforms and specialists together (a separate specialist list later, once more specialists are reviewed), criteria and weights as below, +0.5 recency for a version tested in the last 24 months. Calibration follows the owner's decision on the Travel Rule calibration rule. The ranking switched to the Liveness score on 2026-12-01. Same process as AML for Banks 1.0 and Travel Rule 1.0: buyer profile and jobs, criteria and weights, critique, dry run on all candidates, then the methodology section, then scores.

Applies to the ranking `/providers/liveness-detection/` (rankings.yml key `liveness-detection`). The H1 and title stay as they are. Replaces the shared rubric v3.1 for this ranking only. The ranking stays **top 10 only** (owner, 2026-11-03).

## 1. Buyer profile (ICP)

**Primary buyer:** the fraud, risk or product lead at a business that verifies people remotely and is losing money or regulatory comfort to spoofed selfies: fintechs and neobanks, crypto exchanges, iGaming and other age-restricted services, marketplaces and gig platforms, telecoms, and public services with digital ID programmes.

- **Where:** EU and UK (EBA remote onboarding guidelines, ETSI TS 119 461, UK DIATF), US (NIST SP 800-63A-4 for anyone who follows it), and markets with national digital ID programmes.
- **Who signs off:** the head of fraud or compliance; engineering owns the integration; the DPO checks biometric data handling.
- **Two buying modes, same job:** a team that adds a liveness component to a flow it already runs (often a specialist such as iProov or FaceTec), and a team that buys liveness inside a full identity platform. Both are ranked together; the mode is a fit-check fact, not points.
- **Moments:** onboarding (selfie to document), re-verification and step-up (selfie to enrolled face), account recovery, age checks.

Situations that change the right choice but are not better or worse go into the fit check: hosted or on-premises, mobile only or web too, passive or active capture, liveness alone or a full platform, data region.

## 2. Jobs to be done and pains

| Job | What goes wrong today | Source |
|---|---|---|
| **J1. Stop fakes held up to the camera** (photos, screens, masks) | Lab results exist, but they name one product version and one level; buyers cannot tell how old the tested version is | ISO/IEC 30107-3; iBeta and BixeLab letters |
| **J2. Stop fakes that skip the camera** (virtual cameras, emulators, tampered apps, deepfake streams) | The fastest-growing attack. Entrust reports injection attacks up about 40% year on year and deepfakes in one in five biometric fraud attempts; iProov reports iOS injection attacks up 741% in 2025; Yoti counted 3.2 million injection attacks in 2025. A presentation attack test says nothing about injection | Entrust 2026 Identity Fraud Report (vendor); iProov 2026 Threat Intelligence Report (vendor); Yoti (vendor); NIST SP 800-63A-4 threat table |
| **J3. Let real customers through** | False rejects cost conversions and support tickets; error rates differ across skin tones, ages and devices | Lab letters report BPCER; ISO/IEC 19795-10; FIDO Face Verification tests |
| **J4. Show an auditor that the control is tested** | Regulators and frameworks now ask for tested PAD and injection controls, not vendor statements | EBA/GL/2022/15; NIST SP 800-63A-4 (Jul 2025); CEN/TS 18099 (Oct 2024); ISO/IEC 25456 (in development) |
| **J5. Keep biometric data lawful** | Face data is special category data under GDPR and is regulated by BIPA and similar laws; buyers need retention and deletion controls, consent support and a known data location | GDPR Art. 9; Illinois BIPA |
| **J6. Use the same face again** | Re-verification, step-up and account recovery need a stored face template, 1:1 matching and duplicate checks | Buyer profile |
| **J7. Integrate and know the cost** | Liveness is often bundled; few vendors price it on its own | Buyer profile |

## 3. What a buyer should weigh, and what we can score

| Question | Can public evidence answer it? | Where it goes |
|---|---|---|
| Does it stop presentation attacks, and on which version? | Yes: lab letters name lab, level, version, date | Criterion 1 |
| Does it stop injection attacks and deepfake streams? | Partly: lab IAD letters for a few vendors; documented device and camera integrity checks | Criterion 2 |
| Will genuine users pass, fairly? | Partly: BPCER in lab letters, third-party demographic tests, passive option | Criterion 3 |
| Is it certified beyond a PAD letter? | Yes: FIDO Face Verification, NIST FRTE/FATE listing, DHS RIVR, trust frameworks | Criterion 4 |
| What happens to the face data? | Partly: documented retention and deletion, region or on-premises, consent support, confirmed ISO 27001 or SOC 2 | Criterion 5 |
| Can we reuse the face and integrate easily? | Yes: docs, SDKs, sandbox, re-verification and duplicate checks | Criterion 6 |
| What will it cost? | Partly | Criterion 7 |
| Real attack catch rate in production, conversion rate | No: vendor figures only | Not scored; pilot checklist |
| Hosted or on-premises, mobile or web, liveness alone or platform | Yes, but depends on the buyer | Fit check, no points |

Not scored: vendor accuracy or "99.9%" claims, bounty programmes, number of attacks blocked, analyst badges, awards, customer logos.

## 4. Eligibility, criteria, weights and score (revision 1.1, approved 2026-12-01)

Revision 1.1 follows the owner's critique of 1 Dec 2026: the 1.0 weights put 30% on data, integration and price, which are not liveness quality, so a Level 2 vendor with a low price ranked above Level 3 vendors; the strongest independent tests (DHS RIVR Track 3, FIDO Face Verification) sat in "compliance" for one or two points; recency had cliffs. 1.0 rules stay in git history (commit before this revision).

**Eligibility.** Unchanged: a published BeVerified review, and liveness sold by the provider today as its own product or inside its platform (`capabilities.liveness` yes). A provider that fails is left out, not scored low.

**Whose letter counts.** Unchanged: a lab letter counts at full value only if it names the provider (or its own product) and the version; a named supplier whose SDK is used unchanged counts one step lower; an unnamed supplier's letter does not count.

**One test, several metrics.** A test counts once per metric it reports: a lab letter's attack result goes to PAD and its BPCER to genuine users; RIVR's APCER to PAD and its BPCER to genuine users; a FIDO Face Verification certificate's IAPAR to PAD and its false reject testing to genuine users.

| # | Criterion | 1.0 | 1.1 |
|---|---|---|---|
| 1 | Presentation attack defence (PAD) | 20% | 25% |
| 2 | Injection and deepfake defence (IAD) | 20% | 25% |
| 3 | Genuine users | 15% | 20% |
| 4 | Independent assurance (trust frameworks) | 15% | 10% |
| 5 | Biometric data and security | 10% | 10% |
| 6 | Integration and reuse | 10% | 5% |
| 7 | Pricing transparency | 10% | 5% |

Liveness score = weighted average, rounded to 0.1. Incidents now work as in IDV 1.0 and eKYC 1.0: −1 each on criterion 5 for a disclosed breach, security incident or regulatory action in the last 24 months (`incidents.yml`, `counted: false` excluded). Grades as v3.1. Stored in `category_scores.liveness-detection`. No calibration until the owner decides (deferred 2026-12-01).

### 4.1 Presentation attack defence (25%)

Best of the provider's confirmed evidence:

| Evidence | Sub-score |
|---|---|
| Lab letter Level 3 (iBeta, BixeLab, Ingenium or another NVLAP or ISO/IEC 17025 lab) | 5 |
| Lab letter Level 2, or an unexpired FIDO Face Verification certificate at Level 2 | 4.5 |
| Lab letter Level 1, or an unexpired FIDO Face Verification certificate at Level 1 | 3.5 |
| Liveness sold, no letter that counts | 1.5 |

Then: **age of the tested version** 24 to 36 months −0.5, over 36 months −1 (no bonus for new letters; this replaces the 1.0 cliffs); **DHS RIVR Track 3 APCER threshold met** in its group (active or passive), alias disclosed by the vendor and matched on mdtf.org: +0.5. Cap 5, floor 1.5. Levels belong to each lab's own protocol, not to ISO/IEC 30107-3; the page names the lab next to the level.

### 4.2 Injection and deepfake defence (25%)

Unchanged steps: lab IAD letter opened, High, web and mobile 5; High, one capture type 4.5; Substantial or not stated 4; IAD result announced (lab or independent penetration test), letter not opened 3; technical controls documented (virtual camera, emulator, rooted device, app tampering) 2.5; nothing found 1.5. FIDO Face Verification does not count here until a certificate states injection testing (the IdV Face injection requirement is in the 2026 draft of FIDO's Biometrics Requirements).

### 4.3 Genuine users (20%)

Sub-score = 2 + points, cap 5:

| Evidence | Points |
|---|---|
| BPCER from an independent test is public (lab letter or report, RIVR) | 1 |
| RIVR Track 3 BPCER threshold met in its group | 0.5 |
| FIDO Face Verification certificate (false reject testing) | 1 |
| Third-party demographic results published (FIDO differential performance on the certificate, NIST FRTE demographics, RIVR) | 0.5 |
| Capture on web as well as mobile | 0.5 |
| Documented fallback for undecided users (retry rules, human review) | 0.5 |
| Accessibility conformance stated for the capture flow (WCAG 2.1 or 2.2 AA) | 0.5 |

Passive capture earns no points any more: it is a design choice for the fit check, and RIVR tests active and passive systems separately. The 1.0 −0.5 on PAD for a hidden BPCER is replaced by the first row here (one metric, one criterion).

### 4.4 Independent assurance (10%)

Sub-score = 1.5 + points, cap 5: one trust framework certification of a service that includes the face check, confirmed on the register (UK DIATF, ETSI TS 119 461, Kantara IAL2) 2; a second one 1. FIDO moved to criteria 1 and 3; NIST FRTE (face matching accuracy, not liveness) no longer counts; ISO/IEC 27001 and SOC 2 moved to criterion 5.

### 4.5 Biometric data and security (10%)

Sub-score = 1.5 + points − incidents, cap 5, floor 1: documented retention or customer-set retention plus deletion 1.5; region choice or on-premises 1; consent capture or biometric privacy guidance 0.5; ISO/IEC 27001 or SOC 2 Type II confirmed 1 (vendor-stated 0.5; ISO/IEC 27001:2013 alone 0, invalid since 31 Oct 2025 under IAF MD 26). "Face data never leaves the customer's infrastructure" no longer adds points (it is on-premises, already counted).

### 4.6 Integration and reuse (5%)

Unchanged points: public API docs 1; SDKs for web, iOS and Android 1 (two of three 0.5); self-serve sandbox 1 (on request 0.5); re-verification against an enrolled face 0.5; duplicate face search (1:N) or face blocklist 0.5. Sub-score = 1 + points, cap 5.

### 4.7 Pricing transparency (5%)

Unchanged steps: liveness priced as its own item 5; only inside a bundle 4; some modules priced, liveness not 3; on request or only a dated third-party price 2. Price matters to the buyer, but at 10% it moved Level 2 vendors above Level 3 ones; Budget KYC is the ranking for price.

## 5. What the score cannot measure

How many real attacks a product stops in production, its conversion rate with your users and devices, and whether the tested version is the one you will run. The page keeps a "What to test in a pilot" block: ask for the lab letter of the exact SDK version you will ship; run a red-team test with a virtual camera and an emulator; measure false rejects on your own traffic, split by device and age group; ask where face templates are stored and for how long.

## 6. Critique (2026-11-25) and what changed

| Problem | Change |
|---|---|
| A "1 + points" scale left most providers at 1 where almost nobody has evidence | Steps for every criterion |
| A lab pass says nothing about genuine users if BPCER is hidden | −0.5 on PAD when BPCER is not public |
| Old letters cost almost nothing | Letters older than 36 months count one step lower |
| NIST FATE age estimation was counted as liveness evidence | Removed; only FATE PAD or FRTE count |
| A letter on one SDK says little about the web flow, where most injection happens | Top IAD step needs web and mobile |
| Resellers with a strong supplier scored as if they had nothing | Named supplier with unchanged SDK counts one step lower |
| Trust frameworks cover the whole service, FIDO Face tests the face check | FIDO 2 points, trust frameworks 1 |
| Lab tests cost money and favour large vendors | Kept: untested is a real risk for the buyer; said openly on the page |
| Conversion and friction matter most to many buyers but are not public | Kept at 15% on what is public; the rest goes to the pilot checklist |
| Scores measure evidence of testing, not production performance | Said on the page; pilot checklist |

## 7. Owner decisions (2026-11-25; revision 1.1 approved 2026-12-01)

1. **Buyer profile:** one ranking for platforms and specialists together. Approved. A separate specialist list once Daon, Innovatrics, Paravision and other specialists are reviewed.
2. **Weights:** revised the same day to PAD 20, IAD 20, genuine users 15, compliance evidence 15, data 10, integration 10, pricing 10, with steps instead of additive points (owner approved the mix and the eight changes in section 6).
3. **Recency:** +0.5 for a version tested in the last 24 months. Approved.
4. **Calibration:** same decision as for Travel Rule 1.0 (pending there).
5. **Revision 1.1 (2026-12-01):** approved, with the weights and steps in section 4.
6. **Tie for #10 (2026-12-01):** Persona and Veridas both round to 3.2 and both hold an iBeta Level 2 letter, so the 3 Nov 2026 tie rule also ties. The unrounded score decides: Veridas is #10, Persona #11.
7. **Sponsored slot (2026-12-01):** none on this ranking for now. KYCAID (#23 in the dry run) gets no outside-the-list sponsor slot here, unlike eKYC.
8. **Page additions (2026-12-01):** an evidence coverage bar (share of the score confirmed by a lab or register) and a weight-robustness range (rank when any weight moves 5 points) on each card, and a buyer fit filter (web, native app, on-premises; passive and SDK-only once the new record fields exist). Mockup for approval: https://claude.ai/artifact/2yhEA9z6Pk3EenrMi11GeT. Approved to add the two record fields for the passive and SDK-only filters.
9. **Shortlist and comparison (2026-12-01):** approved on the same mockup: "+ Add to shortlist" on each card (up to 3), a bar with the count, and a side-by-side table (score, rank range, best PAD result, injection, other public tests, share from lab or register results, starting price, web SDK, native SDKs, on-premises). Built from the same records; small script, nothing stored.
10. **Prices on this ranking (2026-12-01):** show the liveness price, not the provider's general "From" figure. Use `price_item` on the ranking entry where the record has a liveness line (Didit: "Passive liveness"); where the general figure is for another product (Yoti: age check), show the record's liveness line or "Quote only".
11. **Calibration:** deferred by the owner on 2026-12-01 (content plan row). Until then no calibration is applied.

## 8. Rollout

1. This file, approved by the owner.
2. Evidence for every candidate (the 10 ranked plus Yoti, iProov, FaceTec, Didit, Ondato and other reviewed providers that sell liveness): `liveness{}` fields with url and date.
3. Dry run and before/after report for the owner.
4. Methodology section `/methodology/#liveness`, `site.json v3.rubricLiveness`, changelog, published before any score.
5. One PR: ranking re-ordered by the Liveness score, cards, quick answer and FAQ rewritten from the records (humanizer, invisible-characters, pre-publish check).

## Sources (accessed 25 Nov 2026)

1. NIST SP 800-63A-4, Identity Proofing and Enrollment (July 2025). https://pages.nist.gov/800-63-4/sp800-63a/security
2. ISO/IEC WD 25456, Biometric data injection attack detection (in development). https://www.iso.org/standard/90473.html
3. Persona, What is CEN/TS 18099 (vendor blog, Jul 2026). https://withpersona.com/blog/what-is-cen-ts-18099-a-guide-to-the-injection-attack-detection-standard
4. Entrust 2026 Identity Fraud Report, press release (vendor research, 18 Nov 2025). https://www.entrust.com/company/newsroom/deepfakes-social-engineering-and-injection-attacks-on-the-rise
5. iProov 2026 Threat Intelligence Report, via The Paypers (vendor research). https://thepaypers.com/fraud-and-fincrime/news/iproovs-2026-threat-intelligence-report-flags-surge-in-ai-driven-identity-attacks
6. Yoti research on injection attacks in 2025, via NHI Mgmt Group (vendor research). https://nhimg.org/articles/deepfake-injection-attacks-are-testing-liveness-controls-in-2025/
7. FIDO Alliance, certified Face Verification products. https://fidoalliance.org/certification/identity-verification/face-verification/fido-certified-identity-verification-products/
8. EBA Guidelines on remote customer onboarding (EBA/GL/2022/15), as cited on the liveness ranking page.
9. iBeta, ISO/IEC 30107-3 PAD confirmation letters. https://www.ibeta.com/iso-30107-3-presentation-attack-detection-confirmation-letters/
