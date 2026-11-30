# eKYC scoring methodology, eKYC 1.0 (proposal, 2026-11-30)

Status: **proposal for owner review. No site change.** Buyer profile, eligibility, criteria and weights below need the owner's approval before anything goes on /methodology/ or any provider gets an eKYC score.

Applies to the ranking `/providers/e-kyc/`. The H1 and title stay as they are.

## Why eKYC needs its own rubric

Today the eKYC ranking sorts by the shared v3.1 identity score, so it ranks almost the same way as Identity Verification. The category page itself draws the line differently: eKYC is the onboarding check a regulated firm runs to meet customer due diligence rules, and the buyer compares what their regulators accept (eIDs, video ident, NFC), while Identity Verification compares fraud defence and coverage (explainer on `/providers/e-kyc/`, section "eKYC and identity verification"). IDV 1.0 already scores fraud and coverage. eKYC 1.0 scores the routes a regulator accepts, confirmed conformity, and the AML file the check leaves behind.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

## Buyer profile (ICP), proposed

MLRO or head of compliance, with product as the second voice, at a firm under AML law that onboards retail customers remotely: banks, e-money and payment institutions, investment firms and brokers, lenders, crypto-asset service providers. **Main markets: EU/EEA and UK**, where AMLR, AMLA standards and eIDAS 2 decide which remote routes count. Firms in markets with their own prescribed route (India V-CIP) are served by `segments`, not by the weights. Small teams that buy on price go to Budget KYC; fraud-first buyers outside AML duties go to Identity Verification.

## Jobs to be done and the evidence behind them

Regulators and official texts first. Accessed 30 Nov 2026 unless the date is given.

| Job | Evidence | How the rubric answers it |
|---|---|---|
| Onboard by a route my regulator accepts, in every market I'm licensed in | AMLR (Regulation (EU) 2024/1624) applies from 10 Jul 2027; Article 22(6) names eIDAS electronic identification means and qualified trust services. AMLA final draft RTS on CDD (sent to the Commission 1 Oct 2026, not yet adopted): Recital 11 says eIDAS means at substantial or high level, including EUDI Wallets, should be used wherever possible; Article 7 allows alternative remote measures only case by case, justified, and meeting minimum quality and security requirements; Article 27 covers eID means and qualified trust services | Accepted routes (25%), with eID and EUDI Wallet acceptance weighted highest |
| Keep a fallback when the customer has no usable eID | Same RTS: alternatives stay lawful where eID cannot be used. Germany: video ident under BaFin Circular 3/2017 (GW); a draft ordinance (GwVideoIdentV) is still debated in 2026 lobby filings. Bird & Bird (2026) reads the EBA draft as video ident becoming a fallback where no eIDAS solution is available | NFC, agent video and document checks each still earn a point under Accepted routes |
| Prove conformity to an auditor, not just claim it | Implementing Regulation (EU) 2025/1566 makes ETSI TS 119 461 V2.1.1 the reference standard for identity proofing by qualified trust service providers (compliance date in the EU 19 Aug 2027 per EFTA). France certifies remote identity verification as PVID (ANSSI). UK lists certified services on the DVS register. The RTS let firms show remote solutions meet the minimum requirements by following recognised European or international standards (Recital 11) | Confirmed conformity (25%): points only for entries we open on a public register or certificate |
| Stop forged documents and spoofed faces in a remote flow | EBA Guidelines on remote customer onboarding (EBA/GL/2022/15, in force 2 Oct 2023): document authenticity, chip reading where the device allows, liveness. RTS Recital 8: documents checked for forgery and tampering | Fraud defence (20%), the IDV 1.0 table, lower weight than in IDV |
| Run the rest of CDD in the same flow and keep the file | AMLR CDD covers sanctions and PEP checks, ongoing monitoring and record keeping; the RTS add PEP family and close associates. EBA GL/2022/15 asks for records of the remote process | AML file and lifecycle (15%): screening, ongoing monitoring, re-KYC, exportable audit trail, case review |
| Go live and keep good customers moving | No independent public data on completion or drop-off per vendor. Signicat's "Battle to Onboard" surveys (vendor, and Signicat is ranked here) are not used | Integration and operations (10%) scores what is public: docs, SDKs, sandbox, human review hours, EU data residency. Pass and completion rates stay outside, as in IDV 1.0 |
| Know the cost | Mid-market and enterprise buyers mostly get quotes | Pricing (5%), v3.1 table. Price-led buyers are served by Budget KYC |

## Ranking eligibility, proposed

