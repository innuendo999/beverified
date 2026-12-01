# Liveness 1.1 dry run (2026-12-01, proposed revision)

Rules: `docs/scoring-liveness.md` section 4, revision 1.1 (proposed). Script: `scripts/liveness/dry-run-1.1.py` (1.0 research inputs plus DHS RIVR Track 3 aliases and FIDO Face Verification certificates; records as on `main` on 1 Dec 2026). For the owner's review; nothing on the site changes.

Columns: 1.1 score, 1.0 score and rank under the 1.0 rules on the same records, rank on the live page today. "incident" = a counted incident in the last 24 months (−1 on data and security).

| # | Provider | 1.1 | 1.0 | #1.0 | On page now | PAD | IAD | Users | Assurance | Data | Integr. | Price |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | facetec | 4.1 | 3.7 | 1 | - | 5 | 5 | 3.5 | 1.5 | 4.0 | 4.5 | 2 |
| 2 | incode | 3.7 | 3.4 | 7 | 7 | 5 | 3 | 4.0 | 1.5 | 5 | 3.5 | 2 |
| 3 | shufti-pro | 3.7 | 3.7 | 2 | 1 | 5 | 2.5 | 4.0 | 1.5 | 4.5 | 4.5 | 4 |
| 4 | veriff | 3.6 | 3.7 | 3 | 4 | 4.5 | 2.5 | 4.0 | 3.5 | 2.5 | 4.5 | 4 | incident
| 5 | sumsub | 3.5 | 3.5 | 6 | 2 | 5 | 2.5 | 3.0 | 1.5 | 4.0 | 4.5 | 4 | incident
| 6 | didit | 3.4 | 3.6 | 4 | - | 4.5 | 2.5 | 2.5 | 1.5 | 5 | 4.5 | 5 |
| 7 | yoti | 3.4 | 3.5 | 5 | 3 | 5 | 2.5 | 3.0 | 3.5 | 1.5 | 4 | 4 | incident
| 8 | onfido | 3.3 | 2.9 | 12 | - | 3.5 | 2.5 | 3.5 | 3.5 | 4.5 | 3.5 | 2 |
| 9 | iproov | 3.3 | 3.2 | 8 | - | 3.5 | 3 | 4.0 | 3.5 | 2.0 | 3.5 | 2 |
| 10 | veridas | 3.2 | 3.1 | 10 | 8 | 4.0 | 3 | 2.5 | 3.5 | 3.0 | 4.0 | 2 |
| 11 | persona | 3.2 | 2.9 | 13 | 6 | 3.5 | 2.5 | 2.5 | 3.5 | 4.5 | 4.0 | 3 |
| 12 | paravision | 3.1 | 2.6 | 17 | - | 4.5 | 2.5 | 3.5 | 1.5 | 2.5 | 2.0 | 2 |
| 13 | regula | 3.1 | 3.1 | 9 | 10 | 4.5 | 2.5 | 2.5 | 1.5 | 3.0 | 5 | 2 |
| 14 | jumio | 3.0 | 2.8 | 15 | 9 | 4.5 | 2.5 | 2.5 | 1.5 | 3.0 | 3.5 | 2 |
| 15 | advance-ai | 2.9 | 3.0 | 11 | - | 4.0 | 3 | 2.5 | 1.5 | 1.5 | 4.0 | 2 |
| 16 | idnow | 2.7 | 2.4 | 20 | - | 3.5 | 1.5 | 2.5 | 3.5 | 3.5 | 2.5 | 2 |
| 17 | complycube | 2.6 | 2.7 | 16 | - | 1.5 | 2.5 | 2.5 | 3.5 | 3.0 | 4.5 | 4 |
| 18 | idenfy | 2.6 | 2.9 | 14 | - | 1.5 | 2.5 | 2.5 | 1.5 | 5 | 4.0 | 4 |
| 19 | signicat | 2.4 | 2.5 | 18 | - | 1.5 | 1.5 | 3.0 | 3.5 | 3.5 | 4.5 | 2 |
| 20 | socure | 2.3 | 2.5 | 19 | - | 1.5 | 2.5 | 2.5 | 1.5 | 2.0 | 4.5 | 4 |
| 21 | gbg | 2.3 | 2.3 | 23 | - | 1.5 | 1.5 | 3.0 | 3.5 | 3.0 | 3 | 2 |
| 22 | au10tix | 2.2 | 2.2 | 25 | - | 1.5 | 1.5 | 2.5 | 3.5 | 3.0 | 2 | 3 |
| 23 | kycaid | 2.2 | 2.4 | 21 | 5 | 1.5 | 1.5 | 3.0 | 1.5 | 2.0 | 4 | 5 |
| 24 | ondato | 2.0 | 2.3 | 22 | - | 1.5 | 1.5 | 2.5 | 1.5 | 2.0 | 3.5 | 4 |
| 25 | trulioo | 2.0 | 2.2 | 24 | - | 1.5 | 1.5 | 2.5 | 1.5 | 3.0 | 3.5 | 2 |
| 26 | zyphe | 2.0 | 2.1 | 26 | - | 1.5 | 1.5 | 2.5 | 1.5 | 2.0 | 3 | 4 |
| 27 | vespia | 1.9 | 2.1 | 28 | - | 1.5 | 1.5 | 2.5 | 1.5 | 1.5 | 3 | 4 |
| 28 | fourthline | 1.9 | 2.1 | 27 | - | 1.5 | 1.5 | 2.5 | 1.5 | 2.0 | 3 | 2 |
| 29 | signzy | 1.9 | 2.0 | 29 | - | 1.5 | 2.5 | 2 | 1.5 | 1 | 2 | 2 | incident
| 30 | aiprise | 1.8 | 1.8 | 31 | - | 1.5 | 1.5 | 2.5 | 1.5 | 2.0 | 2 | 2 |
| 31 | width | 1.8 | 1.9 | 30 | - | 1.5 | 1.5 | 2 | 1.5 | 3.0 | 1 | 2 |
| 32 | blockpass | 1.7 | 1.7 | 33 | - | 1.5 | 1.5 | 2 | 1.5 | 2.5 | 1 | 2 |
| 33 | fullcircl | 1.7 | 1.7 | 34 | - | 1.5 | 1.5 | 2 | 1.5 | 1.5 | 2 | 2 |
| 34 | idmerit | 1.6 | 1.8 | 32 | - | 1.5 | 1.5 | 2 | 1.5 | 1 | 2.5 | 2 | incident
| 35 | horuscheck | 1.6 | 1.6 | 35 | - | 1.5 | 1.5 | 2 | 1.5 | 1.5 | 1 | 2 |

