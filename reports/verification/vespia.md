# Vespia: fact re-check 2026-10-18

Record: `src/_data/providers/vespia.yml`

## Changed

- Status: "being integrated into Veriff" → vespia.io still loads, but `/pricing` redirects to Veriff self-serve IDV plans and `/get-started` redirects to Veriff's KYB limited access program (sources 2, 3, 4). Vespia is no longer sold standalone through its own site.
- Acquisition: dated 5 February 2026 (Veriff press release, source 1); team joined Veriff; Veriff targeted commercial availability across its platform by mid-2026. Veriff's KYB sign-up page still says limited access program (source 3).
- Pricing: "about $90 for 50 scans" → vespia.io homepage shows a €99 Starter Package, KYB reports from €35 per report priced by region, and a 7-day free trial (source 2). Veriff publishes no KYB prices (source 4).
- HQ: "Estonia" → Tallinn, Estonia (vespia.io footer, Vespia OÜ; source 2).
- Founders and founding year 2021 confirmed (Veriff press release, source 1).
- Coverage: 300+ jurisdictions confirmed (sources 1, 2, 5); added 1,500+ data points from 5,000+ sources, 4,000+ screening lists, 7,000+ document types from 190+ countries (source 2).
- Features: AI Compliance Officer named Julia AI; added transaction monitoring (source 2).
- Cons: replaced "confirm the long-term independent roadmap" with "standalone sign-up now redirects to Veriff"; added "few public user reviews (2 on G2)".
- User ratings: G2 5.0 from 2 reviews (source 6).

## Removed / unverifiable

- "About $90 for 50 scans" and "Pay-As-You-Go / Subscription" tiers: not found; removed.
- "API, dashboard, and onboarding SDK": not checked in detail; replaced with confirmed onboarding and monitoring features.
- User review themes ("frequently cited" speed, pricing, acquisition uncertainty, company age): not visible on G2; removed.
- vespia.com does not belong to Vespia (redirects to an unrelated tyre retailer); not used.

## Ranking cards

