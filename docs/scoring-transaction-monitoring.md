# Transaction monitoring scoring methodology, Transaction Monitoring 1.0 (proposal, 2026-12-22)

Status: **proposal, not approved.** Nothing on the site changes and no provider gets a score until the owner approves the scope, the H1 and the weights below.

Applies to a new ranking, proposed URL `/providers/transaction-monitoring/`.

## For the owner to approve

1. **Scope and buyer.** AML transaction monitoring for fintechs, e-money and payment firms, money transmitters, brokers and crypto businesses. Banks and credit unions stay with `/providers/aml/banks/`, and the page links there in the first screen.
2. **URL and H1.** `/providers/transaction-monitoring/`, H1 "Best Transaction Monitoring Software", title "Best Transaction Monitoring Software in 2026 | BeVerified".
3. **Weights** in the table below.
4. **Crypto-only KYT tools stay out** (own list later), and so do providers that resell another company's monitoring.

## Why a separate page

Live Google US and AI Mode, 22 Dec 2026, personalization off:

- "transaction monitoring software" and "best transaction monitoring software" return product pages and vendor-written lists. No independent ranking was in the results we read.
- AI Mode splits the answer by firm type: fintechs and payment firms on one side, community banks and large banks on the other. The second group is already our AML for Banks ranking.
- The buying questions it lists are about monitoring, not screening: testing rules on past data, why an alert fired, report filing, speed, and how the price grows with volume. AML 1.0 scores screening, and Fraud 1.0 leaves AML monitoring out by rule 2.

## What the buyer is choosing on

| Job | Evidence | Where it counts |
|---|---|---|
| Catch activity that has to be reported | 57 of the 95 final actions in our AML Fines Tracker since January 2025 cite a monitoring failure, and 50 of those 57 also cite suspicious activity reporting (counted 22 Dec 2026) | Detection; Reporting and audit |
| Set rules and thresholds that fit the firm's own customers | The ACPR's MoneyGram decision found monitoring thresholds too high for typical transfer amounts (`enforcement.yml`). AMLA's guidelines expect firms to check that a bought tool's default settings fit their risks | Tuning and testing |
| Test a change before it goes live | NYDFS requires testing before and after implementation, and documented thresholds (3 NYCRR 504.3) | Tuning and testing |
| Work the alerts with a small team | Alert backlogs are a finding of their own, for example ACPR against Chaabi Bank (`enforcement.yml`) | Alert handling |
| Explain a model to an auditor | Wolfsberg Group, second statement on monitoring for suspicious activity (2025): validation and explainability | Alert handling; Reporting and audit |
| Know what it costs as volume grows | Of the providers we review, three publish a price per monitored transaction on their own site: Didit, KYCAID and Zyphe (records read 22 Dec 2026) | Pricing |

Not scored: percentages of false positives removed, detection rates, number of rules without examples, "AI-powered", "real-time" without saying when the decision is returned, analyst badges, customer logos.

## Ranking eligibility

All must hold, each stored with a source and a date:

1. A published BeVerified review.
2. The provider sells AML transaction monitoring that runs on **its own engine** (`capabilities.transaction_monitoring` is `yes` or `add_on`). Monitoring that comes from a partner does not qualify.
3. It covers fiat payments. A tool that only scores crypto transfers or wallets does not qualify.
4. Its own site or documentation describes how monitoring works: at least the rules or models, and what happens to an alert. One line in a feature list is not enough.
5. Alerts can be worked in the product (`capabilities.case_management` is `yes` or `add_on`).
6. The product is generally available.

A provider that fails a rule is left out, not scored low. Every provider that passes is listed (full-list layout).

## Rules for every criterion

As AML 1.0 and Fraud 1.0: `yes` and `add_on` earn the points, `partial` earns half. A feature with no public evidence earns nothing and its weight does not move. Values are read from the record, never retyped. Sponsored, paid or affiliate status never enters any criterion. Every provider gets the same search: product pages, documentation, datasheets on its own domain and trust centre; pages behind a login or a form do not count.

Criterion score = 1 + 4 x points / maximum points. Transaction Monitoring score = weighted average, rounded to 0.1. Ties: higher unrounded score, then Detection, then name.

## Criteria and weights

| Criterion | Weight | Buyer question |
|---|---|---|
| Detection | 25% | Will it catch what we have to report, across our payment types? |
| Tuning and testing | 20% | Can we write a rule and test it on our own data without the vendor? |
| Alert handling | 15% | Can a small team see why an alert fired and close it? |
| Reporting and audit | 15% | Can we file from the case and show an auditor every step? |
| Integration and speed | 10% | How fast can engineering connect it, and can it act before money moves? |
| Pricing | 10% | Can we work out the bill before a sales call? |
| Trust | 5% | Will it pass vendor review? |

