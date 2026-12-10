# iGaming KYC 1.0: data pass (from 10 Dec 2026)

## Batch 1: rule 2, gambling offer (10 Dec 2026)

Gambling or iGaming pages opened in the owner's Chrome for the 22 candidates (`scripts/igaming-data/batch-1.json`, key `gambling_offer`).

- `yes` (19): Sumsub, Veriff, Jumio, Socure, IDnow, Shufti Pro, iDenfy, Incode, GBG, Trulioo, KYCAID, Signicat (opened by the fact-check agent; a bot check blocked it in the owner's browser), Didit, Veridas, AU10TIX, Prove, SEON (fraud page), Yoti (age verification for gambling).
- `partial`: Persona (blog article on iGaming KYC only).
- `no`: Ondato and ComplyCube (no gambling or gaming page linked from the homepage).
- `not_disclosed`: Onfido (redirects to entrust.com, which showed a bot check; not bypassed).

Next: rule 3 and criterion 1 (`db_verification` per tracked market with a named data source), then the abuse, AML, self-exclusion and PAM keys for every candidate that passes rules 2 and 3, with explicit `no` where nothing is found.
