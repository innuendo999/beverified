# Experian CrossCore: new review (2026-12-14)

New record `src/_data/providers/experian-crosscore.yml`, built from public sources checked on 14 Dec 2026. `link.type: none`. Review 6/12 of the roadmap (with Mitek). Scope: the CrossCore platform and the Experian services it runs (Precise ID, FraudNet, NeuroID, Doc Capture, UK Identity Connect). KYC360 keeps its own review.

## Confirmed
- UK DVS register (cert-watch snapshot of the register CSV, 13 Dec 2026): Experian Limited, Identity Connect and Device Intelligence and Behavioural Biometrics, certified 24 Nov 2026, expire 29 Nov 2029. The Identity Connect product sheet says it integrates via the CrossCore API. **Owner to confirm** that this counts for the platform review (it adds the trust framework point in v3.1 and IDV).
- Developer portal (owner's Chrome, 14 Dec 2026): CrossCore Identity & Fraud shows "Contact Us" and "API Info" only, no public API docs. WebFetch is blocked by robots there.

## Vendor-stated
- Experian plc: key business areas certified to ISO 27001 and PCI DSS, units not named.
- Precise ID: 9 of the top 10 US banks, 2,000+ organisations. NeuroID: behavioural signals for bots, account takeover and coached users.

## Partners, not scored as Experian's
- Document, selfie and liveness checks: Mitek and IDVerse (UK G-Cloud listing), Incode (North America, since Aug 2025). Their lab results stay theirs.
- Serasa Experian (Brazil) has iBeta Level 1 and 2 letters for "Liveness Serasa"; not described as part of CrossCore.

## Regulatory action, not added (owner to decide)
- CFPB v. Experian Information Solutions, Inc. (filed 7 Jan 2025, C.D. Cal. 8:25-cv-00024): FCRA claims about consumer credit report disputes. Dismissed with leave to amend on 6 Aug 2025; second amended complaint 22 Aug 2025; motion to dismiss time-barred claims denied 22 Oct 2025. That is the latest step we found; the status in December 2026 was not checked. It is about the credit bureau, not CrossCore, but the same US entity sells CrossCore. If added to `incidents.yml`: Trust -1 in v3.1 (2.7 to about 2.6) and in Fraud 1.0.

## Pricing
- No price on Experian's site. UK G-Cloud: document verification with facial comparison (Mitek and IDVerse, via CrossCore) £0.65 to £1.50 a unit (third_party).

## Scores (generated, nothing written to category_scores)
- v3.1: 2.7 (Fraud defense n/d, Pricing 2, Coverage n/d, Breadth 3, Integration 2, Trust 4.5). Scored weight 60%: no own liveness and no coverage count. The identity rubric fits an orchestration platform poorly; Fraud 1.0 is the fairer view.
- Fraud 1.0 (dry run): 2.9, would rank #9 of the top 10 (above Socure 2.7; Quantexa 2.5 would drop out).
- IDV 1.0 (dry run): 2.6, below the top 10.

## Ranking cards
- None added. No ranking changed in this PR (owner decision).

## Logo
- Tile and wordmark from the owner's image (Experian group logo), black bars and white background removed.
