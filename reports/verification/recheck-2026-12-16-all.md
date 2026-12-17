# Re-check of every provider in the queue: 2026-12-16

The owner asked to go through every provider dated October the same day and to apply scores later. Read in the owner's Chrome on the vendors' live pages. Batches 1 and 2 have their own reports.

## Depth

| Depth | Providers |
|---|---|
| Full: product, pricing, security and docs pages | Napier, RelyComply, AMLRanger, TRP, KYC Hub, AML Watcher, Complead, Sanction Scanner, Verified, ComplyAdvantage |
| Main pages: home, product pages found from the menu, pricing or contact, searched for the facts our scores use | KYC360, MemberCheck, HorusCheck, Sardine, Castellum.AI, Unit21, IDMERIT, Fourthline, Veridas, Paravision, Zyphe, VerifyVASP, 21 Analytics, Quantexa, NICE Actimize, Feedzai, Enigma, FullCircl, Strise, Signzy, SmartSearch, NameScan, Regula, GBG, Hawk AI, IDnow, Trulioo, Incode, Advance.AI |
| Full, batch 5: home, product, security, AML or KYB, pricing pages, plus G2, Trustpilot, Capterra or Gartner ratings | Veriff, KYCAID, AU10TIX, Shufti Pro, Persona, ComplyCube, iDenfy, Signicat, Onfido (Entrust) |

Certificates, registers, review sites and press were not re-opened for the second group. Each record's `verification_notes` says what was read.

## Wrong or out of date on the site until now (batches 3 and 4)

- MemberCheck: we said it publishes no hosting region. It names four (Australia, Germany, Indonesia, Gulf).
- Advance.AI: we said it publishes no coverage figures. It claims 200+ countries, and our own data already had that. Its pricing page is gone.
- iDenfy: add-on prices are now on the pricing page, not only in the ROI calculator.
- Feedzai: $9T in payments a year is now $19T (company figure).
- Regula: 16,500+ templates is now 17,000+. Sardine: 300+ customers is now 500+. Incode: 7B+ checks is now 10B+.
- KYC360: now documents name thresholds, birth date and ID matching, relatives and the UK list.
- Hawk AI: direct FinCEN filing with four-eyes approval, on-premises option, two new agents.
- Veridas: announced ISO/IEC 19989-3 Level High on 16 December 2026. The certificate is not published, so it is vendor-stated.

## Batch 5: what changed

- Shufti Pro: the AML page now documents its screening in detail: OFAC, HMT/OFSI, EU, UN, DFAT and SECO named, data refreshed every 15 minutes, four PEP tiers, matching rules. ISO/IEC 27001 now names Insight Assurance as certifier. The site describes basic Cyber Essentials 3.2, not Plus.
- iDenfy: declaration of conformity for remote identity proofing opened (EZU, ETSI TS 119 461, valid to 26 Sep 2027). 16,000+ documents, was 3,500+. Transaction monitoring launched 11 Dec 2026. Two different ISO/IEC 27001 certificates are still cited.
- Signicat: 25,000+ customers in 45+ countries, was 21,000+. New CEO. Services were assessed by five certification bodies after eight acquisitions.
- AU10TIX: airport and border-control roots now stated by the vendor. The fraud prevention total was removed from the features.
- Onfido (Entrust): ETSI TS 119 461 version differs between the product page (v2.1.1) and the documentation (v1.1.1).
- KYCAID: the screening page states daily monitoring but names no lists. Its liveness page explains injection attacks and says they need separate detection.
- Veriff and Persona: no change in prices or coverage. Veriff's KYB sign-up still describes a limited access program.
- ComplyCube: no change. The Capterra rating was not visible and keeps its October date.

## Score writers

Eleven `rescore-*.mjs` writers could drop the shared `category_scores` key and orphan the other scores when one block was rewritten. `scripts/lib/score-blocks.mjs` now moves the key out of the generated block and refuses a write that changes another category. Tested by running every writer in a copy of the repository.

Scores: dry runs only, nothing written. The table is with the owner for approval.

## Second pass, 16 Dec 2026 (certificates, registers and the remaining providers)

Registers read in the browser: Kantara trust status list and the KJM list (17 pages); BSI client directory and public trust centres for single certificates.

- Kantara IAL2 in good standing: AU10TIX, Onfido (Entrust), Jumio, LexisNexis, Persona, Socure. Incode shows "Awaiting Submission" and stays vendor-stated.
- KJM list: AU10TIX, ComplyCube, GBG, IDnow, Incode, Jumio, Ondato, Onfido, Persona, SEON, Shufti Pro, Sumsub, Trulioo, Veriff, VerifyMy, Yoti.
- ISO/IEC 27001 now confirmed: GBG, Trulioo, SmartSearch, ADVANCE.AI (BSI), Regula, Incode, Quantexa, Veridas.
- Removed: Socure "NIST PAD Level 2", Quantexa ISO 22301 and IRAP (no source names them today).
- Yoti removed its public price page; prices are now "not published".
- Sumsub: ongoing AML monitoring on Compliance costs $0.08 per check on top of the plan, seen on the live page.
- Middesk covers 65+ countries; Plaid was valued at $8B in February 2026; LexisNexis has public docs for RiskNarrative.
- HyperVerge: current API docs need a sign-in, so public docs are now "partial".

The owner approved the new scores at 18:46 on 16 Dec 2026; they are written in the same pull request. WIDTH stays in the Travel Rule ranking (owner).

## Deep pass, 16 and 17 Dec 2026 (eight records with the oldest sources)

FullCircl, GBG, Zyphe, Enigma, Signzy, NameScan, NICE Actimize, Paravision: October sources opened again, empty fields filled from docs, help pages and brochures. Data batches: `scripts/data/deep-2026-12-1*.json`.

