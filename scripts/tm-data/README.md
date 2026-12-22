# Transaction Monitoring 1.0: evidence log

Evidence for `docs/scoring-transaction-monitoring.md` is in `src/_data/tmEvidence.json`. Notes on how it was collected.

Working notes for `docs/scoring-transaction-monitoring.md`. The ranking page reads the evidence file; the scores are written by `scripts/rescore-tm.mjs --write`.

- `basis: docs` = read in product documentation. `basis: product_page` = stated by the vendor on a marketing page.
- `open` = fields not found yet. Unread is not "no": search the vendor's docs before scoring one of them as absent.
- `eligible: null` = not decided.

## Record fixes found on the way (22 Dec 2026)

- Sumsub source 42 returns 404.
- LexisNexis source 7 (G-Cloud listing 229039507675577) returns 404; monitoring and case management both rest on it.
- Jumio: the transaction monitoring product address redirects to a general AML page.
- Horus Checks: source 8 has no payment monitoring, while the record says "yes".
- SmartSearch: "yes" rests on "transaction screening in AML check", which is not monitoring.

## Second pass (22 Dec 2026)

- Every scored field now has a value for all 28, except `status_page`, `exit_terms` and `webhooks` for some vendors: these move a score by 0.1 at most and are listed in `open`.
- `basis: search` = the public site and docs were searched for the feature and nothing was found.
- KYC Hub: the API reference is on dashboard.kychub.com, not www.kychub.com. It covers crypto transaction monitoring only.
- ComplyAdvantage and MemberCheck: the open API docs cover screening only, so they earn nothing here for monitoring docs.
- Shufti's developer docs show a bot check after several quick page loads: read them slowly, by hand.

## Third pass, after the independent critique (22 Dec 2026)

- Evidence taken from other products (identity checks, name screening, company checks) was replaced with evidence about monitoring, or removed.
- `price` is set for every ranked provider. `basis: record` = taken from the provider record, not reopened today.
- `docs` in the report = share of earned evidence that comes from open documentation. The ranking page has to show it.
- Bank systems (rule 7) stay here with `eligible: false`; their fields are kept.