All must hold, each stored with a source and a date:

1. Published BeVerified review, scored on v3.1.
2. The provider sells remote identity verification for AML onboarding itself (`capabilities.identity_verification` = `yes` or `add_on`) and names AML or CDD use in its own docs or site.
3. **At least one regulator-recognised route beyond a document photo and selfie**: eID or bank ID, NFC chip reading, or live agent video (`yes` or `add_on`). A provider without any of them is an IDV vendor, not an eKYC one.
4. Generally available. Announced products are listed with their status only.

A provider that fails a rule is left out, not scored low.

## Rules for every criterion

As IDV 1.0: sub-score 1 to 5 in steps of 0.5; evidence level per sub-score; no public data = "Not publicly disclosed", weight shared out over the scored criteria; a register we checked that does not list the provider scores as "not listed"; eKYC score = weighted average rounded to 0.1, stored in `category_scores.e-kyc`; user ratings, payment, affiliate, paid-link and sponsored status never enter. Values are read from the record, never retyped.

## Criteria and weights, proposed

| Criterion | Weight | Buyer question |
|---|---|---|
| Accepted routes | 25% | Can every customer finish by a route our regulator accepts? |
| Confirmed conformity | 25% | Can we show an auditor a certificate, not a claim? |
| Fraud defence | 20% | Will it stop forged documents, spoofs and injected video? |
| AML file and lifecycle | 15% | Does the same flow screen, monitor, re-check and keep the record? |
| Integration and operations | 10% | How fast can we go live, and who looks at the cases the machine cannot decide? |
| Pricing | 5% | What will we pay? |

### Accepted routes (25%)

Points, sub-score = points + 1, cap 5:

| Route | Points |
|---|---|
| eID or bank ID: at least one national or bank eID scheme accepted (new key `capabilities.eid`, note lists the schemes) | +1 |
| Three or more eID schemes, or an EUDI Wallet integration live or in a published pilot | +0.5 |
| NFC chip reading of ePassports or eIDs (`capabilities.nfc`) | +1 |
| Live agent video identification (`capabilities.video_ident`) | +1 |
| Qualified electronic signature in the onboarding flow, own or through a named QTSP (new key `capabilities.qes`) | +0.5 |

`yes` and `add_on` both count. Database or registry checks are not counted as a route here: in the EU they support a document or eID check rather than replace it. They stay in IDV Coverage.

### Confirmed conformity (25%)

Points, sub-score = points + 1, cap 5. Only entries we open count; vendor-stated claims earn nothing here and the review shows them as vendor-stated.

