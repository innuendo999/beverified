# New review: Daon (2026-12-22)

Read live in the owner's Chrome: 25+ pages of daon.com (new site since autumn 2026), docs.trustx.com, status.trustx.com, trust.daon.com, the AWS Marketplace listing, the UK DVS register and NIST's FATE age estimation page. PDFs: iBeta letters (2021, 2022), DEKRA certificate, Daon's practice statement.

## Scores

Written: overall v3.1 = 4.2. Everything below is a dry run: `category_scores`, `rankings.yml` and page copy are not changed. The owner decides.

| Ranking | Score | Place | Note |
|---|---|---|---|
| Identity Verification (IDV 1.0) | 4.1 | #9 by the scorer, level with Jumio 4.1 | Yoti is in the scorer's list but not on the page |
| Liveness 1.1 | 3.6 | #7, range #6 to #8 | first pass said 3.4 and #11: it missed the BPCER result Daon publishes |
| eKYC 1.0 | 4.0 | #7 | NFC is its only extra route; EUDI Wallet and eID are planned |
| Age Verification 1.0 | 3.4 | #7 | photo ID and own estimator, two methods |
| KYC 1.0 | 3.1 (3.075) | not placed | rule open: it is not stated whether ID checks and screening come in one contract |
| UK | overall 4.2 | would be placed by v3.1 | both services on the DVS register, Right to Work and Right to Rent, no DBS |

Not eligible: Know Your Agent (Daon says it is developing it), KYB (no registry product found), iGaming (no gambling page, no named database source), Budget KYC (no price per check).

## Places on the pages (branch `ranking/daon`)

The scorers also count Yoti (Identity Verification) and HyperVerge (Liveness), which are not on those pages, so the page places are one higher than in the table: Identity Verification #8 of 32, eKYC #7 of 10, Age Verification #7 of 15, Liveness #6 of 10, UK #3 of 13. KYC is not written.

## Second pass, same day

- BPCER: practice statement 1.2 quotes the 2022 iBeta test as APCER 0% and BPCER 0%. Under Liveness 1.1 a vendor quoting the lab report counts (Shufti Pro precedent, `docs/liveness-lab-protocols.md`). Genuine users 3 to 4. If the owner wants the letter itself, Liveness goes back to 3.4 and #11.
- Removed "more than 2 billion identities": the About page and the homepage give different totals (2+ billion secured; 200M+ protected).
- Owner and CEO now cite the leadership page; the About page does not name them.
- User review theme corrected: the reviewer says tickets are hard to get resolved, not slow to close.
- iBeta list (cert-watch snapshot, 292 letters, newest 21 Nov 2026): no newer Daon letter.
- Confirmed again on live pages: UK DVS register, NIST listing daon-002, DEKRA certificate, AWS price, Early Access rules, retention of 1 to 90 days, Regula in the docs.
- Not opened again: the ISO 27001 certificate viewer (read by eye in the first pass) and G2 itself (rating read on AWS).

## Points that decide the score

- NIST FATE age estimation (daon-002) gives +0.5 in Fraud defense, the same rule as for other providers.
- The practice statement plans CEN/TS 18099 (High) and ISO/IEC 19989-3 tests before the end of 2026. A published letter would raise Liveness and IDV.
- A public or self-serve trial, a full web SDK or a named data source would each raise at least one ranking.

## Not used

- G-Cloud 14 price range and free trial for xProof: still in search results, but the listing is gone and the marketplace has no Daon service on 22 Dec 2026.
- Vendor speed and accuracy figures, analyst reports, awards.

## To ask Daon

- Which supplier reads ID documents today? The docs show a Regula processor; the practice statement names only AWS.
- Is sanctions and PEP screening part of the Daon contract, and from which data supplier?
- Date for EUDI Wallet and eID support; SOC 2 report; sub-processor list; a newer iBeta letter.
