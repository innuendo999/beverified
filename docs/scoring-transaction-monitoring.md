# Transaction monitoring scoring methodology, Transaction Monitoring 1.0 (2026-12-22)

Status: **approved by the owner on 2026-12-22 (draft 3, evidence rule added the same day).** Methodology section `/methodology/#transaction-monitoring` and `site.json v3.rubricTm` are published before any score. No provider has a Transaction Monitoring score yet.

Applies to a new ranking, proposed URL `/providers/transaction-monitoring/`.

## Owner decisions (2026-12-22)

1. **Buyer (narrower than in draft 1).** The compliance lead or MLRO at a fintech, payment or e-money firm, money transmitter, neobank or crypto business that also moves fiat: a team of about 1 to 10, buying a first monitoring tool or replacing one it built, often because a sponsor bank or a regulator asks for it. Engineering is the second voice. Brokers are out of the buyer profile. Banks and credit unions stay with `/providers/aml/banks/`, and the page links there in the first screen.
2. **URL and H1.** `/providers/transaction-monitoring/`, H1 "Best Transaction Monitoring Software", title "Best Transaction Monitoring Software in 2026 | BeVerified".
3. **Weights** in the table below.
4. **Desk evidence only.** Talks with fintech compliance leads can still change the weights before the ranking is published.
5. **Crypto-only KYT tools stay out** (own list later), and so do providers that resell another company's monitoring.

## Why a separate page

Live Google US and AI Mode, 22 Dec 2026, personalization off:

- "transaction monitoring software" and "best transaction monitoring software" return product pages and vendor-written lists. No independent ranking was in the results we read.
- AI Mode splits the answer by firm type: fintechs and payment firms on one side, community banks and large banks on the other. The second group is already our AML for Banks ranking.
- The buying questions it lists are about monitoring, not screening: testing rules on past data, why an alert fired, report filing, speed, and how the price grows with volume. AML 1.0 scores screening, and Fraud 1.0 leaves AML monitoring out by rule 2.

## What the buyer is choosing on

Draft 1 leaned on all 57 monitoring actions in our AML Fines Tracker. 33 of them are against broker-dealers and 15 against banks, which are not this buyer. Draft 2 reads the seven against payment, e-money, crypto and neobank firms (findings in `enforcement.yml`).

| Job | Evidence | Where it counts |
|---|---|---|
| Get all our data in, and know nothing is missing | Wise US (2025): data integrity problems in monitoring. Monzo (2025): weak customer data left it unable to tell whether transactions were suspicious. Liminal's bank survey (2026) puts integration first among monitoring challenges, ahead of false positives; it asked banks, so it supports the point and does not prove it for fintechs | Data and integration |
| Work every alert in time with a small team | Block (2025): alert backlog, 129 days on average from alert to report. Alipay Europe (2025): alerts closed late. Reddit threads 1 and 4: the time goes on what follows the alert (collecting evidence, writing the decision, quality checks), not only on false positives | Alert handling |
| Fit rules and thresholds to our customers, and explain them | MoneyGram (2026): thresholds too high for typical transfers. PingPong Europe (2026): systems did not fit its client volume. The FCA told payment and e-money firms that they could not show how or why they calibrated their monitoring (as reported by Avyse Partners) | Rules and testing |
| Show a sponsor bank or an examiner what happened to each alert | Unit21 (a vendor) says sponsor banks ask for the policy, the rules and thresholds, and what happens when an alert fires. PingPong could not produce copies of filed reports. In Reddit thread 1 a person leading monitoring at a fintech says they worked on alert triggers and neglected the audit trail | Reporting and audit |
| Catch what we have to report | A finding of missed scenarios is rarer in these seven cases than data, alert or threshold problems. A small team starts with a short list of rules | Detection |
| Know what it costs as volume grows | Three reviewed providers publish a price per monitored transaction on their own site: Didit, KYCAID and Zyphe (records read 22 Dec 2026) | Pricing |

Weak spots in this evidence: most buyer surveys ask banks and are run or paid for by vendors; vendor blogs describe sponsor banks from the outside; seven enforcement cases show what goes wrong, not what people shop for. No buyer was interviewed. The Reddit threads add a handful of practitioner voices, unverified. Two or three short calls with compliance leads at fintechs would test the weights better than more desk research.

