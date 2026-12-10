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

## Batch 2 and 3 (10 Dec 2026, evening)

- ACCS public registry (accscheme.com/registry, opened in the owner's Chrome): Yoti Ltd ACCS 1:2025 age assurance, active to 6 Sep 2029; VERIFYMY LIMITED ACCS 1:2025 to 20 May 2029 and IEEE 2089.1-2024 to 21 Sep 2027; Ondato ACCS 1:2025 to 9 Sep 2029 and two IEEE 2089.1-2024 certificates (to 11 Feb and 8 Apr 2028); Sum and Substance Ltd only ACCS 2 (data protection) and ISO/IEC 29115 / TS 29003 (ID assurance), no age certificate. Incode not in the registry (its ACCS entry stays vendor-stated and does not match the age certificate rule). Yoti's entry changed from "ACCS 1:2020 vendor-stated" to the confirmed ACCS 1:2025 certificate; Ondato's IEEE 2089.1 confirmed and its ACCS 1:2025 added.
- Prices: Yoti's business pricing page (yoti.com/business/pricing, the source of its £0.15 age check price) returns "page not found"; no other published Yoti price found, so `age_price` is `not_disclosed`. **The record's pricing items still show £0.15 and need a pricing re-check.** Ondato publishes EUR 0.30 to 0.01 per age verification by volume without the volumes (`partial`) and a fallback to an ID document when the biometric check is inconclusive.
- Challenge age, one rule for all: a threshold the client sets (which lets it set a challenge age) counts as `yes`; Yoti (by country), Ondato (by region) and Incode (client rules) moved from `partial`/`not_disclosed` to `yes`, matching Veriff and KYCAID. Persona stays `partial` (thresholds named for email inference only).
- Incident rule in the scorer: only incidents whose `data` lists ID images, selfies, biometrics or dates of birth count; Sumsub's Feb 2026 support-system incident (names, emails or phones; Sumsub says ID images were not accessed) does not.

Dry run: `node scripts/rescore-age.mjs` → `reports/rescore-age-1.0.csv`. Nothing written to `category_scores` yet.
