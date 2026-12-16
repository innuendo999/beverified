# Re-check of the oldest records, batch 2: 2026-12-16

Complead, AML Watcher, Verified, Sanction Scanner and KYC Hub. Read in the owner's Chrome on the vendors' live pages, plus Companies House and G2. Data batch: `scripts/aml-data/recheck-2026-12-16-b2.json`.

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

## Scores (approved by the owner on 16 Dec 2026, held until every provider is re-checked)

| Provider | v3.1 | AML 1.0 | Why |
|---|---|---|---|
| ComplyAdvantage | 4.2, dry run 4.4 not applied | 4.7 to 4.9 (#1) | Re-read first: approval steps, non-Latin matching, 3-day trial |
| AML Watcher | 4.1 to 4.6 | new, 4.7 (#2) | Prices published with a trial |
| KYC Hub | 3.6 to 4.3 | 2.4 to 4.5 (#11 to #3) | Documents far more; all vendor-stated |
| Complead | 4.3 to 3.9 | new, 4.3 (4.275, #5 after Sumsub 4.300) | Price gone, sandbox not self-serve |
| Sanction Scanner | 4.1 to 3.8 | not listed | One company with Complead |

Complead KYB 1.0: 3.0 to 2.9. Awards unchanged. A ready version with the new order and cards is on branch `recheck/scores-pending`.

## ComplyAdvantage (re-read the same day)

- The $99 Starter price holds for yearly billing only; month to month it is $119. Agentic starts at $149 or $179. Every tier is priced on the Starter plan page.
- 3-day free trial with a card. Overage is 1.5 times the per-unit rate. The AI agents guide said no separate Agentic price was shown; corrected.
- G2 4.3 (107) to 4.4 (111).

## Decisions and open points

1. Owner: list only Complead in AML, not Sanction Scanner.
2. Owner: ISO certificate status of Complead and Sanction Scanner stays `confirmed`.
3. Open: ComplyAdvantage overall 4.2 to 4.4 and Fraud 3.1 to 3.2 (dry runs).
4. Open: with the new data RelyComply and Verified pass the KYB entry rules on a dry run (1.9 each), on old keys only. Not added.
5. `rescore-kyb.mjs --write` now takes slugs and keeps the `category_scores:` header when another block follows.

Not re-opened: Capterra, Trustpilot, Gartner, CB Insights, Mastercard, Foreks, Dünya, Paradergi, Chartis. They keep their October date in `sources[]`.
