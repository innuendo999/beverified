# Age Verification 1.0: data pass, batch 1 (10 Dec 2026)

Pages opened in the owner's Chrome (Claude in Chrome) unless noted; batch `scripts/age-data/batch-1.json`, written with `scripts/set-capabilities.py`. Every new key is recorded for every provider in the batch, `not_disclosed` where the vendor's age page says nothing.

| Provider | Page | Found |
|---|---|---|
| Yoti | yoti.com/business/age-verification | database method; estimation with liveness, failing which Digital ID or ID document; over/under result only; data deleted (no period) |
| Incode | incode.com/use-cases/age-assurance (WebFetch) | on-device estimation and liveness; over-threshold result without identity; immediate deletion (no period); fallback after failure; double anonymization; carrier, credit, banking, email signals |
| Shufti Pro | shuftipro.com/age-verification (WebFetch) | database; step-up when confidence is low; liveness; thresholds and confidence margins; on-device; zero-knowledge proof credentials; EUDI |
| Sumsub | sumsub.com/age-verification (WebFetch) | database; liveness; buffer of 3, 7 or 10 years; fallback logic configurable (no automatic trigger stated) |
| Veriff | veriff.com/product/age-validation and /age-estimation | any threshold by product, market or region; validation as a step-up layer |
| iDenfy | idenfy.com/age-estimation-service | automatic step-up in the buffer; passive and active liveness; thresholds with Challenge 25; age-group result only; retention set by client |
| Persona | help.withpersona.com age article | database; escalation near the threshold; spoof checks; email thresholds 13/16/18 |
| Jumio | jumio.com/use-case/age-verification | government database checks; liveness |
| VerifyMy | verifymy.io/age-assurance | credit bureau check; "without seeing personal data"; ISO/IEC 27566-1 certified (vendor page; certificate to open) |
| KYCAID | kycaid.com/age-verification | facial estimation (new), government database in 9 countries (new), step-up near threshold, liveness, any threshold |
| Ondato | ondato.com/age-verification | document route (new), spoof-resistant estimation, thresholds by region, no PII stored, OnAge reusable token |
| Didit | didit.me/products/age-estimation | USD 0.10 per estimate on every plan; liveness included; borderline band set by client; ID fallback USD 0.15 |
| Regula | regulaforensics.com/solutions/use-cases/age-verification | estimation and ID routes; step-up near threshold; liveness stated for the ID route only |
| Socure | socure.com/use-cases/age-assurance | passive data checks on its identity graph; escalation to documents |
| AU10TIX | au10tix.com/solutions/age-verification | page lists no age methods |

NIST FATE AEV: entries added to `certifications[]` for Yoti, Incode, Shufti Pro, Jumio and Regula (developer names in the FATE AEV report PDF, checked by the fact-check agent on 10 Dec 2026). Onfido and Paravision are also named there; they are outside the pool (no age keys / v3.0).

Not yet collected: `age_appeal`, `age_engine`, `run_by` for most vendors, prices other than Didit, ACCS/ISO 27566 certificates (VerifyMy, Yoti, Incode state them; registers to open). Paravision (v3.0) and Onfido (no age data) are outside this batch. VerifyMy needs its review re-checked before it can rank.
