# eKYC scoring methodology, eKYC 1.0 (2026-11-30)

Status: **approved by the owner on 2026-11-30** (buyer profile, eligibility, criteria, weights and vendor transparency as scored evidence). Published on /methodology/#ekyc on 2026-11-30 (PR #294). Data for the new keys collected 2026-11-30 (`scripts/ekyc-data/batch-1.json`). Scores written to `category_scores.e-kyc` by `scripts/rescore-ekyc.mjs` on 2026-11-30 (report `reports/rescore-ekyc-1.0.csv`); the ranking page still sorts by the v3.1 score until the ranking PR.

Applies to the ranking `/providers/e-kyc/`. The H1 and title stay as they are.

## Why eKYC needs its own rubric

Today the eKYC ranking sorts by the shared v3.1 identity score, so it ranks almost like Identity Verification. The category page draws the line differently: eKYC is the onboarding check a regulated firm runs to meet customer due diligence rules, and the buyer compares what their regulators accept; Identity Verification compares fraud defence and coverage. IDV 1.0 already scores fraud and coverage. eKYC 1.0 scores what an AML-regulated buyer has to defend in front of a supervisor.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

## Buyer profile (ICP)

**Firm:** an obliged entity under AML law that onboards retail customers remotely: bank, e-money or payment institution, investment firm or broker, lender, crypto-asset service provider. **Main markets: EU/EEA and UK.** Firms in markets with their own prescribed route (India V-CIP) are served by `segments`.

**Three typical buyers inside the ICP:**
1. Neobanks, EMIs, PIs and CASPs growing fast. First pain: controls that do not scale with growth (the Monzo and Starling cases below).
2. Banks and brokers moving branch onboarding online. First pain: proving the remote route is as good as in person, eID and qualified signature for contracts, DORA vendor management.
3. UK firms. Same jobs, but UK rules (MLR 2017, JMLSG, the statutory DVS register), not AMLR.

**The buying group is wider than for IDV**, and each voice has its own question:
- MLRO or head of compliance (accountable): will the supervisor accept the route and the file?
- Head of onboarding or product: how many good customers finish?
- CISO or vendor-risk owner: can we register, audit and exit this ICT provider (DORA)?
- DPO: can we lawfully process the face, and do we offer an alternative?

Not the ICP: price-led small teams (Budget KYC), fraud-first buyers without AML duties (Identity Verification).

## Jobs to be done and the evidence behind them

Regulators, official texts and enforcement first (T1); law firms reading them (T2); vendor material only as a pointer. Accessed 30 Nov 2026.

| # | Job | Evidence | What it means for the rubric |
|---|---|---|---|
| 1 | Defend every outsourced check, because the liability stays with us | AMLR Article 18: outsourcing allowed, the obliged entity stays fully liable, must show the supervisor it understands the provider's approach, must assure itself the provider is qualified, and sub-outsourcing providers must apply its policies. UK MLR 2017 reg 39(7): same principle for UK firms. EBA/GL/2022/15 paras 46-49: oversee outsourced providers through reporting, monitoring and sample testing; providers must disclose process changes. DORA (applies since 17 Jan 2025): register of all ICT providers (Art 28(3)), mandatory contract terms (Art 30), exit strategy | New weight on **assurance and oversight**: what the buyer can verify about the vendor before signing (certificates we open, named subprocessors, who really runs liveness, public SLA or status page) |
| 2 | Onboard by a route the regulator accepts, with a fallback | AMLR Art 22(6) names eIDAS means and qualified trust services. AMLA final draft CDD RTS (sent 1 Oct 2026, not adopted): Recital 11, eIDAS means at substantial or high, including EUDI Wallets, "wherever possible"; Art 7, other remote measures case by case, justified. Eurostat: 52% of people in the EU used an eID for online services in 2025, so roughly half need another route. Spain's AEPD (reported Nov 2026): for 1:1 face verification based on consent, a non-biometric alternative using legally recognised eID must be offered | **Accepted routes** stays a top criterion. eID weighs most; NFC, agent video and QES each count as the fallback or contract step |
| 3 | Collect enough CDD data, and act on risk at onboarding | FCA Final Notice, Monzo, 7 Jul 2025, £21.1m: limited CDD information collected to speed up onboarding; implausible addresses accepted; 34,000+ high-risk customers onboarded against a voluntary requirement. Starling, Oct 2024, £29m: similar failings and a breach of a high-risk onboarding cap | **CDD file and lifecycle** rises to 20%: screening, risk scoring or rules that route or block high-risk customers, proof of address, re-KYC, an exportable file |
| 4 | Keep the file current for the supervisor | AMLR Art 26(2): update customer information at least every year for higher-risk customers and every five years for the rest. EBA/GL/2022/15 para 26: time-stamped, secure, readable records of the remote identification | Re-KYC and audit trail in CDD file and lifecycle |
| 5 | Stop forged documents, spoofs and deepfakes | FinCEN FIN-2024-Alert004 (13 Nov 2024): rise in SARs on deepfake identity documents used to get past identity verification. EBA/GL/2022/15: security-feature and tamper checks (paras 33-37), chip data where feasible (para 35), liveness for unattended flows (para 41) | **Fraud defence** 15%: still scored, but the IDV ranking is where fraud depth leads |
| 6 | Test before go-live, then monitor | EBA/GL/2022/15 paras 13-17: test fraud and impersonation risks and run end-to-end tests before go-live, and be able to show the assessment; paras 18-22: ongoing review with triggers such as rising fraud attempts | **Integration and operations**: a self-serve sandbox or trial counts most here; public docs and human review hours stay |
| 7 | Prove the vendor's conformity to an auditor | Implementing Regulation (EU) 2025/1566: ETSI TS 119 461 V2.1.1 is the reference standard for identity proofing by QTSPs. UK: statutory DVS register live since 1 Dec 2025 (48 providers, 57 services applied at launch). FATF Guidance on Digital Identity (2020): use assurance frameworks and certification by expert bodies | Certificates count only when we open the register entry or certificate |

