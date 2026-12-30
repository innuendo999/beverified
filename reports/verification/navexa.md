# Navexa AgeCheck: new review (2026-12-28)

New record. Paid fast-track review. Payment changes the date and the links only. Pages opened in Chrome on 28 Dec 2026; own test account (support@beverified.org).

## Scores

- v3.1: **2.7** (`scripts/rescore.mjs`).
- Age Verification 1.0: **2.1** (2.050), #15 of 15; #14 Regula 2.5 as stored (2.7 if the scorer were run for every record today).

| Age Verification 1.0 criterion | Score | Why |
|---|---|---|
| Methods 20% | 3 | records check and photo ID, both run by Didit (0.35 each), automatic step-up, reusable pass |
| Robustness 25% | 1 | no age estimation, so no liveness points (Regula precedent: `partial`); no buffer, no injection detection described |
| Assurance 25% | 1 | no certificate |
| Privacy 15% | 3 | store gets pass or fail; photos kept zero days |
| Pricing 5% | 3 | $0.49 |
| Integration 10% | 3.5 | test mode, hosted page, CSV export |

Judgement call: `age_appeal` is `partial`, because the store reviews a failed check, not Navexa. With `yes` the score would be 2.15.

## Tested in our account

| Check | Result |
|---|---|
| 22 Dec, ID route, Pass | passed |
| 28 Dec, records check, adult, last name Match | not confirmed, moved to the ID step, simulated Pass |
| 28 Dec, ID route, Underage | failed, "You must be 21 or older" |
| 28 Dec, records check, born 2010 | failed at once |
| Override of the under-age result | refused |

Not tested: live camera check, a records check that passes, WooCommerce and Medusa plugins.

## Ask Navexa

- The docs say the test last name Match passes the database check; ours did not.
- The cost page says the dashboard has no export of verification records; the dashboard has one.

## Independent review, 28 Dec 2026 (facts, copy, scoring, screenshots)

- Fixed: the name on the ID is not compared at WooCommerce checkout (now the first con); the underage page differs by route; the records check needs an order shipped to the home address; when the daily caps end; PACT Act and Shopify answers.
- `liveness` changed from partial to yes, run by Didit (Ondato and FaceTec precedent): overall 2.6 to 2.7. Age score unchanged.
- Rank #15 holds under every single-key alternative (age score 1.9 to 2.4).
- Open for all records, not changed here: Daon is eligible but not listed (PR #473); stored age scores of Yoti, Ondato, Regula and Socure are older than their data.

## Re-check of the name match limit, 2026-12-29

- https://navexa.co/age-verification: with the WooCommerce plugin, the check at Place order does not compare names; the pass is tied to the checkout and its ship-to address. A check for a held or already placed order compares the last name on the ID with the billing name.
- https://agecheck.navexa.co/docs: `DOCUMENT_NAME_CHECK_NONE`, the setting for a check started before the order exists, is described as letting any adult's ID pass. A check created after the order always compares the name.
- WordPress.org plugin page (1.1.1): the check before payment is the default.
- Limits of this check: read in the vendor's documentation, not tried in a WooCommerce store. It concerns the photo ID route only; the data check uses the billing name. The selfie must match the ID, so the other adult has to take part.
- Con 1 and the FAQ answer reworded to say this. No score change.
