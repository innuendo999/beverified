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