What the evidence says does **not** decide the choice, so it stays out of the score:
- **AI Act high-risk status.** Annex III 1(a) excludes biometric verification whose sole purpose is to confirm a person is who they claim to be. A vendor's "AI Act compliant" claim adds nothing for this use.
- **Country counts.** These buyers need the documents and eIDs of the markets they are licensed in; "180+ countries" is IDV's criterion.
- **Vendor pass rates, accuracy and "conversion uplift" figures.** Not comparable; same rule as IDV 1.0. Signicat's "Battle to Onboard" abandonment surveys are vendor research and Signicat is ranked here: not used.

## Ranking eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. Sells remote identity verification for AML onboarding itself (`capabilities.identity_verification` = `yes` or `add_on`) and names AML or CDD use in its own docs or site.
3. **At least one regulator-recognised route beyond a document photo and selfie**: eID or bank ID, NFC chip reading, or live agent video (`yes` or `add_on`).
4. Generally available. Announced products are listed with their status only.

A provider that fails a rule is left out, not scored low.

## Rules for every criterion

As IDV 1.0: sub-score 1 to 5 in steps of 0.5; evidence level per sub-score; no public data = "Not publicly disclosed", weight shared out over the scored criteria; a register we checked that does not list the provider scores as "not listed"; eKYC score = weighted average rounded to 0.1, stored in `category_scores.e-kyc`; user ratings, payment, affiliate, paid-link and sponsored status never enter. Values are read from the record, never retyped.

## Criteria and weights

| Criterion | Weight | Buyer question | Who asks |
|---|---|---|---|
| Accepted routes | 25% | Can every customer finish by a route our regulator accepts? | MLRO, product |
| Assurance and oversight | 25% | What can we verify about this vendor before we put our liability on it? | MLRO, CISO, DPO |
| CDD file and lifecycle | 20% | Does the flow collect enough, act on risk and keep the file current? | MLRO |
| Fraud defence | 15% | Will it stop forged documents, spoofs and injected video? | Fraud, MLRO |
| Integration and operations | 10% | Can we test it end to end, go live, and get human review? | Product, engineering |
| Pricing | 5% | What will we pay? | Procurement |

Change from the first draft: "Confirmed conformity" becomes "Assurance and oversight" (adds vendor transparency, job 1); CDD file 15 → 20 (job 3); Fraud defence 20 → 15.

### Accepted routes (25%)

Points, sub-score = points + 1, cap 5; `yes` and `add_on` both count:

| Route | Points |
|---|---|
| eID or bank ID: at least one national or bank eID scheme accepted (new key `capabilities.eid`, schemes listed) | +1.5 |
| EUDI Wallet integration live or in a published pilot, or three or more eID schemes | +0.5 |
| NFC chip reading of ePassports or eIDs (`capabilities.nfc`) | +1 |
| Live agent video identification (`capabilities.video_ident`) | +0.5 |
| Qualified electronic signature in the onboarding flow, own or through a named QTSP (new key `capabilities.qes`) | +0.5 |

Database or registry checks are not counted as a route: in the EU they support a document or eID check rather than replace it. They stay in IDV Coverage.

### Assurance and oversight (25%)

Points, sub-score = points + 1, cap 5. Vendor-stated claims earn nothing here; the review shows them as vendor-stated.

