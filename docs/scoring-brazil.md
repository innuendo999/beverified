# Brazil scoring methodology, Brazil 1.0

Status: second version of 24 Dec 2026, rewritten after an independent critique; the owner approved the changes the same day. It replaces the weights of 14 Dec 2026. Methodology section `/methodology/#brazil`, rubric `site.json` → `v3.rubricBrazil`. Dry run: `reports/rescore-brazil-1.0-dry-run.md`. No score is written to a record until the owner approves the final order. The ranking page changes after the SEO test `2026-12-quick-answer-ai` is read (about 20 Jan 2027), because `/providers/brazil/` is one of its test pages.

Applies to the ranking `/providers/brazil/`. H1 and title stay as they are (owner's).

## Why Brazil needs its own rubric

The Brazil ranking sorts on the shared v3.1 score. In Brazil the deciding question is narrower: can the vendor check a CPF against Receita Federal data and tie the person to it, and does it cover the people that check misses. On v3.1 a provider can rank in Brazil with no documented CPF database check. The evidence pass of 15 and 24 Dec 2026 found 15 reviewed providers that meet the CPF rule below; the live ranking shows three of them (Sumsub, KYCAID, Trulioo).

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
| 1 | Identify each person by CPF and check the record | Circular BCB 3.978/2020 art. 16: verify and validate identity, § 1 checks against public and private databases, § 2 minimum = full name and CPF; art. 23: no relationship before identification and qualification. IN RFB 2.172/2024 art. 2: six CPF statuses, incl. Suspensa and Titular Falecido for deaths (as amended by IN 2.236/2024 and IN 2.354/2026) | **CPF check** 20% |
| 2 | Show that the person in front of the camera owns the CPF | Circular 3.978 art. 16 caput: identity must be validated, not only collected; § 1 names public and private databases. Two kinds of face record exist: Serpro Datavalid (compared with the CNH base) and private registries. Didit's docs put unico's registry at about 96% of CPF holders and Datavalid at about 50%; Sumsub's docs give 65% for its government source and 85% for its credit bureau source (vendor figures, read 24 Dec 2026) | **Face record match** 20% |
| 3 | Onboard people who have no face on record | The same coverage figures: every record misses someone, and foreigners with a CPF may have none | **Fallback** 20% |
| 4 | Identify business customers | Circular 3.978 art. 16 § 2 II: company name and CNPJ; IN RFB 2.119/2022 art. 9: five CNPJ statuses; alphanumeric CNPJ from July 2026 (Receita Q&A) | **Business customers** 15% |
| 5 | Contract and supervise the vendor | Resolução BCB 85/2021 (payment institutions), arts. 12, 15 to 17: before contracting relevant data processing, verify certifications and access to audit reports; contracts state the countries of processing, notice of subcontracting, deletion at the end, and access for the BCB. LGPD (Lei 13.709/2018) applies to the buyer as controller and the vendor as processor | **Vendor oversight** 15% |
| 6 | Screen against Brazilian lists | CGU publishes the PEP list on the Portal da Transparência (download page "PEP") | **Brazilian lists** 5% |
| 7 | Run a pilot and know the cost | | **Pricing and integration** 5% |

Explained on the page but not scored: **BC Protege+**. IN BCB 661/2025 (in force since 1 Dec 2025), art. 3: an institution authorised by the BCB consults it before opening demand, savings or prepaid payment accounts and before adding a holder or representative. The duty sits with the institution, and the text does not say whether a vendor may consult for it.

Not scored: vendor pass rates, conversion or fraud-catch figures; "approved by the Central Bank" claims (the Central Bank does not approve KYC vendors); data hosting in Brazil (no rule found that requires it; BCB 85 art. 16 sets conditions for services abroad); country counts; awards.

## Eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. A live CPF check described in the vendor's own docs or on its own site that either names a government source (Receita Federal, Serpro or a "government database") or returns the CPF status. Plain support for Brazilian documents is not enough, and a check marked as planned or in integration does not count.

Why not "names Receita Federal": that wording would remove vendors whose docs return the CPF status but label the source only as "Government". Naming the source stays a scored point in criterion 1.

A provider that fails is left out, not scored low. 15 providers are scored in the dry run of 24 Dec 2026; the list and the reasons for leaving others out are in `reports/rescore-brazil-1.0-dry-run.md`.

## Criteria and scale

**Where the claim is made.** A function described in documentation anyone can open earns full points. The same function stated only on a marketing or country page earns three quarters, in every criterion except oversight, as in Transaction Monitoring 1.0. A published list of accepted documents counts as documentation.

**1. CPF check, 20%** (cap 5): status 2; name 1; date of birth 1; data source named (Receita Federal, Serpro or a named partner) 1.

**2. Face record match, 20%** (cap 5): selfie compared with a government face record tied to the CPF 3; selfie compared with a private face record tied to the CPF (registry or credit bureau), with its coverage stated, 2 more, or 3 alone.

**3. Fallback, 20%** (cap 4): iBeta ISO/IEC 30107-3 letter confirmed, Level 3 = 2.5, Level 2 = 2; Brazilian identity card and driving licence both named as accepted 1, one of them 0.5; document authenticity checks documented 0.5.

**4. Business customers, 15%** (cap 5): CNPJ status 3; partners or owners 1; administrators 1.

**5. Vendor oversight, 15%** (cap 5): confirmed ISO/IEC 27001 or SOC 2 report 1.5; public sub-processor list 1; choice or statement of the processing region 1 (partial 0.5); published terms on data return, deletion or audit at the end of the contract 0.5 (partial 0.25); Brazilian entity or office 1. A counted incident in the last 24 months (`incidents.yml`): -1 each, as in KYC 1.0, and nowhere else.

**6. Brazilian lists, 5%** (cap 5): Brazilian PEP sources named 3; Brazilian sanctions or restriction lists named (CEIS, CNEP and the like) 2. Naming an aggregator is not enough.

**7. Pricing and integration, 5%** (cap 5): published per-check price 2; self-serve sandbox or free trial 1.5; public API docs 1.5.

**Calibration** (owner, 15 Dec 2026; same rule as AML for Banks 1.1 and Travel Rule 1.0): each criterion gets a top, the most points any eligible provider reached, never below 3 and never above 5. Criterion score = 1 + 4 x points / top, not rounded. The top is set before incident deductions, so one provider's incident never lifts the others. Tops are recomputed only at a full re-score of every provider.

Score = weighted average of the criterion scores, one decimal; ties by the unrounded score, then name.

## What the page must say

- Above the list: unico, idwall, Caf and Serasa Experian are not reviewed yet, so the list compares international providers; a Brazilian bank should add the local ones to its shortlist. The entry for idwall that is on the page today leaves with this notice, not silently.
- Below the list: places after the seventh are close, and small changes in the weights reorder them.
- BC Protege+, as above.
- The usual affiliate disclosure if a listed provider has a paid link or a slot. KYCAID is a paid partner; the critique of 24 Dec 2026 found it neither favoured nor held back.

## Data

Inputs in each record's `brazil{}` block with `source` and `checked`. `capabilities.db_verification.markets[]` (BR) already holds the CPF data source for 8 providers (checked 10 Dec 2026); the rest is a new data pass. Every fact is read on the live page or the primary PDF (rule of 14 Dec 2026), not from a summary.

## Owner decisions

- 14 Dec 2026: ICP without betting.
- 15 Dec 2026: eligibility as above, SEON included; calibration with the floor at 3 points; the first re-score does not wait for the CPFHub and idwall reviews.
- 24 Dec 2026: independent critique requested; its accepted changes approved: private face records count, fallback is its own criterion, marketing pages earn three quarters, oversight follows Resolução BCB 85, weights 20/20/20/15/15/5/5, notice about the local leaders.

## Open for the owner

Final scores and order from the dry run of 24 Dec 2026.