- Corrected: FullCircl only captures company documents and does not analyse them; Enigma has no webhooks and no ownership shares; NameScan is run by Member Check Pty Limited.
- Paravision: NIST FRTE 1:1 ranks read in the browser on 17 Dec, unchanged.
- Not opened: Signzy sources 6, 8, 10, 12; GBG sources 4, 11, 15; NICE Actimize on Business Wire, Fintech Futures and Capterra Ireland; the ABR register for NameScan; PitchBook, Dealroom, Preqin and Capterra for Zyphe. Several PDFs and Signzy pages were read through a page reader, partly from stored copies.
- Scores of this pass: see the end of the report.

## Deep pass, second group, 17 Dec 2026 (records with the most empty fields)

HorusCheck, KYCAID, AMLRanger, AU10TIX, Experian CrossCore, Veriff. Unknown fields after the pass are far fewer; what stays empty was searched for and not found.

- **New incident:** AU10TIX confirmed unauthorised access to identity verification data (found 25 Nov 2026, update of 5 Dec 2026). Read in the browser with the Security.NL report on Saxo. Added to the tracker as `au10tix-2026-11`, counted under the 24-month rule. FXCM reported a similar exposure without naming its provider and is not linked.
- KYCAID (paid link partner): its main claims were read again in the browser by the editor's session. PEP tiers and case management were set back to "not disclosed". The old con on a smaller watchlist database had no source and was replaced.
- Experian: scope is CrossCore and what Experian says runs through it. The KYB API, Transaction Forensics and Ascend Fraud Sandbox are not counted.
- AMLRanger: one screening uses one credit; unused credits expire.
- Not read: Capterra pages with a bot check; a few Experian PDFs came from stored copies.
- Scores of both groups were approved by the owner on 17 Dec 2026 at 12:16 and are written in the same pull request. Paravision waits for a liveness rescore after 28 Dec 2026, when its iBeta letter passes 36 months.

## Deep pass, third group, 17 Dec 2026 (Travel Rule tools, age checks and AML)

VerifyVASP, 21 Analytics, CryptoSwift, VerifyMy, AML Watcher, Verified. Site pages, help centres and developer docs read in the browser. Data batch: `scripts/data/deep-2026-12-17-5.json`.

- **Corrected:** VerifyVASP's API docs are public (our record said they show only an overview), and Sygna members can be reached from its integration since 4 November 2026. Verified's adverse media and company monitoring are paid extras, off by default. 21 Analytics' audit logs need the Enterprise tier.
- VerifyMy's policy still allows images to be kept for up to 28 days, while its new product pages say they are deleted after the check.
- AML Watcher has a new wallet risk product (Blockchain Intelligence, 18 networks).
- CryptoSwift's network page lists BeVerified among its ecosystem partners. No effect on the score.
- Not opened: docs.verified.eu (outage at its docs host on the day), CryptoSwift's compliance package (ZIP), VerifyVASP's SOC 2 report.
- `rescore-travel-rule.mjs` ordered providers by the score before the incident deduction. It now uses the score after it. No published order changes.
- Written on 17 Dec 2026 (owner): Verified 4.5 to 3.9 on the v3.1 AML rubric, with an AML score of 3.8 (#12 of 18); VerifyMy 4.4 to 3.1 on v3.1; CryptoSwift Travel Rule 3.8 to 3.9.
- VerifyVASP Travel Rule 2.8 to 3.1, approved and written on 17 Dec 2026, no change in order.

## Deep pass, fourth group, 17 Dec 2026 (identity, KYB and bank AML)

ADVANCE.AI, Fourthline, LexisNexis, Mitek, Middesk, Prove, iProov, Abrigo, IDMERIT. Product pages and open developer docs read in the browser. Data batch: `scripts/data/deep-2026-12-17-7.json`.

- **Corrected:** Fourthline does describe injection detection, document tampering checks, human review by its own agents, re-verification and a self-service trial (our record said it did not). Its merger FAQ still spoke of a signed agreement; the deal closed on 3 November 2026. Two ADVANCE.AI cons repeated each other.
- ADVANCE.AI checks merchants against Mastercard MATCH and two Visa lists, reviews websites and lets a verified profile be reused. Its pages disagree on ID templates (15,000+ and 5,000+).
- Abrigo sells a separate payment fraud product (check, wire, ACH). It now has the fraud fields.
- iProov: public sector data stays in the UK and EEA and the customer cannot choose the location.
- Not read: Prove developer docs, which now need a Prove account (free sign-up with a company email).
- IDMERIT was read live in the browser on a second try. Device fingerprinting, proxy detection and an email, phone and IP risk score were missing from our record; its own pages say no human review.
- Not added: SOC 2 Type II for Fourthline, because the page that claims it still holds placeholder text.

Approved by the owner on 17 Dec 2026 and written:

| Provider | Score | Now | Would be | Effect on ranking |
|---|---|---|---|---|
| Fourthline | Overall | 2.9 | 3.1 | |
| Fourthline | E-KYC | 3.3 | 3.6 | enters the top 10 at #10, Veriff (3.4) drops out |
| Fourthline | Identity verification | 2.6 | 3.0 | not in the top 10 |
| Fourthline | Liveness | 2.0 | 2.1 | none |
| ADVANCE.AI | Overall | 3.6 | 3.8 | |
| ADVANCE.AI | KYB | 2.6 | 3.1 | would pass Trulioo for #10 (3.112 against 3.05) |
| Abrigo | Overall | 2.6 | 2.9 | |
| Abrigo | Fraud | none | 2.6 | joins the list, which shows every provider that qualifies |

LexisNexis, Mitek, Middesk, Prove, iProov and IDMERIT do not change.