| Evidence | Points |
|---|---|
| ETSI TS 119 461 conformity for the identity proofing service, certificate or report from a named body we opened | +1.5 |
| QTSP on the EU Trust List (own or group), or a national scheme on a public register (UK DVS, ANSSI PVID, ACCS ISO/IEC TS 29003) | +1 (a second one +0.5) |
| ISO/IEC 27001 or SOC 2 Type 2, confirmed | +1 |
| Public subprocessor list, and the liveness or face engine is the vendor's own or its supplier is named (keys `capabilities.subprocessors`, `capabilities.biometric_engine`) | +0.5 |
| Public SLA or status page with uptime history (key `capabilities.status_page`) | +0.5 |

Deductions: public regulatory action, disclosed breach or incident in the last 24 months, -1 each, from `incidents.yml` (`counted: false` is not deducted).

Register checks: the EU Trust List (eidas.ec.europa.eu) and the ANSSI catalogue were read through a browser on 2026-11-30; the record stores the date in `what`. The QSCert register lists eIDAS identity proofing component certificates without naming the standard.

### CDD file and lifecycle (20%)

One point each, sub-score = points + 1, cap 5:
- sanctions and PEP screening in the same platform (`capabilities.sanctions_pep`);
- customer risk scoring or rules that route high-risk customers to EDD or block them (`capabilities.risk_scoring`);
- proof of address (`capabilities.proof_of_address`);
- ongoing monitoring or re-KYC: re-verification or document refresh on a schedule or trigger (`capabilities.ongoing_monitoring` or `capabilities.reverification`);
- exportable, time-stamped audit trail or evidence file per customer (`capabilities.audit_trail`).

### Fraud defence (15%)

The IDV 1.0 Fraud defence table unchanged (iBeta letters, +0.5 independent injection test, +0.5 NIST listing, +0.5 DHS RIVR bonus), plus +0.5 for document fraud checks described in the vendor's docs (`capabilities.doc_forensics`). Cap 5.

### Integration and operations (10%)

Points, sub-score = points + 1, cap 5:
- self-serve sandbox or free trial (`integration.sandbox`): +1.5 (EBA end-to-end testing before go-live);
- public API documentation without login (`integration.docs_public`): +1;
- SDKs for web, iOS and Android (`integration.sdks`): +1;
- human review of undecided cases with published hours or turnaround (`capabilities.manual_review`): +1;
- EU data residency or on-premises option (`capabilities.data_residency`, `capabilities.deployment`): +1.

### Pricing (5%)

The v3.1 Pricing table, unchanged (quote-only = 2).

## What the score cannot measure

Pass rate, completion, drop-off, manual review rate, and how a given supervisor will judge a given setup. The page keeps a plain line on this next to the table, plus a short "What to ask before you sign" list built from jobs 1 and 6: who runs the liveness engine, the subprocessor list, audit and exit terms (DORA Art 30), what is in the evidence file, a test plan for the pilot.

## New data fields