**Detection (25%), 4 points.**
- Named laundering scenarios or typologies the product detects: 1. A count without names: 0.5.
- Behaviour compared with the customer's own history or a peer group: 1.
- Links between accounts, counterparties or devices (`graph_analytics`): 1.
- Customer risk score used in monitoring (`risk_scoring`): 0.5.
- At least three payment types named, for example cards, transfers, cash, instant payments, crypto: 0.5.

**Tuning and testing (20%), 4 points.**
- The client writes and changes rules without code or the vendor (`fraud_rules`): 1.5.
- A rule can be tested on past data, or run silently, before it goes live (`rule_testing`): 1.5.
- Ready-made rules to start from, with examples published: 0.5.
- Different rules or thresholds per customer segment: 0.5.

**Alert handling (15%), 4 points.**
- Case management for monitoring alerts (`case_management`): 1.
- The analyst sees which rule or factor fired (`alert_explanation`): 1. A general "explainable AI" claim: 0.5.
- Alerts ranked by risk (`alert_prioritisation`): 1.
- Alerts for one customer grouped into one case: 0.5.
- A second person can be required to approve a decision: 0.5.

**Reporting and audit (15%), 4 points.**
- Suspicious activity reports filed from the case, with the channel named (FinCEN, goAML or a national unit): 1.5. A drafted or exported report: 0.75.
- Audit trail of alerts and decisions (`audit_trail`): 1.
- Log of rule changes, with who made them: 1.
- Model documentation or validation support (`model_validation`): 0.5.

**Integration and speed (10%), 4 points.**
- Public API documentation (`integration.docs_public`): 1.
- Self-serve sandbox: 1. On request: 0.5.
- Decision before the payment completes, stated in the docs (`realtime_decisioning`): 1.
- Webhooks for alerts (`integration.webhooks`): 0.5.
- Batch upload or import of past transactions: 0.5.

**Pricing (10%).** Price of monitoring published per transaction or per customer: 5. A plan that includes monitoring has a published price: 4. What the price depends on is stated: 3. Quote only: 2. Prices from marketplaces and public tenders are shown on the page but do not count here.

**Trust (5%).** ISO/IEC 27001 or SOC 2 confirmed: 4; vendor-stated: 3; neither: 1. Two or more confirmed: 5. Each counted incident in the last 24 months: minus 1, never below 1 (`incidents.yml`).

## What the score cannot measure

Public evidence cannot show how much laundering a product catches, how many false alerts it makes on your data, or how long setup takes. The page says so next to the list and gives a pilot test: run your past transactions through it, include cases you reported, change one threshold and compare the alerts.

## Candidates (records on `main`, 22 Dec 2026)

43 of the 84 reviewed providers have `transaction_monitoring: yes` or `add_on`.

- **Most fields already in the record (15):** Abrigo, Alloy, ComplyAdvantage, DataVisor, Featurespace, Feedzai, Hawk AI, NICE Actimize, Oscilar, Quantexa, Sardine, SEON, Sumsub, Unit21, Nasdaq Verafin.
- **Need a data pass and an eligibility check (22):** Advance.AI, AML Watcher, AU10TIX, Castellum.AI, Complead, Didit, GBG, HorusCheck, iDenfy, IDMERIT, Jumio, KYC Hub, KYCAID, LexisNexis Risk Solutions, MemberCheck, Napier, RelyComply, Sanction Scanner, Shufti Pro, Signzy, SmartSearch, Zyphe.
- **Out by rule 2 or 3 on current data (6):** Persona, Blockpass, Ospree, WIDTH, LedgerBrain, Block Infrastructure.
- **Not reviewed yet, named often in the results:** Flagright, SAS, Oracle, Fenergo, AMLYZE, Salv, Tookitaki. The ranking can launch without them.

## New data fields

`tm{}` in the record, written with `python3 scripts/set-capabilities.py`: `own_engine`, `fiat`, `typologies`, `behaviour`, `payment_types`, `rule_library`, `segment_rules`, `alert_grouping`, `four_eyes`, `filing`, `rule_change_log`, `batch_import`, `price`. Each holds `status`, `note`, `source`, `checked`. Existing capability keys are reused where named above.

## Rollout

1. This file, approved by the owner.
2. Methodology section `/methodology/#transaction-monitoring`, `site.json v3.rubricTm` and a changelog entry, published before any score.
3. Data pass on 37 providers, scorer `scripts/rescore-tm.mjs`, report with a dry run. The owner reviews the order.
4. The page: full-list layout, menu, use-case card, links from the monitoring guide, the glossary term, AML and AML for Banks. Awards are fixed on the launch day.

## Sources

Regulator sources as in `docs/scoring-aml-banks.md` (accessed 24 Nov 2026) and the monitoring guide `src/guide/transaction-monitoring-a-complete-guide.md` (accessed Dec 2026). Enforcement counts from `src/_data/enforcement.yml`.