Not scored: percentages of false positives removed, detection rates, number of rules without examples, "AI-powered", analyst badges, customer logos.

### What the Reddit threads add

Four threads, screenshots from the owner, read 22 Dec 2026. Most replies come from vendors or people selling a tool, so they are left out. Several near-identical comments recommend the same provider in thread 2; they are left out too. What is left is a few people, so it can support a point and cannot set a weight alone.

- **Changed the draft:** the audit trail goes back to 15%, and the point for recorded closing reasons is new. The point for context inside the alert is new.
- **Supports it:** tune rules and segments before adding AI (consultant); a hard engineering set-up and downtime were reasons to leave a tool, while another fintech user of the same tool had no problems; a sponsor bank's minimum decides the first purchase, and real time depends on the firm.
- **Cannot be scored:** how good the analyst screen is. Reviewers name it often. It goes into the pilot test.

## Ranking eligibility

All must hold, each stored with a source and a date:

1. A published BeVerified review.
2. The provider sells AML transaction monitoring that runs on **its own engine** (`capabilities.transaction_monitoring` is `yes` or `add_on`). Monitoring that comes from a partner does not qualify.
3. It covers fiat payments. A tool that only scores crypto transfers or wallets does not qualify.
4. Its own site or documentation describes how monitoring works: at least the rules or models, and what happens to an alert. One line in a feature list is not enough.
5. Alerts can be worked in the product: a person can open a flagged transaction there and record the final decision. Full case management is not required to enter; it earns points under Alert handling, and a provider without it gets 0 for that item. (Clarified on 22 Dec 2026, before any score: the first wording asked for `capabilities.case_management`. The rule is the same for every provider.)
6. The product is generally available.
7. It is sold to firms like this buyer. A system whose own site and BeVerified review name banks, credit unions or large payment processors as its buyers gets no number and no score here. It is named below the list with a link to its review and to AML for Banks. On 22 Dec 2026: Abrigo, Feedzai, Featurespace, NICE Actimize, Quantexa, Verafin.

Evidence must be about transaction monitoring. A page about identity checks, name screening or company checks does not earn points for monitoring.

A provider that fails a rule is left out, not scored low. Every provider that passes is listed (full-list layout).

## Rules for every criterion