| Evidence | Points |
|---|---|
| ETSI TS 119 461 conformity for the identity proofing service, certificate or conformity assessment report from a named body | +1.5 |
| Qualified trust service provider on the EU Trust List (own, or the provider's group) | +1 |
| National remote identity scheme on a public register: UK DVS register, ANSSI PVID, ACCS ISO/IEC TS 29003 | +1 (a second one +0.5) |
| ISO/IEC 27001 or SOC 2 Type 2, confirmed | +1 |

Deductions: public regulatory action, disclosed breach or incident in the last 24 months, -1 each, from `incidents.yml` (`counted: false` is not deducted).

Open risk: the EU Trust List browser and the ANSSI list may not be readable by our tools. Where they are not, the owner checks in a browser and the record stores the date and a screenshot reference.

### Fraud defence (20%)

The IDV 1.0 Fraud defence table unchanged (iBeta letters, +0.5 independent injection test, +0.5 NIST listing, +0.5 DHS RIVR bonus), plus document forensics moved here from IDV Coverage:
- +0.5 document fraud checks described in the vendor's docs (`capabilities.doc_forensics`).

Cap 5.

### AML file and lifecycle (15%)

One point each, sub-score = points + 1, cap 5:
- sanctions and PEP screening in the same platform (`capabilities.sanctions_pep`);
- ongoing monitoring of onboarded customers (`capabilities.ongoing_monitoring`);
- re-KYC: re-verification or periodic document refresh (`capabilities.reverification`);
- exportable audit trail or evidence file per customer (`capabilities.audit_trail`).

### Integration and operations (10%)

IDV 1.0 Integration and user flow (public docs, SDKs, sandbox, no-code or hosted flow, human review with published hours), with one swap: **EU data residency or on-premises option** (`capabilities.data_residency`, `capabilities.deployment`) replaces the no-code point, because for these buyers where the file is stored is an audit question.

### Pricing (5%)

The v3.1 Pricing table, unchanged (quote-only = 2).

## What the score cannot measure

Pass rate, completion time, drop-off, manual review rate and how a given national regulator will judge a given setup. The page keeps a plain line on this next to the table, and the "Best pick by use case" block keeps the market-specific picks (DACH video ident, Nordic and Baltic eIDs, UK, India V-CIP).

## New data fields

- `capabilities.eid{ status, schemes[], wallet: live | pilot | none, note, source, checked }`.
- `capabilities.qes{ status, qtsp, note, source, checked }`.
- `certifications[]`: `program` values `etsi_119461`, `qtsp_eu`, `uk_dvs`, `pvid`, `accs_29003`, with `status: confirmed` only after we open the register entry or certificate.
- `category_scores.e-kyc{ score, breakdown[], methodology: ekyc-1.0, scored }`, written by `scripts/rescore-ekyc.mjs --write`, never by hand.
- Category file `e-kyc.yml`: `score_source: category`, `score_label: eKYC score`, `rubric: rubricEkyc`, `methodology_label: eKYC 1.0`, `methodology_anchor: '#ekyc'`.

Data gaps found on 30 Nov 2026 in the 10 ranked records plus ComplyCube, Persona and ADVANCE.AI: no record has eID schemes or QES as structured fields; `audit_trail` is confirmed for Sumsub only; trust framework and QTSP entries exist in `certifications[]` but several are vendor-stated (IDnow ETSI TS 119 461 and PVID, Fourthline QTSP).

## Rollout

1. This file. Owner approves ICP, eligibility, criteria and weights.
2. Methodology page: "eKYC" section with criteria, weights, buyer profile and date, changelog entry, `site.json v3.rubricEkyc`. Published before any score.
3. Data: `eid`, `qes`, `audit_trail` and register checks for every candidate, sources dated (verification-spec).
4. `scripts/rescore-ekyc.mjs` reuses the v3.1 and IDV 1.0 functions, writes `reports/rescore-ekyc-1.0.csv` (old rank, new rank, eKYC score, sub-scores, eligibility reason). Owner reviews; manual overrides only with a written reason.
5. One PR: ranking re-ordered, top 10 only, cards and quick answer rewritten from the records (humanizer, invisible-characters, pre-publish check).

## Questions for the owner

1. ICP: EU/EEA and UK regulated firms, other markets through `segments` (proposed), or a global profile?
2. Weights as in the table?
3. Eligibility rule 3 (at least one route beyond document and selfie)?
4. Video ident still earns a full point although the AMLA draft makes it a fallback (proposed: yes, a fallback route is what keeps customers without eID)?

## Sources

Opened 30 Nov 2026:
1. AMLA final draft RTS on CDD under Article 28(1) AMLR, text parsed from the AMLA final report of 30 Sep 2026 (Recitals 8, 11, 27; Articles 6, 7, 27). https://www.springlex.eu/en/packages/aml/rts-cdd-regulation-draft2/
2. Bird & Bird, "Germany: Video identification only as a fallback: EBA is shifting to eIDAS", 2026. https://cm.twobirds.com/en/insights/2026/germany/videoident-nur-noch-als-fallback-die-eba-setzt-auf-eidas

From search results, to open before the methodology page is written:
3. Regulation (EU) 2024/1624 (AMLR). https://eur-lex.europa.eu/eli/reg/2024/1624/oj
4. Commission Implementing Regulation (EU) 2025/1566 of 29 July 2025, reference standard ETSI TS 119 461 V2.1.1. https://eur-lex.europa.eu/eli/reg_impl/2025/1566/oj/eng ; compliance date: https://www.efta.int/node/303846
5. AMLA final draft RTS announcement, 1 Oct 2026 (Regulation Tomorrow summary). https://www.regulationtomorrow.com/2026/10/amla-finalises-key-standards-for-the-private-sector/
6. EBA, Guidelines on the use of remote customer onboarding solutions, EBA/GL/2022/15. https://www.eba.europa.eu/publications-and-media/press-releases/eba-publishes-guidelines-remote-customer-onboarding
7. German draft ordinance GwVideoIdentV, Bundestag lobby register filings 2026 (example). https://www.lobbyregister.bundestag.de/media/d1/6a/820244/Lobbyregister-Regelungsvorhaben-Detailansicht-RV0001434-2026-07-27_10-31-56.pdf

Already cited on the live `/providers/e-kyc/` page: BaFin Circular 3/2017 (GW), Regulation (EU) 2024/1183 (eIDAS 2), RBI KYC Directions 2025 (V-CIP), ICAO Doc 9303.
