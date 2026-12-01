# Travel Rule 1.0: scores before and after (2026-12-01)

For the owner's review. Nothing on the site changes: the ranking still sorts on v3.0 until the switch PR.
Rules: `docs/scoring-travel-rule.md` (final, owner decisions of 2026-12-01). Script: `node scripts/rescore-travel-rule.mjs`, full breakdown in `reports/rescore-travel-rule-1.0.csv`.
Evidence: `src/_data/travelRuleEvidence.yml` (checked 2026-11-25) plus `networks[]` and `certifications[]` in each record.

| New | Provider | v3.0 (was) | Travel Rule 1.0 | Unrounded | Change |
|---|---|---|---|---|---|
| 1 | CryptoSwift | 3.9 (#3) | 4.3 | 4.26 | +0.4 |
| 2 | 21 Analytics | 4.1 (#1) | 3.8 | 3.77 | -0.3 |
| 3 | WIDTH | 3.4 (#8) | 3.5 | 3.51 | +0.1 |
| 4 | CODE | 3.4 (#9) | 3.4 | 3.44 | 0 |
| 5 | Notabene | 4.0 (#2) | 3.4 | 3.37 | -0.6 |
| 6 | Ospree | 3.5 (#7) | 3.3 | 3.30 | -0.2 |
| 7 | VerifyVASP | 3.8 (#4) | 3.2 | 3.21 | -0.6 |
| 8 | Blockpass | 3.7 (#6) | 2.3 | 2.34 | -1.4 |
| 9 | TRP | 3.7 (#5) | 2.1 | 2.07 | -1.6 |

Not eligible (left out, not scored low): LedgerBrain (no public page shows Travel Rule messaging in IVMS101; its Travel Rule page needs a sign-in) and Block Infrastructure (design partner stage, not generally available).

Calibrated tops (points that give a 5): reach 3.5, identification 3.5, wallets 3.5, country rules 3 (floor), data 3.5, integration 3.5, security 3 (floor).

## Re-check of 1 Dec 2026 (public pages, plus the 21 Analytics sandbox for understanding only)
Re-checked: 21 Analytics, Notabene, CryptoSwift, VerifyVASP, TRP, Blockpass, and the OpenVASP TRP page. Not re-checked yet (each site needs the owner's permission for our fetch tool): Ospree, WIDTH, CODE, LedgerBrain, Block Infrastructure; their evidence stays at 25 Nov.
- **21 Analytics, wallets 3 to 2.5:** the docs list AOPP (the signature method), the Satoshi test and visual proof; the dry run counted a separate signed-message method that the docs don't have. Proofs are kept per customer in a Proofs Overview, not with the transfer record (docs; the sandbox shows the same).
- **CryptoSwift, wallets +1:** Wallet Intelligence classifies wallets as custodial, self-hosted or unknown (+0.5), and verification outcomes are stored alongside transaction data (+0.5). The TRUST, TRISA, Sygna Bridge and VerifyVASP names on its product page sit in an FAQ about which protocols exist, not a claim of connection; reach unchanged.
- **Notabene, data protection unchanged (0 for the end-to-end row), owner to confirm:** the security page now says data is "encrypted end to end", but PII sits in escrow in Notabene's managed service unless the customer brings its own keys, and the page does not say Notabene cannot read it. With the row, Notabene would gain 0.3.
- **TRP, wallets kept at 2, flag:** the docs describe only the Satoshi test; the signature challenge rests on the homepage viewed on 19 Oct, which our tools still cannot open. If it cannot be confirmed, TRP drops about 0.1.
- **21 Analytics sandbox:** it confirms the public picture (TRUST, TRP and email counterparties; manual Trusted or Blocked status; role-restricted audit log; no country or missing-data rules in the settings). Nothing seen only in the sandbox earns points, because other vendors gave us no such access.

## Ties and close calls
- CODE and Notabene both round to 3.4; the order follows the unrounded score (3.44 against 3.37), as on the liveness ranking.
- Ospree 3.30 and VerifyVASP 3.21: different after rounding.

## Differences from the dry run of 25 Nov, and why
1. **Owner decisions of 1 Dec:** own network 0.5 with a public list and 0.25 without (was 1 and 0.5); uptime row removed from integration; calibration applied; no size bonus.
2. **WIDTH pricing 2 to 3.** The record prices the Growth and Pro plans and KYC checks; only Travel Rule is quoted. That is "some modules priced" (3). The dry run had 2.
3. **Reach is now computed from `networks[]` by one rule** instead of by hand. For CODE, Notabene and CryptoSwift are only named on CODE's homepage, with no statement that the connections are live and no confirmation from either network, so they count 0 (`named_only` in the evidence file). GTR, VerifyVASP and Sygna Bridge are described in CODE's interoperability docs and count 0.5 each as provider-stated. **Owner to confirm this reading:** if homepage names counted 0.5, CODE would score 3.6 and move to #3, above WIDTH.

## Who the consultation decisions moved
- Own network lowered (21 Analytics' comment): CryptoSwift, Ospree and CODE each lose 0.5 reach points; Notabene, VerifyVASP and TRP lose 0.25. No change at #1 and #2.
- Pricing kept at 10%: at 0% (21 Analytics' request) 21 Analytics would gain about 0.17; at 30% (CryptoSwift's upper request) it would lose about 0.33. #1 and #2 hold in every case.
- Uptime row removed (both): Notabene loses its 0.5 uptime point, offset by the lower integration top.

## Next step
After the methodology PR (#308) is live (on or after 3 Dec): `node scripts/rescore-travel-rule.mjs --write`, category file `score_source: category`, ranking reordered, cards, quick answer and FAQ rewritten from the records, changelog with these before and after scores.
