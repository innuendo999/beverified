# Travel Rule 1.0: scores before and after (2026-12-07)

Final scores, written to `category_scores.travel-rule` in each record on 7 Dec 2026. The ranking sorts on them from this PR.
Rules: `docs/scoring-travel-rule.md` (final, owner decisions of 2026-12-01 and 2026-12-07). Script: `node scripts/rescore-travel-rule.mjs`, full breakdown in `reports/rescore-travel-rule-1.0.csv`.
Evidence: `src/_data/travelRuleEvidence.yml` (all fields checked 2026-12-01; reworded rows re-checked 2026-12-07) plus `networks[]` and `certifications[]` in each record.

| New | Provider | v3.0 (was) | Travel Rule 1.0 | Unrounded | Change | Provisional 1 Dec |
|---|---|---|---|---|---|---|
| 1 | CryptoSwift | 3.9 (#3) | 4.0 | 4.05 | +0.1 | 4.05 |
| 2 | 21 Analytics | 4.1 (#1) | 3.9 | 3.94 | -0.2 | 3.94 |
| 3 | CODE | 3.4 (#9) | 3.6 | 3.55 | +0.2 | 3.61 |
| 4 | Notabene | 4.0 (#2) | 3.4 | 3.42 | -0.6 | 3.42 |
| 5 | WIDTH | 3.4 (#8) | 3.3 | 3.32 | -0.1 | 3.42 |
| 6 | VerifyVASP | 3.8 (#4) | 3.3 | 3.31 | -0.5 | 3.31 |
| 7 | Ospree | 3.5 (#7) | 2.6 | 2.60 | -0.9 | 2.60 |
| 8 | Blockpass | 3.7 (#6) | 2.3 | 2.32 | -1.4 | 2.42 |
| 9 | TRP | 3.7 (#5) | 2.2 | 2.17 | -1.5 | 2.11 |

## What moved between the provisional result of 1 Dec and the final of 7 Dec
- **CODE 3.61 to 3.55:** the row on the address type now scores a record on each transfer. CODE's transfer API has no wallet-type field and the "identification solution" is a news headline only.
- **TRP 2.11 to 2.17:** its docs record an `isSelfHosted` declaration, the same kind of evidence that was already credited to Ospree.
- **WIDTH 3.42 to 3.32 and Blockpass 2.42 to 2.32:** only Travel Rule prices count; both price other products and quote Travel Rule on request. WIDTH moves from #4 to #5, behind Notabene.
- **No change for CryptoSwift, 21 Analytics, Notabene, VerifyVASP, Ospree.** 21 Analytics' requests of 1 Dec were re-checked on public pages and earned no new point (spec, section 6). CryptoSwift's price page says "No setup fee" and none was found in its terms or FAQ. TRP's price page was read in the editor's browser (EUR 2,000 deposit, EUR 100 monthly deduction, EUR 0.10 per message).
- Records corrected on the way: Ospree's docs list its TRISA and CryptoSwift routes as not yet available (read 7 Dec 2026), so `networks[]` and the review copy of Ospree and CryptoSwift no longer call them live. No score effect (the scorer already counted them as 0).
- Not eligible, left out of the ranking: LedgerBrain, Block Infrastructure (reasons below).

The sections below are the working notes of 1 Dec, kept for the record.

With the 1.5-point cap on provider-stated connections (owner, 1 Dec 2026; publication 6 Dec). Without the cap the order was CryptoSwift 3.8, 21 Analytics 3.6, CODE 3.6, WIDTH 3.4, Notabene 3.3, VerifyVASP 3.1, Ospree 2.6, Blockpass 2.3, TRP 2.0.

Not eligible (left out, not scored low): LedgerBrain (no public page shows Travel Rule messaging in IVMS101; its Travel Rule page needs a sign-in) and Block Infrastructure (design partner stage, not generally available).

Calibrated tops (points that give a 5): reach 3 (floor; with the cap no provider passes 3), identification 3.5, wallets 3.5, country rules 3 (floor), data 3.5, integration 3.5, security 3 (floor).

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

- **Scorer fix (1 Dec):** the 4.2 row "live connection to a network that checks its members" now requires that connection to score 0.5 or more in reach (or the provider's own network), as the spec says. Only Ospree changes: its TRISA link is not available yet, so identification drops from 2 to 1 point (2.8 to 2.6).

**Records to fix (they feed the live review pages):** `ospree.yml` shows TRISA and CryptoSwift as live and its directory as a public list; `cryptoswift.yml` shows the Ospree route as live and confirmed. Both contradict Ospree's current docs. Proposed in a separate record-check PR.

## Ties and close calls
- **WIDTH and Notabene tie exactly (3.42381).** Tie rule (added to the spec): the unrounded score, then the reach score, then the name. WIDTH's reach is 3.00 against Notabene's 2.33, so WIDTH is #4.
- 21 Analytics (3.94) and CryptoSwift (4.05) are 0.11 apart; CODE is third at 3.61.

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