- `capabilities.eid{ status, schemes[], wallet: live | pilot | none, note, source, checked }`. `wallet: none` = no live integration or published pilot found; omitted = not checked.
- `capabilities.qes{ status, qtsp, note, source, checked }`.
- `capabilities.subprocessors`, `capabilities.biometric_engine`, `capabilities.status_page`, same shape as other capabilities. Changed on 2026-11-30 from a separate `vendor_transparency{}` block: one shape, one writer (`scripts/set-capabilities.py`). `biometric_engine`: `yes` = own engine (an iBeta or other lab letter in the vendor's own name) or a named supplier, `no` = supplier not named, `not_disclosed` = nothing found.
- `certifications[]`: `program` values `etsi_119461`, `qtsp_eu`, `uk_dvs`, `pvid`, `accs_29003`, `status: confirmed` only after we open the register entry or certificate.
- `category_scores.e-kyc{ score, breakdown[], methodology: ekyc-1.0, scored }`, written by `scripts/rescore-ekyc.mjs --write`, never by hand.
- Category file `e-kyc.yml`: `score_source: category`, `score_label: eKYC score`, `rubric: rubricEkyc`, `methodology_label: eKYC 1.0`, `methodology_anchor: '#ekyc'`.

Data gaps on 30 Nov 2026 in the 10 ranked records, before the data batch: no record holds eID schemes, QES or vendor transparency as structured fields; `audit_trail` and `risk_scoring` are confirmed for Sumsub only; trust framework and QTSP entries in `certifications[]` are partly vendor-stated (IDnow ETSI TS 119 461 and PVID, Fourthline QTSP). Ondato's ranking card already says its liveness comes from an unnamed supplier.

## Rollout

1. This file. Owner approves ICP, eligibility, criteria and weights.
2. Methodology page: "eKYC" section with criteria, weights, buyer profile and date, changelog, `site.json v3.rubricEkyc`. Published before any score.
3. Data: new fields and register checks for every candidate, sources dated (verification-spec).
4. `scripts/rescore-ekyc.mjs` reuses v3.1 and IDV 1.0 functions, writes `reports/rescore-ekyc-1.0.csv`. Owner reviews; manual overrides only with a written reason.
5. One PR: ranking re-ordered, top 10 only, cards and quick answer rewritten from the records (humanizer, invisible-characters, pre-publish check).

## Owner decisions (2026-11-30)

1. ICP: regulated firms in the EU/EEA and the UK. Other markets (India V-CIP and others) only through `segments`.
2. Weights approved as in the revised table.
3. Eligibility rule 3 approved: at least one route beyond a document photo and selfie (eID or bank ID, NFC, or live agent video).
4. Vendor transparency (public subprocessor list, own or named biometric engine, public SLA or status page) counts as scored evidence under Assurance and oversight.

## Sources

Opened 30 Nov 2026 (sources 5, 6 and the AMLR articles re-opened on 30 Nov 2026 after approval; CIR 2025/1566 applies from 19 Aug 2027 per its Article 2):
1. AMLA final draft RTS on CDD under Article 28(1) AMLR, text parsed from the AMLA final report of 30 Sep 2026 (Recitals 8, 11, 27; Articles 6, 7, 27). https://www.springlex.eu/en/packages/aml/rts-cdd-regulation-draft2/
2. Bird & Bird, "Germany: Video identification only as a fallback: EBA is shifting to eIDAS", 2026. https://cm.twobirds.com/en/insights/2026/germany/videoident-nur-noch-als-fallback-die-eba-setzt-auf-eidas
3. EBA, Final Report, Guidelines on the use of remote customer onboarding solutions, EBA/GL/2022/15, 22 Nov 2022 (paras 13-22, 26, 33-43, 46-53). https://prod.finanssivalvonta.fi/contentassets/8c34ef1c85d44d0b9c9cb6d18aaad682/2022_15_en_final-report.pdf
4. ECIJA, "The AEPD has relaxed its criteria regarding the use of biometric data in remote identification processes", 6 Nov 2026. https://www.ecija.com/en/news-and-insights/the-aepd-has-relaxed-its-criteria-regarding-the-use-of-biometric-data-in-remote-identification-processes/

From search results (official pages or law-firm summaries), to open before the methodology page is written:
5. Regulation (EU) 2024/1624 (AMLR), Articles 18 and 26. https://www.springlex.eu/en/packages/aml/amlr-regulation/article-18/ ; https://www.springlex.eu/en/packages/aml/amlr-regulation/article-26/
6. Commission Implementing Regulation (EU) 2025/1566 (ETSI TS 119 461 V2.1.1). https://eur-lex.europa.eu/eli/reg_impl/2025/1566/oj/eng
7. Eurostat, Digital economy and society statistics, households and individuals (52% used eID in 2025). https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/33472.pdf
8. Herbert Smith Freehills Kramer, AML update, 5 Aug 2025 (FCA Final Notice, Monzo). https://www.hsfkramer.com/en_US/notes/fsrandcorpcrime/2025-posts/aml-update-5-aug-2025
9. FinCEN, FIN-2024-Alert004, 13 Nov 2024. https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf
10. BaFin, DORA register of information (DORA applicable since 17 Jan 2025). https://www.bafin.de/ref/19860272
11. UK Money Laundering Regulations 2017, reg 39. https://legislation.gov.uk/uksi/2017/692/regulation/39/2020-10-06?view=plain
12. GOV.UK, DVS measures in the Data Act in force, 1 Dec 2025. https://enablingdigitalidentity.blog.gov.uk/2025/12/01/dvs-measures-in-the-data-act-have-come-into-force/
13. FATF, Guidance on Digital Identity, Mar 2020. https://www.fatf-gafi.org/en/publications/Financialinclusionandnpoissues/Digital-identity-guidance.html
14. EU AI Act Service Desk, Annex III. https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3
15. Regulation of the AMLA standards: Regulation Tomorrow, 1 Oct 2026. https://www.regulationtomorrow.com/2026/10/amla-finalises-key-standards-for-the-private-sector/

Already cited on the live `/providers/e-kyc/` page: BaFin Circular 3/2017 (GW), Regulation (EU) 2024/1183 (eIDAS 2), RBI KYC Directions 2025 (V-CIP), ICAO Doc 9303.
