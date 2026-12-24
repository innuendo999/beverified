# Brazil scoring methodology, Brazil 1.0

Status: weights, eligibility and calibration approved by the owner (14 and 15 Dec 2026). Methodology section `/methodology/#brazil`, rubric `site.json` → `v3.rubricBrazil`. Dry run of 24 Dec 2026: `reports/rescore-brazil-1.0-dry-run.md`. No score is written to a record until the owner approves the final order; the ranking page changes after the SEO test `2026-12-quick-answer-ai` is read (about 20 Jan 2027), because `/providers/brazil/` is one of its test pages.

Applies to the ranking `/providers/brazil/`. H1 and title stay as they are (owner's).

## Why Brazil needs its own rubric

The Brazil ranking sorts on the shared v3.1 score. In Brazil the deciding question is narrower: can the vendor check a CPF against Receita Federal data and tie the person to it, and does it cover the people that check misses. On v3.1 a provider can rank in Brazil with no documented CPF database check. The evidence pass of 15 and 24 Dec 2026 found 14 reviewed providers that meet the CPF rule below; the live ranking shows three of them (Sumsub, KYCAID, Trulioo).

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

## Buyer profile (ICP)

**Firm:** a business that onboards Brazilian residents remotely and has a KYC duty: a bank or payment institution supervised by the Banco Central do Brasil, a fintech, broker or crypto firm, a marketplace that pays out to Brazilian sellers, and foreign firms entering Brazil.

**Not in the ICP: betting operators.** Medida Provisória nº 1.394 of 25 Sep 2026 banned fixed-odds betting in Brazil (sites offline from 6 Oct 2026). The MP is in force; Congress has until 4 Mar 2027 to convert it (status "aguardando instalação da comissão" on 14 Dec 2026). The betting rules of Portaria SPA/MF 1.231/2024 (repeat facial recognition, self-exclusion lists) are therefore not scored. Re-check after 4 Mar 2027.

**Buying group:** compliance officer (PLD/FT: will the file hold up), head of onboarding (completion for people with and without a licence photo on file), DPO (LGPD), engineering (API, sandbox).

Also not the ICP: price-led small teams (Budget KYC), global buyers who need many countries (Identity Verification).

## Jobs to be done and the evidence behind them

Primary texts, opened on the official page or PDF on 14 Dec 2026.

| # | Job | Evidence | What it means for the rubric |
|---|---|---|---|
| 1 | Identify each person by CPF and check the record | Circular BCB 3.978/2020 art. 16: verify and validate identity, § 1 checks against public and private databases, § 2 minimum = full name and CPF; art. 23: no relationship before identification and qualification. IN RFB 2.172/2024 art. 2: six CPF statuses, incl. Suspensa and Titular Falecido for deaths (as amended by IN 2.236/2024 and IN 2.354/2026) | **CPF check fields** 25% |
| 2 | Show that the person in front of the camera owns the CPF | Circular 3.978 art. 16 caput: identity must be validated, not only collected. Serpro Datavalid (gov.br service page): face or fingerprints compared with the CNH base, similarity index and band. Datavalid's base is the CNH, so people without a licence photo on file and foreigners with a CPF need another route | **Proof of ownership** 30%: government-record face match, else a confirmed liveness lab letter plus Brazilian document checks |
| 3 | Identify business customers | Circular 3.978 art. 16 § 2 II: company name and CNPJ; IN RFB 2.119/2022 art. 9: five CNPJ statuses; alphanumeric CNPJ from July 2026 (Receita Q&A) | **Business customers** 15% |
| 4 | Screen against Brazilian lists | CGU publishes the PEP list on the Portal da Transparência (download page "PEP") | **Brazilian lists** 10% |
| 5 | Run a pilot and know the cost | | **Pricing and integration** 10% |
| 6 | Keep personal data and the vendor under control | LGPD (Lei 13.709/2018) applies to the buyer as controller and to the vendor as processor | **Vendor oversight** 10% |

Not scored: vendor pass rates, conversion or fraud-catch figures; "approved by the Central Bank" claims (the Central Bank does not approve KYC vendors); data hosting in Brazil (no rule found that requires it); country counts; awards.

## Eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. A live CPF check described in the vendor's own docs or on its own site that either names a government source (Receita Federal, Serpro or a "government database") or returns the CPF status. Plain support for Brazilian documents is not enough, and a check marked as planned or in integration does not count.

Why not "names Receita Federal": that wording would remove vendors whose docs return the CPF status but label the source only as "Government". Naming the source stays a scored point in criterion 1.

A provider that fails is left out, not scored low. 14 providers are scored in the dry run of 24 Dec 2026; the list and the reasons for leaving others out are in `reports/rescore-brazil-1.0-dry-run.md`.

## Criteria and scale (0 to 5)

**1. CPF check fields, 25%** (documented in the vendor's API docs or product pages; points add up, cap 5)
- CPF status at the Receita returned: 2
- Name match returned: 1
- Date of birth match returned: 1
- Data source named (Receita Federal, Serpro or a named partner): 1
- Marketing claim only, no field list: at most 2 in total

**2. Proof of ownership, 30%**
- Face match against a government record (Datavalid or another official base) documented in the vendor's docs: 5; through a named partner on a product page: 4
- Otherwise: iBeta ISO/IEC 30107-3 letter confirmed (Level 2 = 2, Level 3 = 2.5), plus Brazilian documents named (CNH, RG or CIN) 1, plus document authenticity checks documented (`capabilities.doc_forensics`) 0.5. Cap 4 without a government record.

**3. Business customers, 15%**: CNPJ status check for Brazil documented 3; partners or owners returned for Brazil 1; administrators returned 1 (split on 15 Dec 2026, so that a vendor that returns only one of them gets half). Cap 5.

**4. Brazilian lists, 10%**: Brazilian PEP data named (CGU list or stated domestic PEP coverage for Brazil) 3; Brazilian sanctions or restriction lists named (for example CGU's CEIS and CNEP) 2. Cap 5.

**5. Pricing and integration, 10%**: published per-check price 2; sandbox or free trial 1.5; public API docs 1.5.

**6. Vendor oversight, 10%**: Brazilian entity or office 1.5; public sub-processor list 1; confirmed ISO/IEC 27001 or SOC 2 report 1.5; public status page 1. A counted incident in the last 24 months (`incidents.yml`): -1 each, as in KYC 1.0, and nowhere else. The page must have been opened by us; a page only named in a document does not count.

**Calibration** (owner, 15 Dec 2026; same rule as AML for Banks 1.1 and Travel Rule 1.0): each criterion gets a top, the most points any eligible provider reached, never below 3 and never above 5. Criterion score = 1 + 4 x min(points, top) / top, not rounded. Tops are recomputed only at a full re-score of every provider. The top is set before incident deductions, so one provider's incident never lifts the others.

Score = weighted average of the criterion scores, one decimal; ties by the unrounded score, then name.

## Data

Inputs in each record's `brazil{}` block with `source` and `checked`. `capabilities.db_verification.markets[]` (BR) already holds the CPF data source for 8 providers (checked 10 Dec 2026); the rest is a new data pass. Every fact is read on the live page or the primary PDF (rule of 14 Dec 2026), not from a summary.

## Owner decisions

- 14 Dec 2026: ICP without betting; weights 25/30/15/10/10/10.
- 15 Dec 2026: eligibility as above, SEON included; calibration with the floor at 3 points; the first re-score does not wait for the CPFHub and idwall reviews.

- 24 Dec 2026: incidents and the business split as above, taken over from KYC 1.0 and the dry run; neither changes the order of the 14 providers. Owner to confirm with the final order.

## Open for the owner

Final scores and order from the dry run of 24 Dec 2026.
