# Brazil scoring methodology, Brazil 1.0 (proposal, 2026-12-14)

Status: **proposal, not approved.** Weights and eligibility wait for the owner. Nothing is published on /methodology/ and no score is recalculated until the owner approves (same process as Singapore 1.0 and Travel Rule 1.0: criteria and weights published with a date first, then every provider re-scored at once with before and after).

Applies to the ranking `/providers/brazil/`. H1 and title stay as they are (owner's).

## Why Brazil needs its own rubric

The Brazil ranking sorts on the shared v3.1 score. In Brazil the deciding question is narrower: can the vendor check a CPF against Receita Federal data and tie the person to it, and does it cover the people that check misses. On v3.1 a provider can rank in Brazil with no documented CPF database check. The CPF guide data (PR #417, 14 Dec 2026) shows the gap: 8 reviewed providers document a CPF database check, and only one of them (KYCAID) is in the Brazil ranking.

The rule of 2026-11-05 applies: a separate score per category, the ranking sorts by it, the overall score on reviews is unchanged.

## Buyer profile (ICP)

**Firm:** a business that onboards Brazilian residents remotely and has a KYC duty: a bank or payment institution supervised by the Banco Central do Brasil, a licensed fixed-odds betting operator (SPA/MF), a broker or crypto firm, and foreign firms entering Brazil.

**Buying group:** compliance officer (PLD/FT: will the file hold up), head of onboarding (completion for people with and without a driver's licence photo on file), DPO (LGPD), engineering (API, sandbox).

Not the ICP: price-led small teams (Budget KYC), global buyers who need many countries (Identity Verification).

## Jobs to be done and the evidence behind them

Primary texts, opened on the official page or PDF on 14 Dec 2026.

| # | Job | Evidence | What it means for the rubric |
|---|---|---|---|
| 1 | Identify each person by CPF and validate the identity | Circular BCB 3.978/2020 art. 16: verify and validate identity, § 1 checks against public and private databases, § 2 minimum = full name and CPF; art. 23: no relationship before identification and qualification. IN RFB 2.172/2024 art. 2: six CPF statuses (as amended by IN 2.236/2024 and IN 2.354/2026) | **CPF route at the Receita** is the largest criterion (30%) |
| 2 | Show that the person owns the CPF | Portaria SPA/MF 1.231/2024 art. 31 § 3: facial recognition with liveness for bettor authentication; art. 36 § 2: again for changes, withdrawals, periodic confirmation, closing. Serpro Datavalid (gov.br service page): face or fingerprints compared with the CNH base, similarity index and band | **Face match against a government record** 20% |
| 3 | Onboard people the government biometric check misses | Datavalid's biometric base is the CNH, so people without a licence photo on file, and foreigners with a CPF, need another route | **Fallback route** 15%: confirmed liveness lab letter, Brazilian documents, document checks |
| 4 | Identify business customers | Circular 3.978 art. 16 § 2 II: company name and CNPJ; IN RFB 2.119/2022 art. 9: five CNPJ statuses; alphanumeric CNPJ from July 2026 (Receita Q&A) | **Business customers** 10% |
| 5 | Screen against Brazilian lists | CGU publishes the PEP list on the Portal da Transparência (download page "PEP") | **Brazilian screening** 10% |
| 6 | Keep personal data and the vendor under control | Portaria SPA/MF 1.231 art. 40 § 2: operator and staff answer jointly under LGPD art. 42 for breaches of data secrecy | **Vendor oversight and data** 10% |
| 7 | Run a pilot and know the cost | | **Pricing and integration** 5% |

Not scored: vendor pass rates, conversion or fraud-catch figures; "approved by the Central Bank" claims (the Central Bank does not approve KYC vendors); country counts; awards.

## Eligibility

All must hold, each stored with a source and a date:
1. Published BeVerified review, scored on v3.1.
2. A CPF check against Receita Federal data, directly or through a named partner such as Serpro, described in the vendor's own docs or on its own site (same rule type as Nigeria NIN/BVN and Singapore Singpass). Plain support for Brazilian documents is not enough.

A provider that fails is left out, not scored low. Today's list must be re-checked under this rule: the records of Sumsub (#1) and Trulioo (#3) hold no documented Brazilian CPF database check, and #4 idwall has no review.

## Criteria and scale (0 to 5)

**1. CPF route at the Receita, 30%**
- 5: in the vendor's API docs as a live check that returns the status and a name and date-of-birth match
- 4: in the API docs, status only, or data source named on a product page with a dated release
- 3: named on marketing pages only, data source named
- 2: stated without a data source
- +0.5 (cap 5): handles non-Regular statuses in the flow (documented)

**2. Face match against a government record, 20%**: Datavalid or another official base documented in the vendor's docs 5; through a named partner on a product page 4; stated without a named base 2; none 0.

**3. Fallback route, 15%**: iBeta ISO/IEC 30107-3 letter confirmed (Level 2 = 2, Level 3 = 2.5); Brazilian documents named (CNH, RG or CIN) 1.5; document authenticity checks documented (`capabilities.doc_forensics`) 1. Cap 5.

**4. Business customers, 10%**: CNPJ status check documented 3; partners and administrators (QSA) returned 2. Cap 5.

**5. Brazilian screening, 10%**: Brazilian PEP data named (CGU list or stated domestic PEP coverage for Brazil) 3; Brazilian sanctions or restriction lists named (for example CGU's CEIS and CNEP) 2. Cap 5.

**6. Vendor oversight and data, 10%**: Brazilian entity or office 1; data hosting in Brazil offered 1.5; public sub-processor list 1; confirmed ISO/IEC 27001 or SOC 2 report 1; public status page 0.5.

**7. Pricing and integration, 5%**: published per-check price 2; sandbox or free trial 1.5; public API docs 1.5.

Score = weighted average on the 0 to 5 scale, one decimal; ties by the unrounded score, then name. Calibration (the Travel Rule and AML for Banks floor-3 rule) is an open question for the owner.

## Data

Inputs in each record's `brazil{}` block with `source` and `checked`. `capabilities.db_verification.markets[]` (BR) already holds the CPF data source for 8 providers (checked 10 Dec 2026); the rest is a new data pass. Every fact is read on the live page or the primary PDF (rule of 14 Dec 2026), not from a summary.

## Open for the owner

1. Weights as above?
2. Eligibility: documented CPF check against Receita data, directly or through a named partner?
3. Calibration: floor-3 rule like AML for Banks 1.1, or raw scale?
4. Review CPFHub (queue, 4 March 2027) and idwall before or after the first re-score?
