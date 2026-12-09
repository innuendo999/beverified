# HyperVerge: new review (2026-12-09)

New record `src/_data/providers/hyperverge.yml`, built from public sources checked on 9 Dec 2026. `link.type: none`.

## Confirmed (opened ourselves)
- BixeLab PAD Level 3 letter, issued to HyperVerge Technologies Private Limited: HyperKYC SDK with HyperVerge FAS, Android v2.10.0, iOS v1.6.1, report 8 Oct 2026, 150 Level C attacks, APCER 0%, BPCER 4% per transaction and 0% per user.
- BixeLab injection attack letter: Android v2.12.1, iOS 1.6.1, Web v11.0.0, report 12 Oct 2026, "Substantial", aligned with CEN/TS 18099 (not NVLAP-accredited), 630 transactions rejected, BPCER 1.33%.
- iBeta list and letter: Level 1, 25 Jun 2021 (HyperVerge Liveness 1.9.6). No Level 2 entry under HyperVerge.

## Vendor-stated
- ISO/IEC 30107-3 Level 2 (Feb 2024, lab not named), SOC 2 (badge, type not stated), ISO/IEC 27018 (badge). No ISO 27001 claim found.
- 195+ countries, 2B+ verifications, 500+ enterprises, $1.1M raised.

## Browser re-check in Chrome (9 Dec 2026)
- documentation.hyperverge.co sends every page we tried to the dashboard sign-in. Older REST API docs and SDK repositories are public on GitHub, so `docs_public` stays yes with that note; the web SDK guide is behind the sign-in.
- Footer badges (hyperverge.co/us/): GDPR Ready, ISO 27001:2013, AICPA SOC 2, FATF. Added ISO/IEC 27001:2013 as vendor-stated; the 2013 edition lost validity on 31 Oct 2025 (IAF MD 26). No security or trust page exists.
- Pricing page unchanged: Start, Grow, Enterprise, custom prices, one-month sandbox trial; it lists NFC reading and "Verified 100+ countries IDs from Govt" (the workflow builder page says 195+).
- US visitors are redirected to /us/, which now leads with small business underwriting.
- Scores unchanged: v3.1 3.8, eKYC 3.4, Liveness 3.8.

## Not used
- DHS RIVTD 2024 Track 2 claim (press profile): RIVTD is not RIVR and no alias was matched.
- AWS Marketplace usage prices shown as a third-party listing only; pricing.model stays `none`.

## Scores (generated)
- v3.1: 3.8 (Fraud defense 5, Pricing 2, Coverage 3.5, Breadth 4, Integration 5, Trust 3).
- eKYC 1.0: 3.4 (would rank #9 of the eKYC top 10, ahead of Fourthline 3.3; Veriff 3.2 would drop out). Block written to the record; ranking not changed in this PR (owner decision).
- Liveness 1.1: 3.8, rank range #2 to #3 (would rank #2; Veridas 3.2 would drop out of the top 10). Block written; ranking not changed in this PR (owner decision). Retention point rests on the pricing page's data retention window per plan (14 to 90 days); deletion is implied, not described.
- IDV 1.0 (dry run only, not written): 4.0, would rank #5 and push KYCAID (3.6) to #11.

## Ranking cards
- India: added at #2 (v3.1 3.8, between KYCAID 4.1 and Onfido 3.6). No award (2026 awards fixed on 1 Dec).

## Owner decision (9 Dec 2026)
Not added to the eKYC, Liveness or Identity Verification rankings, although the scores would place it there; India only. Category score blocks stay in the record.
