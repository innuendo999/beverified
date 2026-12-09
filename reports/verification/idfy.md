# IDfy: new review (2026-12-09)

New record `src/_data/providers/idfy.yml` (Baldor Technologies Pvt Ltd), built from public sources checked on 9 Dec 2026. `link.type: none`. Removed from `tracked.yml` ("Review coming").

## Confirmed (opened ourselves)
- iBeta Level 1 letter, 19 Sep 2023: IDfy Liveness 3.0 with backend face-liveness-service v2, 900 attacks, APCER 0%. No other IDfy entry on iBeta's list.

## Vendor-stated
- ISO/IEC 27001 ("certified by BSI", badge ISO 27001:2022; certificate not opened), SOC 2 Type II (own press release, Feb 2025).
- 7 countries, 500+ clients, 70M+ verifications a month, 50K+ video KYC calls a day.
- Monitoring, case management and risk scoring: module names on IDfy's own AWS Marketplace listing for ProfileIQ.

## Removed / unverifiable
- No pricing page found. The ProfileIQ AWS listing shows $0.002 per 12-month contract per module, not usable as list prices; not shown.
- "No SDK" claim dropped: the integration support page that said so returns 404 in Chrome (9 Dec 2026). No IDfy SDK found on its site, the Eve API docs or GitHub, so SDKs are `not_disclosed`.
- "DigiLocker under its own requestor licence" dropped: the DigiLocker page now redirects to a use-case page that does not say it.

## Browser re-check in Chrome (9 Dec 2026)
- Eve API docs open without a login; API Central sign-in still says no credit card is needed for the trial.
- Homepage badges: ISO 27001:2022, AICPA SOC 2, iBeta Certified; the BSI line is on the face compare page.
- New sources replace redirected pages: the API suite overview (PAN and Aadhaar tampering, database checks, CKYC, KRA, MCA, GST) and the identity verification and video KYC use-case page (Aadhaar XML, DigiLocker, audit trails, risk scoring). `doc_forensics` and `audit_trail` now yes.

## Scores (generated)
- v3.1: 3.0 (Fraud defense 3, Pricing 2, Coverage 2, Breadth 4, Integration 4, Trust 3).
- eKYC 1.0: 3.0 after the browser re-check (was 2.9; still outside the top 10). Liveness 1.1: 2.0 (#25). IDV 1.0 dry run: 2.7 (not written).

## Ranking cards
- India: added at #5 (v3.1 3.0, between Trulioo 3.1 and Signzy 2.6). No award.

## Owner decision (9 Dec 2026)
Not added to the eKYC, Liveness or Identity Verification rankings, although the scores would place it there; India only. Category score blocks stay in the record.
