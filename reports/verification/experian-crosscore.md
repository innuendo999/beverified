# Experian CrossCore: new review (2026-12-14)

New record `src/_data/providers/experian-crosscore.yml`, built from public sources checked on 14 Dec 2026. `link.type: none`. Review 6/12 of the roadmap (with Mitek). Scope: the CrossCore platform and the Experian services it runs (Precise ID, FraudNet, NeuroID, Doc Capture, UK Identity Connect). KYC360 keeps its own review.

## Second pass, 14 Dec 2026 (every source reopened in the owner's Chrome or as the primary PDF)
- The G-Cloud 14 listing with £0.65 to £1.50 a unit is gone. The G-Cloud 15 service (886193241632038) and its pricing PDF (January 2026) now give Experian's own UK public sector prices, read page by page (figures not stored, see below). A summary tool had misread the columns, which is why the table was read by eye. The PDF footer says its contents are private and confidential, though Experian published it on the public marketplace. **Owner decision 14 Dec 2026:** link to the list, show no figures.
- CFPB page (read 14 Dec 2026): status "Pending Litigation"; answer filed 3 Nov 2025.
- NeuroID page has no "headless browser" wording (fixed: bots detected by framework such as Puppeteer and Stealth). Incode is "announced in August 2025" (the post says "will be offered"), not "since 2025". Doc Capture: 2022 sheet says hosted entirely by Experian with a selfie match; the current page says hosted or on-site.
- Experian plc data security page also names annual SOC 2 reviews (vendor-stated, type not given).
- Live DVS register: Identity Connect roles Identity, Attribute, Orchestration, Component, codes Right to Work, Right to Rent, DBS; Device Intelligence and Behavioural Biometrics, Component.
- Scores after the pass: v3.1 2.7, Fraud 2.9, IDV 2.6 (Fraud later 2.8, see Ranking cards).

## Confirmed
- UK DVS register (cert-watch snapshot of the register CSV, 13 Dec 2026): Experian Limited, Identity Connect and Device Intelligence and Behavioural Biometrics, certified 24 Nov 2026, expire 29 Nov 2029. The Identity Connect product sheet says it integrates via the CrossCore API. Owner decision 14 Dec 2026: counts, with the service names in the certificate text.
- Developer portal (owner's Chrome, 14 Dec 2026): CrossCore Identity & Fraud shows "Contact Us" and "API Info" only, no public API docs. WebFetch is blocked by robots there.

## Vendor-stated
- Experian plc: key business areas certified to ISO 27001 and PCI DSS, units not named.
- Precise ID: 9 of the top 10 US banks, 2,000+ organisations. NeuroID: behavioural signals for bots, account takeover and coached users.

## Partners, not scored as Experian's
- Document, selfie and liveness checks: Mitek and IDVerse (UK G-Cloud listing), Incode (North America, since Aug 2025). Their lab results stay theirs.
- Serasa Experian (Brazil) has iBeta Level 1 and 2 letters for "Liveness Serasa"; not described as part of CrossCore.

## Regulatory action (owner decision 14 Dec 2026: shown, not deducted)
- CFPB v. Experian Information Solutions, Inc. (filed 7 Jan 2025, C.D. Cal. 8:25-cv-00024): FCRA claims about consumer credit report disputes. Dismissed with leave to amend on 6 Aug 2025; second amended complaint 22 Aug 2025; motion to dismiss denied 22 Oct 2025; answer filed 3 Nov 2025; CFPB lists it as Pending Litigation (14 Dec 2026). It is about the credit bureau, not CrossCore, but the same US entity sells CrossCore. Added to `incidents.yml` as `experian-crosscore-2025-01`, `counted: false`, new reason `other_business_line` (another business of the group).

## Pricing
- No price on Experian's site. UK G-Cloud 15 price list linked, no figures shown (owner).

## Scores (generated, nothing written to category_scores)
- v3.1: 2.7 (Fraud defense n/d, Pricing 2, Coverage n/d, Breadth 3, Integration 2, Trust 4.5). Scored weight 60%: no own liveness and no coverage count. The identity rubric fits an orchestration platform poorly; Fraud 1.0 is the fairer view.
- Fraud 1.0: 2.8 after the strict reading of PR #414 (step-up at account opening is not a payment intervention).
- IDV 1.0 (dry run): 2.6, below the top 10.

## Ranking cards
- Fraud Prevention: added at #9 (owner decision 14 Dec 2026), Fraud 2.8 written to `category_scores.fraud-prevention`; Quantexa (2.5) leaves the top 10. **PR #414 (open) re-checks and reorders the whole ranking; under its scorer Experian is also 2.8 and would sit at #10 (after ComplyAdvantage 3.1, above Quantexa 2.6). Whichever PR merges second must re-place Experian: #10 in #414's order.** Scam FAQ now names Experian CrossCore instead of Quantexa. No award (2026 awards fixed on 1 Dec).
- UK: Experian also qualifies by the DVS rule (Identity Connect) but was not added: owner to decide.

## Logo
- Tile and wordmark from the owner's image (Experian group logo), black bars and white background removed.
