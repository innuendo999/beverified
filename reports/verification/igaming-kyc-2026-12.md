# iGaming KYC 1.0: data pass (from 10 Dec 2026)

## Batch 1: rule 2, gambling offer (10 Dec 2026)

Gambling or iGaming pages opened in the owner's Chrome for the 22 candidates (`scripts/igaming-data/batch-1.json`, key `gambling_offer`).

- `yes` (19): Sumsub, Veriff, Jumio, Socure, IDnow, Shufti Pro, iDenfy, Incode, GBG, Trulioo, KYCAID, Signicat (opened by the fact-check agent; a bot check blocked it in the owner's browser), Didit, Veridas, AU10TIX, Prove, SEON (fraud page), Yoti (age verification for gambling).
- `partial`: Persona (blog article on iGaming KYC only).
- `no`: Ondato and ComplyCube (no gambling or gaming page linked from the homepage).
- `not_disclosed`: Onfido (redirects to entrust.com, which showed a bot check; not bypassed).

Next: rule 3 and criterion 1 (`db_verification` per tracked market with a named data source), then the abuse, AML, self-exclusion and PAM keys for every candidate that passes rules 2 and 3, with explicit `no` where nothing is found.

## Batch 2: rule 3 and criterion 1, database routes (10 Dec 2026)

Vendor docs and product pages opened in the owner's Chrome (`scripts/igaming-data/batch-2.json`, key `db_verification`). A market is recorded only where the vendor names the data source type for it.

| Vendor | Status | Markets with a named source | Listed without a source (not counted) |
|---|---|---|---|
| Veriff | yes | GB, US, DE, NL, CA, BR (registry keys: credit bureau, consumer, residential, utility, phone, tax registration) | |
| Didit | yes | GB, US, DE, NL, CA, BR (service table: credit bureau, DMV, residential, CPF, Datavalid) | |
| Jumio | yes | GB electoral roll, BR Receita Federal CPF, US DMV | NL (Kadaster, a land registry) |
| Incode | yes | BR driver's licence and CPF registry, US state DMV (GovMatch) | |
| iDenfy | yes | GB credit data, US identity graph | |
| Veridas | yes | BR Receita Federal CPF (opt-in, after document capture), US AAMVA | |
| Sumsub | yes | CA credit reporting institutions | BR, NL, GB, US |
| Socure | yes | US credit bureau, telco, SSN | |
| Persona | yes | US SSA eCBSV and DMV (AAMVA) | 40+ countries claimed |
| IDnow | yes | BR CPF | GB (2+2 check, source not named) |
| KYCAID | yes | BR Receita Federal CPF | |
| SEON | yes | BR CPF lookup | US (SSN as input only) |
| Signicat | yes | DE SCHUFA Identity Check (page read by the fact-check agent; bot check in the browser, not bypassed) | |
| Shufti Pro | partial | none | DE (75% coverage), source types given only globally |
| GBG | partial | none | identity data in 50 countries, no market named |
| Trulioo | partial | none | 195 countries, no source per market found |
| Prove | partial | none | developer docs need a login; not signed in |
| AU10TIX | no | none | |

Not re-checked: Onfido (Entrust bot check), Yoti (database route returns an age result only, so it fails rule 3), Ondato and ComplyCube (fail rule 2).

Owner decision, 11 Dec 2026: a source counts only when it holds a name with a date of birth or an ID number, so Jumio's NL Kadaster (land registry) does not count. Veridas `non_doc` stays `not_disclosed` because both routes run after document capture.

## Batch 3: abuse, AML, self-exclusion, PAM and data protection keys (11 Dec 2026)

Eligible after rules 2 and 3 (12): Veriff, Didit, Jumio, Incode, iDenfy, Veridas, Sumsub, Socure, IDnow, KYCAID, SEON, Signicat. Left out: Persona (rule 2, blog only), Shufti Pro, GBG, Trulioo, Prove (rule 3, no market with a named source), AU10TIX, Ondato, ComplyCube, Onfido, Yoti.

Every missing key was written with an explicit value (`scripts/igaming-data/batch-3.json`); keys found earlier in other passes were kept. Pages read in the owner's Chrome and through search results; a key with no evidence on the gambling, fraud and docs pages is `no`.

| Vendor | Found (yes) | Partial (scores nothing) |
|---|---|---|
| Veriff | device fingerprinting, VPN warnings, session deletion API | face blocklist only; ProBet (Brazil restricted people, not self-exclusion) |
| Didit | 1:N face search, device, email and phone risk, step-up before payouts, database first with document fallback | |
| Jumio | Face Lookup, Device Risk with proxy flags, phone and email risk | |
| Incode | face duplicate detection, device signals, risk-based step-up on withdrawals, data first with document only when needed | |
| iDenfy | face duplicates, proxy and VPN, email and phone fraud probability, risk assessment, audit trail reports, deletion API, NuxGame PAM | document photo duplicates (no document number reuse) |
| Veridas | Deduplication Check | |
| Sumsub | email and phone risk, SoftGamings PAM (EvenBet, NuxGame in trade press) | self-excluded players named, no register connector |
| Socure | Email and Phone RiskScore, risk scores | |
| IDnow | | affordability claimed, no data source named |
| SEON | face and document ID duplicates, email and phone signals | VPN only in a customer quote |
| KYCAID | | |
| Signicat | not checked: bot check on signicat.com, not bypassed (`not_disclosed`) | |

No vendor documents a connector to GAMSTOP, OASIS, CRUKS, BetGuard, the Brazilian central register or the New Jersey list, so criterion 4 scores 1 for everyone. No vendor names a credit reference or open banking source for affordability.

Open: SEON `manual_review` not checked; no `budget{}` for Jumio, Incode, Veridas, IDnow, SEON and Signicat, so they take the lowest pricing band.

## Pricing and Signicat re-check (11 Dec 2026, owner's Chrome)

Pricing pages re-opened for the six providers without `budget{}`; `pricing.verified` moved to 2026-12 for each.
- Jumio, Incode, IDnow: no public price (Jumio and IDnow have no pricing page; Incode's AI information page says pricing is not publicly disclosed).
- SEON: the pricing page prices fraud plans only ($699 a month Starter); identity verification is not priced.
- Signicat: pricing page asks for a quote; it loaded without a bot check today.
- Veridas: no price on its own site (the pricing URL redirects to the homepage). Its AWS Marketplace listing shows $1.37 per identity verification on a 12-month contract; added as `budget{}` (contract annual, not self-serve). Pricing criterion 2 to 3; Veridas stays #10.

Signicat's gambling page and fraud hub opened today: bonus abuse is named as a threat, but no face search, device, document reuse, VPN or email and phone controls are described. Its batch 3 `not_disclosed` values became `no` (`scripts/igaming-data/batch-4.json`); no score change.

## Didit re-check (11 Dec 2026)

Re-opened: pricing page ($0.33 full KYC check), security and compliance page (ISO/IEC 27001:2022, SOC 2 Type 2 report on request, iBeta Level 1 and Level 2 reports, EU processing by default, retention set by the customer, public sub-processor list), questionnaires docs (Source of Funds template with file upload), database validation table (all six markets) and face search, device and IP, email and phone docs. Every scored key holds. Its lead comes from documented features; no correction.