## What moved and why

- **Incode, #7 under 1.0 → #2:** iBeta Level 3 with BPCER public, plus DHS RIVR Track 3. PAD-P1 met the BPCER threshold. PAD-A4 has APCER under 1.7% and met 3 of 4 thresholds; its 6.4% BPCER is above the 5% active threshold. Incode disclosed both aliases in its blog.
- **Paravision, #17 → #12:** PAD-P9 was the only passive system to meet all RIVR PAD thresholds. Integration, price and data evidence still hold it back.
- **Onfido #12 → #8, Persona #13 → #11:** the 36-month cliff is gone. Their Level 2 letters (2022, 2023) now cost −1, not a full step plus the BPCER penalty.
- **Didit, #4 → #6:** price and integration weigh 10% together instead of 20%.
- **Yoti, #5 → #7:** a counted incident now takes 1 point off data and security.
- **ADVANCE.AI, #11 → #15:** the BixeLab IAD letter was never opened, so "announced" scores 3, not 4. The 2013-edition ISO 27001 claim earns nothing.
- **FaceTec stays #1 (3.7 → 4.1):** the only provider with opened IAD letters (BixeLab, Ingenium).

## Top 10 against the live page

In: FaceTec, Didit, Onfido, iProov. Out: KYCAID (#23, no lab letter in its name), Persona (#11, tied with Veridas at 3.2; Veridas ahead on the unrounded score), Jumio (#14), Regula (#13).

## Data used for RIVR and FIDO

- RIVR Track 3 values come from mdtf.org/rivr/Results (worst case across phones and attack species). Thresholds come from Biometric Update's summary of the results (one passive system, P9, met the APCER threshold) and Identy.io's release (5% BPCER threshold for active systems). Aliases: Paravision P9 (Paravision news, 12 Mar 2026), Incode P1 and A4 (Incode blog). No other candidate has disclosed a PAD alias.
- FIDO Face Verification certified list (fidoalliance.org, checked 1 Dec 2026): iProov Dynamic Liveness (Level 1, to Jan 2028) and Veriff Full Auto IDV (Level 2, to Nov 2029). The list shows no demographic or injection results.

## Still open

- Persona and Veridas tie at 3.2 for #10 and #11. The liveness tie rule of 3 Nov 2026 (highest confirmed iBeta level) also ties, since both are Level 2, so the unrounded score decides. Owner confirmed on 1 Dec 2026: Veridas #10, Persona #11.
- ADVANCE.AI, iProov and Veridas: ask for public copies of their IAD letters. Each would move to 4 to 5 on IAD.
- Calibration: deferred by the owner on 1 Dec 2026; none applied until then.

## Build, 1 Dec 2026

`scripts/rescore-liveness.mjs` reads the same inputs from the provider records (`liveness{}`, sources added) and reproduces this table, with one correction: Paravision's injection step is 1.5, not 2.5. Its own record describes injection defence only as a separate complementary product, with no controls documented, so the 2.5 in the dry run had no source. Paravision moves from 3.1 to 2.8 (#12 to #15); the top 10 does not change.
