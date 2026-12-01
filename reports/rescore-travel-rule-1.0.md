# Travel Rule 1.0: scores before and after (2026-12-01)

For the owner's review. Nothing on the site changes: the ranking still sorts on v3.0 until the switch PR.
Rules: `docs/scoring-travel-rule.md` (final, owner decisions of 2026-12-01). Script: `node scripts/rescore-travel-rule.mjs`, full breakdown in `reports/rescore-travel-rule-1.0.csv`.
Evidence: `src/_data/travelRuleEvidence.yml` (checked 2026-11-25) plus `networks[]` and `certifications[]` in each record.

| New | Provider | v3.0 (was) | Travel Rule 1.0 | Unrounded | Change |
|---|---|---|---|---|---|
| 1 | CryptoSwift | 3.9 (#3) | 3.8 | 3.82 | -0.1 |
| 2 | 21 Analytics | 4.1 (#1) | 3.6 | 3.64 | -0.5 |
| 3 | CODE | 3.4 (#9) | 3.6 | 3.61 | +0.2 |
| 4 | WIDTH | 3.4 (#8) | 3.4 | 3.42 | 0 |
| 5 | Notabene | 4.0 (#2) | 3.3 | 3.32 | -0.7 |
| 6 | VerifyVASP | 3.8 (#4) | 3.1 | 3.13 | -0.7 |
| 7 | Ospree | 3.5 (#7) | 2.6 | 2.60 | -0.9 |
| 8 | Blockpass | 3.7 (#6) | 2.3 | 2.27 | -1.4 |
| 9 | TRP | 3.7 (#5) | 2.0 | 2.04 | -1.7 |

Not eligible (left out, not scored low): LedgerBrain (no public page shows Travel Rule messaging in IVMS101; its Travel Rule page needs a sign-in) and Block Infrastructure (design partner stage, not generally available).

Calibrated tops (points that give a 5): reach 4, identification 3.5, wallets 3.5, country rules 3 (floor), data 3.5, integration 3.5, security 3 (floor).

## Re-check of 1 Dec 2026 (all eleven providers; public pages, plus the 21 Analytics sandbox for understanding only)
Every evidence entry now carries `checked: '2026-12-01'`. Changes:
- **Ospree: docs moved, reach 3.5 to 1.75.** docs.ospree.io now redirects to www.ospree.io/docs and the old pages are gone. The new Interoperability page says TRISA and CryptoSwift are "Not yet available in Sandbox or Production"; TRP is available once Ospree sets it up; Sumsub, Fireblocks, TRUSTHubs and GTR are on the roadmap. The public network directory by name is gone, so its own network counts 0.25. Also: country threshold rule found (+1), no documented rule for missing data (-1), the "continuously updated" directory line is gone (-0.5), self-hosting recorded as the customer's declaration (+0.5).
- **CryptoSwift: Ospree link 1 to 0** (Ospree's own docs say it is not yet available). Wallets +1: Wallet Intelligence classifies self-hosted wallets and verification outcomes are stored with the transaction data. The TRUST, TRISA, Sygna Bridge and VerifyVASP names on its product page sit in an FAQ about which protocols exist; reach unchanged.
- **CODE: Notabene and CryptoSwift now 0.5 each.** The homepage lists them under "Interoperability" ("Connect across protocols with a single integration"), which is a provider statement, not just a logo strip. This replaces the 25 Nov reading. CODE reaches the reach cap (4), all but Sumsub from its own statements.
- **21 Analytics, wallets 3 to 2.5:** the docs list AOPP (the signature method), the Satoshi test and visual proof; there is no separate signed-message method. Proofs are kept per customer, not with the transfer record (docs; the sandbox shows the same).
- **TRP, wallets kept at 2:** the docs describe the Satoshi test and an "Optional signature challenge" (custodial vs non-custodial page). The homepage no longer mentions wallet methods.
- **WIDTH, VerifyVASP, Blockpass, LedgerBrain, Block Infrastructure:** no change. LedgerBrain's Travel Rule page is still a sign-in page; BlockTravel is still in the design partner stage.
- **Notabene, data protection unchanged (0 for the end-to-end row), owner to confirm:** the security page says data is "encrypted end to end", but PII sits in escrow in Notabene's managed service unless the customer brings its own keys, and the page does not say Notabene cannot read it. With the row, Notabene would gain about 0.15.
- **21 Analytics sandbox:** confirms the public picture (TRUST, TRP and email counterparties; manual Trusted or Blocked status; role-restricted audit log; no country or missing-data rules in the settings). Nothing seen only in the sandbox earns points.

**Records to fix (they feed the live review pages):** `ospree.yml` shows TRISA and CryptoSwift as live and its directory as a public list; `cryptoswift.yml` shows the Ospree route as live and confirmed. Both contradict Ospree's current docs. Proposed in a separate record-check PR.

## Ties and close calls
- 21 Analytics and CODE both round to 3.6; the order follows the unrounded score (3.64 against 3.61), as on the liveness ranking. A 0.03 gap: one evidence change can swap them.

## Differences from the dry run of 25 Nov, and why
1. **Owner decisions of 1 Dec:** own network 0.5 with a public list and 0.25 without (was 1 and 0.5); uptime row removed from integration; calibration applied; no size bonus.
2. **WIDTH pricing 2 to 3.** The record prices the Growth and Pro plans and KYC checks; only Travel Rule is quoted. That is "some modules priced" (3). The dry run had 2.
3. **Reach is now computed from `networks[]` by one rule** instead of by hand, with two overrides in the evidence file: `not_available` (a connection the provider's own docs or the other side call not yet available counts 0) and `own_list`.

## Who the consultation decisions moved
- Own network lowered (21 Analytics' comment): CryptoSwift, Ospree and CODE each lose 0.5 reach points; Notabene, VerifyVASP and TRP lose 0.25. No change at #1 and #2.
- Pricing kept at 10%: at 0% (21 Analytics' request) 21 Analytics would gain about 0.17; at 30% (CryptoSwift's upper request) it would lose about 0.33. #1 and #2 hold in every case.
- Uptime row removed (both): Notabene loses its 0.5 uptime point, offset by the lower integration top.

## Next step
After the methodology PR (#308) is live (on or after 3 Dec): `node scripts/rescore-travel-rule.mjs --write`, category file `score_source: category`, ranking reordered, cards, quick answer and FAQ rewritten from the records, changelog with these before and after scores.