No entries with `slug: vespia` in `src/_data/rankings.yml` (the record's legacy rank claim "#5 in KYB" is not backed by a ranking card).

## Score flag

Yes. Vespia was acquired and its standalone sales path is gone: pricing and sign-up links on vespia.io redirect to Veriff, and Veriff sells KYB through a limited access program. The vespia.io prices may be stale. The editorial score (4.4) treats Vespia as an independent KYB vendor and should be reviewed; consider whether the page should point buyers to the Veriff review instead.

## Follow-up 2026-10-22

### Changed

- Acquisition: "The Vespia team joined Veriff" → Veriff "announced the acquisition" on 5 Feb 2026, terms not disclosed, and said the team "will join" Veriff (source 1). No separate closing notice found; on 22 Oct 2026 the vespia.io banner still reads "Veriff is acquiring Vespia" (source 2). Updated in `what_is[1]`, Ownership fact ("Acquired by Veriff (announced 5 Feb 2026)" → "Acquired by Veriff (announced 5 Feb 2026, terms not disclosed)") and FAQ "Has Vespia been acquired?".
- Sales path re-checked 22 Oct 2026: vespia.io/get-started 302 → veriff.com/kyb-signup; vespia.io/pricing 302 → veriff.com/plans/self-serve (IDV plans from $0.80 per verification, no KYB prices); homepage trial, demo and "Get started free" buttons link to Veriff KYB sign-up; nav "Pricing" link is now "#" (sources 2, 3, 4). Verdict sentence reworded accordingly.
- Pricing: €99 Starter Package, KYB reports from €35 per report by region and 7-day trial still shown on the vespia.io homepage (source 2). Free-trial item value "7 days" → "7 days (trial button leads to Veriff KYB sign-up)"; pricing summary dated 22 Oct 2026.
- Veriff KYB: sign-up page still says "Join our Limited Access Program ... launching mid-2026" (source 3); KYB product page cites data from over 300 jurisdictions, no prices (source 5).
- User ratings: added Capterra 5.0 from 2 reviews (source 7, new). G2 unchanged at 5.0 from 2 reviews (source 6). Con "Few public user reviews (2 on G2 as of October 2026)" → "Few public user reviews (2 each on G2 and Capterra as of October 2026)".

### Removed / unverifiable

- Resolved notes removed: vespia.com domain (link.url correct), no certifications claimed, old "$90 for 50 scans" price.
- Still unverifiable: deal closing date; whether the vespia.io prices can still be bought (all purchase paths go to Veriff; Capterra says "Free trial not available"); Veriff KYB general availability; Estonian register entry for Vespia OÜ (registry search blocked to our tools).

### Ranking cards

- No entry with `slug: vespia` in `src/_data/rankings.yml`; nothing to correct.

### Score flag

- No new finding. The 2026-10-18 flag stands: standalone sales path gone, prices on vespia.io possibly stale, product sold through Veriff's limited access KYB program.

## Follow-up 2026-10-25 (KYB)

### Changed

- Features aligned with `capabilities.kyb_*` (re-checked 2026-10-25). Veriff's KYB page (source 5) names register data from 300+ jurisdictions, 1,500 data points from 5,000 sources, sanctions and watchlist screening of individuals and businesses, and combining KYB with Veriff KYC and AML; the KYB sign-up page (source 3) mentions "ownership". Neither mentions PEP, adverse media, ongoing monitoring, document checks or transaction monitoring.
  - "UBO (ultimate beneficial owner) verification." → "Ownership checks, per Veriff; vespia.io says it identifies UBOs, shareholders and directors."
  - "PEP, sanctions and adverse-media screening against 4,000+ lists, with ongoing monitoring." → sanctions and watchlist screening per Veriff; PEP, adverse media, 4,000+ lists and daily monitoring now attributed to vespia.io (source 2, still online) with "Veriff's KYB pages do not mention these".
  - Julia AI and "User onboarding with document checks (7,000+ document types from 190+ countries) and transaction monitoring" folded into that vespia.io-attributed line.
  - Added "Veriff says its KYB can be combined with Veriff KYC and AML" (source 5).
  - Register and data-point lines now cite Veriff as well as Vespia.
- Pro "Julia AI compliance officer adds automated AML risk assessment" → "Ownership checks and sanctions screening of businesses, per Veriff". The "AI compliance officer for AML risk assessment" wording was not found on vespia.io, which says Julia AI gives suggestions to make AML compliance smoother. Pros and cons stay 3 and 3.
- Checked with no change needed: tagline, seo.description, verdict, what_is, faq, user_reviews.
- `verification_notes`: added the 2026-10-25 KYB features note. `updated` → 2026-10-25; `last_verified` unchanged.

### Ranking cards

- No entry with `slug: vespia` in `src/_data/rankings.yml`; nothing to correct.

## v3.1 fields 2026-11-05

### Added
- `pricing.model`: published core (KYB report from €35), minimum null (Starter billing period not stated), trial null (7-day trial on vespia.io, but the button goes to Veriff's limited access program and Capterra says no trial) (2).
- `integration`: docs_public yes (8); sdk_web yes, Web SDK (2); sandbox yes, development environment with its own sign-up (8); no_code yes, dashboard onboarding link (8); sdk_ios, sdk_android, support_hours not_disclosed.
- `coverage`: countries 190, document_types 7,000, per vespia.io (2); non_doc not_disclosed.
- `track_record.ownership`: changed_disclosed, Veriff acquisition (1). `incidents`: none found for Vespia.
- `capabilities` (missing standard keys, all per vespia.io, source 2): identity_verification, sanctions_pep, adverse_media, transaction_monitoring, case_management yes. New: liveness yes (2); injection_detection, reusable_id, data_residency not_disclosed.
- Source 8 added.

### Still not_disclosed
- iOS and Android SDKs, support hours, non-document checks, kyb_monitoring, kyb_documents.

### Score flag
- Product absorbed into Veriff (acquisition Feb 2026; sign-up and pricing route to Veriff). vespia.io feature and pricing claims may be stale; v3.1 breadth and pricing rest on them.
- v3.1 draft: 4.4 -> 3.5 (100% scored).


## v3.1 breadth keys 2026-11-05

- ongoing_monitoring: yes, source 2 (vespia.io: "Daily PEP, sanction, and adverse media monitoring")
- kyb_monitoring: not_disclosed -> yes, source 2 (vespia.io: "Continuous UBO monitoring" with real-time alerts)
- kyb_documents: not_disclosed -> yes, source 2 (vespia.io: "Access original documents" from commercial registers)
- unchanged not_disclosed: video_ident (liveness task on camera only), reusable_id
- Flag: vespia.io still says "Veriff is acquiring Vespia" (in progress), while the record FAQ says Vespia is now part of Veriff after a February 2026 acquisition. Not changed; owner to confirm.

## Full re-check 2026-12-16 (Chrome): review replaced by a status page

- Estonian e-Business Register: Vespia OÜ (16017942) Deleted, 10.06.2026. Creditinfo: merged into Veriff OÜ (12932944), effective 10.06.2026; former names KYC consulting OÜ (28.07.2020 to 08.03.2021) and KYB Platform OÜ (to 21.12.2021).
- www.vespia.io and vespia.io open veriff.com (Business Verification); vespia.io/pricing opens veriff.com. The EUR 99 package, EUR 35 report and 7-day trial are no longer published.
- Still up: vespia.io/developers (coverage table dated 27 Aug 2026); my.vespia.io/sign-up opens the sign-in form.
- G2 5/5 (2). Capterra not read (bot check).
- Removed: score 4.0, score breakdown, IDV and liveness category scores, capabilities, prices, pros and cons, KYC Pricing Index row.
