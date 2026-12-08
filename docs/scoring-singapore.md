# Singapore scoring methodology, Singapore 1.0 (2026-12-08)

Status: **approved by the owner on 2026-12-08** (weights as below; proof at MAS-supervised firms stays scored although no provider has it yet; the page waits for the rubric). Published on /methodology/#singapore and `site.json` → `v3.rubricSingapore` with a changelog line. Inputs in each record's `singapore{}` block; scores written to `category_scores.singapore` by `scripts/rescore-singapore.mjs --write` (report `reports/rescore-singapore-1.0.csv`); the ranking uses `score_source: category`.

Applies to the ranking `/providers/singapore/`. H1 and title stay as they are (owner's).

## Why Singapore needs its own rubric

The page went up on the shared v3.1 score (PR #352). That put Shufti Pro first although its Singpass route is the least documented of the three (owner, 2026-12-08: "no, we need a methodology for this country"). In Singapore the deciding question is different from IDV or eKYC: MAS accepts Myinfo as a reliable and independent source, so a firm onboarding Singapore residents wants Singpass first, and a vendor is judged on how real that route is and how it handles the people Myinfo does not cover.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

## Buyer profile (ICP)

**Firm:** a financial institution supervised by MAS that onboards customers remotely: bank or digital bank, major or standard payment institution (including digital payment token services), capital markets services licensee, insurer. Also firms abroad that onboard Singapore residents.

**Buying group:** MLRO or head of compliance (will MAS accept the route and the file), head of onboarding (completion for residents and for foreigners), technology risk and outsourcing owner (Notice 658 / Outsourcing Guidelines, TRM), DPO (PDPA).

Not the ICP: price-led small teams (Budget KYC), fraud-first buyers without AML duties (Identity Verification).

## Jobs to be done and the evidence behind them

Official texts and enforcement first. Accessed 8 Dec 2026.

| # | Job | Evidence | What it means for the rubric |
|---|---|---|---|
| 1 | Onboard residents by the route MAS accepts | MAS digital ID and e-KYC page (last updated 16 Dec 2021): Myinfo and Myinfo business are reliable and independent sources; no extra ID documents and no separate photograph needed where Myinfo is used. Circular AMLD 01/2018 on Myinfo and NFTF CDD | **Singpass and Myinfo route** is the largest criterion (35%), scored on how well the vendor's route is evidenced |
| 2 | Handle customers Myinfo does not cover | Circular AMLD 01/2022 (8 Feb 2022) para 2: for foreigners, passport details are not on Myinfo, so FIs add checks. Paras 3, 9, fn 11: automated liveness is more effective than a manual check against deepfake injection; face match of ID photo to selfie. Para 4, 11: security features, MRZ check digits, database checks | **Fallback for non-Myinfo customers** 20%: confirmed liveness lab letter, NFC chip reading, document checks |
| 3 | Verify corporate customers against a registry | AMLD 01/2022 para 5: verify legal persons against public sources such as company registries; foreign documents not purely over video | **Corporate customers** 10%: Myinfo business or an ACRA registry check |
| 4 | Defend the vendor in an outsourcing and technology risk review | Guidelines on Outsourcing (Banks) and (FIs other than Banks), effective 11 Dec 2024; Notice 658 for banks (due diligence on service providers and sub-contractors, outsourcing register). AMLD 01/2022 para 12, Annex C2: do not rely solely on the vendor's external quality assurance; follow MAS TRM Guidelines. Singpass FAQ: services wholly provided by GovTech are outside the outsourcing guidelines, a vendor in between is not | **Outsourcing and technology risk fit** 15%: Singapore entity or office, Singapore data hosting, public sub-processor list, confirmed security certification, public status page |
| 5 | See the route working at a supervised firm | Same circular: FIs should not rely only on vendor assurance; Annex C1: independent assessment after the first year | **Proof at MAS-supervised firms** 10%: a named client found in the MAS Financial Institutions Directory |
| 6 | Keep risk assessment and monitoring live after onboarding | MAS, 4 Jul 2025: S$27.45m composition penalties on nine FIs in the August 2023 case; failings included customer risk assessment and transaction alert follow-up | **Ongoing CDD** 5%: risk scoring, ongoing screening, re-verification |
| 7 | Run a pilot and know the cost | Annex C1: assess effectiveness before go-live | **Pricing and integration** 5%: published price, trial or sandbox, public docs |

Not scored: vendor pass rates and conversion figures; country counts; "MAS compliant" or "MAS approved" claims (MAS does not approve vendors); awards.

## Eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. Singpass or Myinfo verification described in the vendor's own docs or on its own site (owner, 2026-12-08). Early access counts.

A provider that fails is left out, not scored low.

## Criteria and scale (0 to 5)

**1. Singpass and Myinfo route, 35%**
- 5: in the vendor's developer docs or API reference as a live check
- 4: dated release or docs page saying it is live, with the vendor's approval statement (aggregator) or client-side approval explained
- 3: approval stated, but early access or by request only
- 2: described on marketing pages only, no docs, release or approval statement
- +0.5 (cap 5): Myinfo business documented

**2. Fallback for non-Myinfo customers, 20%**: iBeta ISO/IEC 30107-3 letter confirmed (Level 2 = 2, Level 3 = 2.5); NFC chip reading 1.5; document authenticity checks documented (`capabilities.doc_forensics`) 1. Cap 5.

**3. Corporate customers, 10%**: Myinfo business 5; ACRA registry check documented 4; ACRA documents collected only 2; nothing 0.

**4. Outsourcing and technology risk fit, 15%**: Singapore entity or office 1; Singapore data hosting 1.5; public sub-processor list 1; confirmed ISO/IEC 27001 or SOC 2 report 1; public status page 0.5.

**5. Proof at MAS-supervised firms, 10%**: named client found in the MAS Financial Institutions Directory using the Singpass route 5; using the vendor for any onboarding 3; none 0.

**6. Ongoing CDD, 5%**: risk scoring 2, ongoing screening 2, re-verification 1.

**7. Pricing and integration, 5%**: published entry price 2, trial or sandbox 1.5, public developer docs 1.5.

Score = weighted sum, one decimal; ties broken by criterion 1, then unrounded score.

## Scores, 8 Dec 2026 (Singapore 1.0)

| Rank | Provider | Route 35 | Fallback 20 | Corporate 10 | Outsourcing 15 | MAS 10 | CDD 5 | Pricing 5 | Score | Overall v3.1 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Sumsub | 5 | 5 | 0 | 4 | 0 | 5 | 5 | 3.9 | 4.8 |
| 2 | Shufti Pro | 2.5 | 5 | 5 | 2.5 | 0 | 3 | 5 | 3.2 | 4.9 |
| 3 | Persona | 3 | 4.5 | 0 | 2.5 | 0 | 3 | 3.5 | 2.7 | 4.0 |

Correction the same evening: Shufti's Singapore page, read in full in Chrome, states Myinfo business and a live ACRA check per UEN (WebFetch had returned only part of the page), so its corporate score went 2 → 5 and its route got the +0.5 Myinfo business bonus (2.7 → 3.2, #3 → #2). Before the rubric: Shufti Pro, Sumsub, Persona (v3.1 order in the first draft of PR #352, never published).

What would move the order: Shufti Pro documenting its Singpass route in developer docs (+0.35 per route level), Persona leaving early access with docs (up to +0.7), any provider naming a client we find in the MAS Financial Institutions Directory (+0.3 to +0.5), a Singapore registry check for Sumsub or Persona (+0.4).
