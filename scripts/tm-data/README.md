# Transaction Monitoring 1.0: evidence log

Working notes for `docs/scoring-transaction-monitoring.md`. Nothing here is a score and nothing here reaches the site.

- `basis: docs` = read in product documentation. `basis: product_page` = stated by the vendor on a marketing page.
- `open` = fields not found yet. Unread is not "no": search the vendor's docs before scoring one of them as absent.
- `eligible: null` = not decided.

## Record fixes found on the way (22 Dec 2026)

- Sumsub source 42 returns 404.
- LexisNexis source 7 (G-Cloud listing 229039507675577) returns 404; monitoring and case management both rest on it.
- Jumio: the transaction monitoring product address redirects to a general AML page.
- Horus Checks: source 8 has no payment monitoring, while the record says "yes".
- SmartSearch: "yes" rests on "transaction screening in AML check", which is not monitoring.