As AML 1.0 and Fraud 1.0: `yes` and `add_on` earn the points, `partial` earns half. A feature with no public evidence earns nothing and its weight does not move. **Strength of evidence (added on 22 Dec 2026, owner's decision, before publication).** A function described in open documentation earns its full points. The same function stated only on a marketing page earns three quarters (`partial` then earns three eighths). The page shows next to each provider how much of its evidence comes from open documentation. Open documentation: product docs, API reference, help centre, user guide or release notes that anyone can read without a login. Marketing pages: product and solution pages, blogs, press releases, brochures, case studies and marketplace listings. The rule covers every item in Rules and testing, Alert handling, Detection, and Reporting and audit, and the features in Data and integration. It does not cover facts we check directly: whether docs are open, sandbox access, price, certificates, support hours, the status page and exit terms. When a function is stated in both places, the documentation counts. Values are read from the record, never retyped. Sponsored, paid or affiliate status never enters any criterion. Every provider gets the same search: product pages, documentation, datasheets on its own domain and trust centre; pages behind a login or a form do not count.

Criterion score = 1 + 4 x points / maximum points. Transaction Monitoring score = weighted average, rounded to 0.1. Ties: higher unrounded score, then Rules and testing, then name.

## Criteria and weights

| Criterion | Weight | Draft 2 | Draft 1 | Buyer question |
|---|---|---|---|---|
| Rules and testing | 20% | 20% | 20% | Can we write a rule, test it on our own data and explain the threshold, without the vendor? |
| Data and integration | 15% | 20% | 10% | Can a small engineering team connect it, and will we notice if data is missing? |
| Alert handling | 25% | 20% | 15% | Can two or three analysts see why an alert fired and close it in time? |
| Detection | 15% | 15% | 25% | Does it cover our payment types and the patterns we must report? |
| Reporting and audit | 15% | 10% | 15% | Can we hand a sponsor bank or an examiner the full history of a case? |
| Pricing | 5% | 10% | 10% | Can we work out the bill as volume grows? |
| Trust and support | 5% | 5% | 5% | Will it pass vendor review, and does someone answer? |

**Rules and testing (20%), 4 points.**
- The client writes and changes rules without code or the vendor (`fraud_rules`): 1.
- A rule can be tested on past data, or run silently, before it goes live (`rule_testing`): 1.5.
- Different rules or thresholds per customer segment or risk level: 0.5.
- Ready-made rules to start from, with examples published: 0.5.
- Log of rule changes with who changed what: 0.5.

**Data and integration (15%), 4 points.**
- Public documentation or API reference for monitoring, not only for other products: 0.5.
- Self-serve sandbox: 0.5. On request: 0.25.
- Import of past transactions, so rules have history on day one: 1.
- Both API and file or batch input: 0.5.
- Rejected or incomplete records are reported to the client (validation errors, reconciliation or a data quality view): 1.
- Webhooks for alerts (`integration.webhooks`): 0.5.

**Alert handling (25%), 4 points.**
- Case management for monitoring alerts (`case_management`): 1.
- The analyst sees which rule or factor fired (`alert_explanation`): 1. A general "explainable AI" claim: 0.5.
- Alerts ranked by risk (`alert_prioritisation`): 0.5.
- Alerts for one customer grouped into one case: 0.5.
- Ageing or deadline tracking for open alerts: 0.5.
- The alert opens with the context collected: customer and KYC data, past alerts, counterparties: 0.5.

**Detection (15%), 4 points.**
- Named laundering scenarios or typologies the product detects: 1.5. A count without names: 0.5.
- At least three payment types named, for example cards, transfers, cash, instant payments, crypto: 1.
- Customer risk score or KYC data used in monitoring (`risk_scoring`): 1.
- Behaviour compared with the customer's own history or a peer group, or links between accounts (`graph_analytics`): 0.5.

**Reporting and audit (15%), 4 points.**
- Audit trail of alerts and decisions (`audit_trail`): 1.
- The reason for closing an alert is recorded with the evidence used: 0.5.
- A second person can be required to approve a decision: 0.5.
- A suspicious activity report prepared or exported from the case: 0.5. Filed directly with a named authority (FinCEN, goAML or a national unit): 1. Many fintechs send a referral to their sponsor bank and do not file themselves, so export earns half.
- A full case can be exported for an examiner or a partner bank: 1.

**Pricing (5%).** Price of monitoring published per transaction or per customer: 5. A plan that includes monitoring has a published price: 4. What the price depends on is stated: 3. Quote only: 2. Prices from marketplaces and public tenders are shown on the page but do not count here.

**Trust and support (5%), 4 points.** ISO/IEC 27001 or SOC 2 confirmed: 2; vendor-stated: 1. Support hours published (`integration.support_hours`): 0.5. Public status page (`status_page`): 0.5. Data return or export at the end of the contract described (`exit_terms`): 1. Each counted incident in the last 24 months: minus 1 from the sub-score, never below 1 (`incidents.yml`).

## Shown on the page, no points

These depend on the firm, so more is not better for everyone:

- decision before the payment completes (needed to hold instant payments, not for monthly AML reviews);
- crypto transactions, own data or a named partner;
- where reports can be filed;
- sanctions and PEP screening in the same product;
- fraud and AML on one platform;
- one view for a sponsor bank across its programs.

## What the score cannot measure

Four things matter to this buyer and have no comparable public evidence: false alerts on your data, laundering caught, time to go live, and how good support is after signing. The page says so next to the list and gives a pilot test:

- load your past transactions, including cases you reported, and count what arrived against your ledger;
- change one threshold and compare the alerts;
- let the analyst who will use it close ten alerts from start to finish, and judge the screen, not the demo;
- ask for a written price at twice your volume, and what rule changes and data work cost extra.

## Candidates (records on `main`, 22 Dec 2026)

43 of the 84 reviewed providers have `transaction_monitoring: yes` or `add_on`.

- **Most fields already in the record (15):** Abrigo, Alloy, ComplyAdvantage, DataVisor, Featurespace, Feedzai, Hawk AI, NICE Actimize, Oscilar, Quantexa, Sardine, SEON, Sumsub, Unit21, Nasdaq Verafin.
- **Need a data pass and an eligibility check (22):** Advance.AI, AML Watcher, AU10TIX, Castellum.AI, Complead, Didit, GBG, HorusCheck, iDenfy, IDMERIT, Jumio, KYC Hub, KYCAID, LexisNexis Risk Solutions, MemberCheck, Napier, RelyComply, Sanction Scanner, Shufti Pro, Signzy, SmartSearch, Zyphe.
- **Out by rule 2 or 3 on current data (6):** Persona, Blockpass, Ospree, WIDTH, LedgerBrain, Block Infrastructure.
- **Not reviewed yet, named often in the results:** Flagright, SAS, Oracle, Fenergo, AMLYZE, Salv, Tookitaki. The ranking can launch without them.

## New data fields

`tm{}` in the record, written with `python3 scripts/set-capabilities.py`: `own_engine`, `fiat`, `typologies`, `behaviour`, `payment_types`, `rule_library`, `segment_rules`, `rule_change_log`, `history_import`, `batch_input`, `data_checks`, `alert_grouping`, `alert_ageing`, `alert_context`, `closing_reason`, `four_eyes`, `filing`, `case_export`, `price`, `crypto`, `pre_settlement`. Each holds `status`, `note`, `source`, `checked`. Existing capability keys are reused where named above.

## Rollout

1. This file, approved by the owner.
2. Methodology section `/methodology/#transaction-monitoring`, `site.json v3.rubricTm` and a changelog entry, published before any score.
3. Data pass on 37 providers, scorer `scripts/rescore-tm.mjs`, report with a dry run. The owner reviews the order.
4. The page: full-list layout, menu, use-case card, links from the monitoring guide, the glossary term, AML and AML for Banks. Awards are fixed on the launch day.

## Sources

Regulator sources as in `docs/scoring-aml-banks.md` (accessed 24 Nov 2026) and the monitoring guide `src/guide/transaction-monitoring-a-complete-guide.md` (accessed Dec 2026). Enforcement counts from `src/_data/enforcement.yml`.

Added in draft 2 (accessed 22 Dec 2026):

1. Liminal, AML transaction monitoring has an integration problem, Oct 2026. Banks surveyed; sample size not stated. https://liminal.co/articles/aml-transaction-monitoring-has-an-integration-problem
2. Avyse Partners, summary of an FCA webinar for payments and e-money firms. https://www.avyse.co.uk/insights/fca-webinar-financial-crime-in-the-payments-and-emoney-sectors
3. Equinox Consulting, AML transaction monitoring software: how to choose and run it, Dec 2026. Example matrix from a consultancy; it says most failures trace to data rather than rules. https://equinoxconsulting.io/blog/aml-transaction-monitoring-vendor-selection/
4. Unit21, Compliance for fintech startups, Dec 2026 (vendor). https://www.unit21.ai/blog/fintech-startup-compliance

Added in draft 3 (Reddit, screenshots read 22 Dec 2026, anonymous and unverified):

1. https://www.reddit.com/r/AMLCompliance/comments/1pubo5u/bsaaml_transaction_monitoring_casework_anyone/
2. https://www.reddit.com/r/AMLCompliance/comments/17wzv9g/aml_software_best_case_management/
3. https://www.reddit.com/r/fintech/comments/14t0j5l/affordable_transaction_monitoring_software_for/
4. https://www.reddit.com/r/fintech/comments/1p19p3c/looking_for_recommendations_on_ai_powered/


## How this version was reached (22 Dec 2026)

Stated openly because the order of events matters. The criteria were approved first. Eligibility rule 5 was then clarified, and one provider entered through it: KYCAID. Trial scores followed. After seeing them we added the evidence rule, first at one half, and commissioned an independent critique. It found that openness was counted several times, that some evidence was about other products, that prices were not researched for most providers and that bank systems were judged against the wrong buyer. The evidence rule was softened to three quarters, alert handling went from 20% to 25%, pricing from 10% to 5%, points moved from documentation and sandbox to history import and data checks, and rule 7 was added. All of this was done before any score was published.
