# Mitek: new review (2026-12-14)

New record `src/_data/providers/mitek.yml`, built from public sources checked on 14 Dec 2026. `link.type: none`. Review 6/12 of the roadmap (with Experian CrossCore).

## Second pass, 14 Dec 2026 (every source reopened in the owner's Chrome or as the primary PDF)
- Fixed: NASDAQ "since the 1990s" had no source (now: public company, from the FY2026 release); "hundreds of documents globally" is not on the current MiVIP page (removed); the NFC page now redirects to a face comparison page, so NFC rests on the MiSnapNFC SDK docs; the live llms.txt no longer carries HQ or certifications (HQ now from SEC EDGAR: 770 First Avenue, San Diego; SOC 2 and ISO 27001 from the about page); re-verification source moved to the MiVIP page.
- Found: a public MiSnap Web SDK on GitHub (web SDK now yes), a risk score that decides whether AML screening runs (risk_scoring yes), MiPass also has an Unlimited plan; rule authoring in Check Fraud Defender is not described, so fraud_rules is partial.
- iBeta PDFs opened: Level 1 (31 Dec 2019, IDLive Face 1.9.0, 675 attacks per device) and Level 2 (30 Sep 2020, 1.16.0, 1,500 attacks), 0% attack success, Galaxy S8 Plus and iPhone 6S Plus.
- Live DVS register: MiVIP, role Identity, codes Right to Work, DBS, Right to Rent.
- Scores after the pass: v3.1 3.8 (was 3.7: web SDK found), IDV 3.5, Liveness 3.0 (#16), Fraud 2.1.

## Confirmed (register or lab list)
- iBeta list (cert-watch snapshot 13 Dec 2026 and the list page, 14 Dec 2026): two entries under ID R&D, a Mitek company since 2021. IDLive Face 1.9.0 Level 1 (31 Dec 2019) and IDLive Face 1.16.0 Level 2 (30 Sep 2020). Nothing under Mitek.
- UK DVS register (cert-watch snapshot of the register CSV, 13 Dec 2026): Mitek Systems inc., MiVIP, certified 11 Sep 2026, expires 6 Oct 2029. Roles and codes are not in the snapshot.

## Vendor-stated
- ISO/IEC 27001 (Mitek names MSECB as certifier), AICPA SOC badge (type not stated).
- Digital Fraud Defender: injection, template and deepfake detection; no lab result found.
- 7,000+ organizations, 1.3B+ identities verified; check consortium of 8,500+ financial institutions.

## Not used
- DHS RIVTD 2024 Track 3 (ID R&D as PAD-P9): RIVTD is not RIVR, no alias in our RIVR snapshot.
- NIST FATE PAD 2023 (NIST IR 8491): report tables not opened, no bonus.
- CITeR LiveDet-Face 2026: a competition, not a lab letter.
- Id Valid app listing (2020, "180+ countries"): too old for coverage.

## Pricing
- No price on Mitek's site. AWS Marketplace: Mobile Verify 12-month contract $80,000, overage $0.01 per unit, included volume not stated (third_party). MiPass Starter plan described without figures.

## Scores (generated, nothing written to category_scores)
- v3.1: 3.8 after the second pass (Fraud defense 4.5, Pricing 2, Coverage n/d, Breadth 4, Integration 4, Trust 5). Scored weight 85%: no country or document count published.
- IDV 1.0 (dry run): 3.4, below the top 10 cut (KYCAID 3.6).
- Liveness 1.1 (dry run): 2.8, #17. The Level 2 letter is 74 months old and injection detection is documented, not lab-tested.
- Fraud 1.0 (dry run): 2.2 (eligible through onboarding fraud), below the top 10.

## Ranking cards
- UK: added at #6 (owner decision 14 Dec 2026), after SmartSearch on the unrounded v3.1 score (3.794 vs 3.800), no award (2026 awards fixed on 1 Dec). UK page now 11 providers; quick answer count, DBS count, price count, register FAQ and certificate range updated. UK ranking: Mitek qualifies by the DVS rule (MiVIP on the register); v3.1 3.8 would tie SmartSearch (3.8), above Onfido (Entrust) (3.6). Owner to decide.

## Logo
- Tile and wordmark from the owner's image (106 x 32 px). A larger or SVG file would be sharper.
