# Re-check of the oldest records, batch 2: 2026-12-16

Complead, AML Watcher, Verified, Sanction Scanner and KYC Hub. Read in the owner's Chrome on the vendors' live pages, plus Companies House and G2. Data batch: `scripts/aml-data/recheck-2026-12-16-b2.json`. Scores below are dry runs, not applied.

## Wrong on the live site until now

| Provider | Was | Now |
|---|---|---|
| Sanction Scanner | Starter plan €990 a month | Pricing page returns 404, no price on the site. Left the KYC Pricing Index |
| Complead | Screening priced at €990; API docs cover screening only | No prices; public docs (docs.complead.ai) cover screening, transactions, KYB and cases |
| AML Watcher | Pricing page shows no prices | Basic from $95 and Premium from $450 a month. Joins the KYC Pricing Index. Prices are filled in by script, so earlier automated reads missed them |
| KYC Hub | Cloud only, API docs unreadable, data source and matching controls not described | On-premises possible, public API reference, own data, transliteration, sandbox tuning, maker-checker, payment screening |

## Other changes

- AML Watcher: the Basic plan leaves out aliases, relatives and associates, whitelisting, risk engine and bulk screening. Shown as a con. G2 4.7 to 4.6.
- KYC Hub: site rebuilt; OpsFlow name and the 100+ templates claim not found, removed. The "SOC 2 aligned" wording was not found either, so that con was replaced.
- Verified: sanctions lists named (EU, UN, OFAC, UK), daily updates, four-eyes approval, CEO since January 2026, SverigeID not supported yet. Stays on v3.0.
- Complead and Sanction Scanner: on-premises and US region for Complead, the trial starts after a one-to-one session (so the sandbox counts as partial, not self-serve).

## Scores (dry run, waiting for the owner)

| Provider | v3.1 now | v3.1 new | AML 1.0 now | AML 1.0 new | Why |
|---|---|---|---|---|---|
| AML Watcher | 4.1 | 4.6 | not ranked | 4.7 (4.700) | Prices published with a trial |
| KYC Hub | 3.6 | 4.3 | 2.4 (#11) | 4.5 (4.475) | Documents far more; all vendor-stated |
| Complead | 4.3 | 3.9 | not ranked | 4.3 (4.275) | Price gone, sandbox not self-serve |
| Sanction Scanner | 4.1 | 3.8 | not ranked | 4.2 (4.150) | Price gone |

ComplyAdvantage, the current AML #1, is 4.675 on October data. Complead's KYB score would go from 3.0 to 2.9.

## For the owner

1. AML Watcher would pass ComplyAdvantage by 0.025 before rounding. ComplyAdvantage was last read on 2026-10-22, so it should be re-read before #1 changes.
2. Complead and Sanction Scanner are one company and one screening engine. Listing both would give one vendor two places.
3. ISO certificates of Complead and Sanction Scanner carry `status: confirmed`, and the reviews say "confirmed with the issuer". The PDFs were opened, but they do not name the issuing body, so nothing was confirmed with an issuer.
4. AML Watcher names the UK list only in its sanctions page description. With three lists credited instead of four the sub-score stays 5.

Not re-opened: Capterra, Trustpilot, Gartner, CB Insights, Mastercard, Foreks, Dünya, Paradergi, Chartis. They keep their October date in `sources[]`.
