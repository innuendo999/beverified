---
title: "Blockchain Analytics Tools: How to Choose Crypto AML and KYT Software"
seoTitle: "Blockchain Analytics Tools: How to Choose One | BeVerified"
seoDescription: "How to choose blockchain analytics tools for crypto AML: wallet screening, KYT, labels, risk scores and pricing, plus our test of two tools on a sanctioned address."
lede: "Choose a blockchain analytics tool by checking where its address labels come from, whether you can see and tune what drives a risk score, and whether it covers the chains and tokens you actually handle. No independent lab tests these tools, so a pilot on your own past transfers is the best evidence you can get."
section: guide
cover_label: "Picking a KYT vendor"
cover_motif: magnifier
cover_palette: dark
published: 2026-12-02
updated: 2026-12-02
author: andrii-klymenko
takeaways:
  - "Blockchain analytics tools for compliance do three jobs: wallet screening before funds move, KYT monitoring of transfers over time, and investigation of alerts."
  - "EU guidance expects crypto-asset service providers to use advanced analytics tools such as blockchain analytics on top of standard monitoring, scaled to their risk (EBA/GL/2024/01)."
  - "In our test on 2 December 2026, two tools both flagged an OFAC-listed address, but one scored it 1 and the other 100, and they labelled the same source of funds differently."
  - "No vendor publishes a comparable error rate, so run a pilot on transfers you already know the answer to."
  - "Treat the vendor as part of your own security perimeter: ask about incidents, the certificate behind any ISO/IEC 27001 claim, and where your data is stored."
topics: [Blockchain Analytics, KYT, Crypto Compliance, Vendor Selection]
provider_slugs: [ospree, cryptoswift, blockpass]
ranking_keys: [crypto, travel-rule, aml]
about_terms: [know-your-wallet, transaction-monitoring, sanctions-screening, self-hosted-wallet]
mention_orgs:
  - name: "European Banking Authority"
    url: "https://www.eba.europa.eu/"
  - name: "Office of Foreign Assets Control"
    url: "https://ofac.treasury.gov/"
  - name: "Scorechain"
    url: "https://www.scorechain.com/"
  - name: "SlowMist"
    url: "https://misttrack.io/"
  - name: "Chainalysis"
    url: "https://www.chainalysis.com/"
  - name: "AMLBot"
    url: "https://blog.amlbot.com/amlbot-plans-explained/"
faq:
  - q: "What is blockchain analytics?"
    a: "Blockchain analytics is the labelling of crypto addresses with the services and actors behind them, such as exchanges, mixers, sanctioned entities or hacks, and the use of those labels to score wallets and transfers. Compliance teams use it to screen addresses, monitor transfers and investigate alerts."
  - q: "What is the difference between KYT and wallet screening?"
    a: "Wallet screening checks one address at a point in time, usually before a deposit is credited or a withdrawal is sent. KYT (Know Your Transaction) monitors transfers on an ongoing basis and raises alerts when exposure changes. Most vendors sell both on the same data."
  - q: "What blockchain analytics tool should I buy?"
    a: "The right blockchain analytics tool is the one that covers your chains and tokens, explains its risk scores well enough for your auditor, connects to your Travel Rule and case management tools, and does best in a pilot on your own past transfers. We do not rank these vendors, because no independent test compares their accuracy."
  - q: "How much does crypto AML software cost?"
    a: "Most business plans are quoted, not published. Some vendors sell retail check credits; AMLBot, for example, prices credits from $1 down to $0.10 depending on the bundle and quotes its business plans on request. Ask what counts as a billable check and what minimums apply."
  - q: "What are the best KYT tools for crypto exchanges?"
    a: "There is no independent ranking of KYT tools, because no lab tests their accuracy. Compare vendors on chain coverage, how their labels are made, whether scores can be explained and tuned, integration with your Travel Rule tool, security record and price per check, then pilot two or three of them on your own history."
  - q: "Is there an independent test for blockchain analytics tools?"
    a: "We found no independent lab test or certification that compares the accuracy of blockchain analytics vendors, nothing like iBeta's liveness testing for identity verification. That is why a pilot on your own past transfers and known cases matters more than vendor accuracy claims."
sources:
  - title: "Guidelines amending the ML/TF Risk Factors Guidelines (EBA/GL/2024/01)"
    publisher: "European Banking Authority"
    url: "https://www.eba.europa.eu/sites/default/files/2024-01/a3e89f4f-fbf3-4bd6-9e07-35f3243555b3/Final%20Amending%20%20Guidelines%20on%20MLTF%20Risk%20Factors.pdf"
    accessed: 2026-12
  - title: "Guidelines on information requirements in relation to transfers of funds and certain crypto-assets transfers (EBA/GL/2024/11)"
    publisher: "European Banking Authority"
    url: "https://www.eba.europa.eu/sites/default/files/2024-07/6de6e9b9-0ed9-49cd-985d-c0834b5b4356/Travel%20Rule%20Guidelines.pdf"
    accessed: 2026-12
  - title: "Sanctions Compliance Guidance for the Virtual Currency Industry"
    publisher: "U.S. Treasury, OFAC"
    url: "https://ofac.treasury.gov/media/913571/download"
    accessed: 2026-12
  - title: "Sanctions List Search"
    publisher: "U.S. Treasury, OFAC"
    url: "https://sanctionssearch.ofac.treas.gov/"
    accessed: 2026-12
  - title: "United States v. Sterlingov, Memorandum Opinion and Order (Dkt. 259, 29 Feb 2024)"
    publisher: "U.S. District Court for the District of Columbia (via CourtListener)"
    url: "https://storage.courtlistener.com/recap/gov.uscourts.dcd.232431/gov.uscourts.dcd.232431.259.0_2.pdf"
    accessed: 2026-12
  - title: "Scorechain AI address check"
    publisher: "Scorechain"
    url: "https://ai.scorechain.com/"
    accessed: 2026-12
  - title: "MistTrack"
    publisher: "SlowMist"
    url: "https://misttrack.io/"
    accessed: 2026-12
  - title: "Chainalysis Security Incident Information"
    publisher: "Chainalysis"
    url: "https://www.chainalysis.com/blog/security-incident-october-30/"
    accessed: 2026-11
  - title: "Scorechain Achieves ISO/IEC 27001:2022 Certification"
    publisher: "Scorechain"
    url: "https://www.scorechain.com/blog/iso-27001-2022-certification"
    accessed: 2026-12
  - title: "Scorechain homepage"
    publisher: "Scorechain"
    url: "https://www.scorechain.com/"
    accessed: 2026-12
  - title: "AMLBot Plans Explained: Personal and Business"
    publisher: "AMLBot"
    url: "https://blog.amlbot.com/amlbot-plans-explained/"
    accessed: 2026-12
---

In a demo, most blockchain analytics tools do the same thing: you paste an address and get a risk score and a graph of where the funds went. What differs is harder to see on the screen: where the address labels come from, which chains the data covers, and what the contract says. This guide lists the questions we would ask before signing, written for a compliance team at an exchange, a custodian, a payment firm or a bank that holds crypto for clients. We do not rank blockchain analytics vendors, so there are no scores here. There is one small test of our own: two tools checking the same sanctioned address.

## What blockchain analytics tools do for compliance teams

A blockchain analytics tool labels crypto addresses with the services and actors behind them (exchanges, mixers, sanctioned entities, hacks) and uses those labels to score wallets and transfers. Compliance teams buy it for three jobs. Wallet screening checks one address before a deposit is credited or a withdrawal goes out. Transaction monitoring, usually sold as KYT (Know Your Transaction), watches transfers over time and raises an alert when exposure to a risky source appears. Investigation tools let an analyst follow funds across many hops to answer an alert or a law enforcement request.

{% include "figures/kyt-flow.njk" %}

Not every product sold as blockchain analytics is built for this. Some are research dashboards for token flows, protocol revenue and trader wallets, made for investors and analysts. They can show the same transactions, but they do not give you a risk score per address, sanctions exposure or an alert queue, and they are outside this guide.

## Wallet screening and KYT: two checks on one data set

Wallet screening and KYT answer different questions. Wallet screening asks whether you should deal with this address now. KYT asks whether something changed after you did: an address you paid out to later receives funds from a hack, or a customer's deposits start to come from a mixer. Most vendors sell both on the same labels, so a gap in the data shows up in both. Our glossary entry on [Know Your Wallet](/glossary/know-your-wallet/) explains how address screening differs from checking that a customer owns a [self-hosted wallet](/glossary/self-hosted-wallet/), which is a separate Travel Rule duty in the EU.

## What regulators expect

In the EU, the European Banking Authority's [amended ML/TF Risk Factors Guidelines](https://www.eba.europa.eu/sites/default/files/2024-01/a3e89f4f-fbf3-4bd6-9e07-35f3243555b3/Final%20Amending%20%20Guidelines%20on%20MLTF%20Risk%20Factors.pdf) (EBA/GL/2024/01, applicable from 30 December 2024) ask firms to consider whether advanced analytics tools such as blockchain analytics are needed (guideline 4.74(d)). For crypto-asset service providers they go further: providers should have suitable monitoring tools, including advanced analytics tools, scaled to their volume and the crypto-assets they offer (21.11), and staff should be trained to read the results (6.2(d)). Guideline 21.13 is the one most buyers quote:

<figure class="art-fig art-fig--img"><img src="/assets/img/guides/blockchain-analytics/eba-gl-2024-01-21-13.webp" width="1220" height="260" loading="lazy" alt="Text of guideline 21.13 of EBA/GL/2024/01: CASPs should apply advanced analytics tools to transactions on a risk-sensitive basis, as a supplement to the standard transaction monitoring tools, particularly transactions involving self-hosted addresses."><figcaption>Guideline 21.13 of EBA/GL/2024/01, page 31 of the final report.</figcaption></figure>

The EBA's [Travel Rule guidelines](https://www.eba.europa.eu/sites/default/files/2024-07/6de6e9b9-0ed9-49cd-985d-c0834b5b4356/Travel%20Rule%20Guidelines.pdf) (EBA/GL/2024/11) name blockchain analytics as one of the technical means to tell whether an address is self-hosted (paragraph 77). In the US, OFAC's [sanctions guidance for the virtual currency industry](https://ofac.treasury.gov/media/913571/download) (October 2021) says companies may consider blockchain analytics tools to identify and reduce sanctions risk. None of these texts names a vendor or sets accuracy criteria, so the firm picks the tool and has to be able to explain its choice.

## Before the demo: your chains, tokens and volumes

A blockchain analytics shortlist starts with your own numbers. Before the first demo, write down which networks and tokens your customers actually deposit and withdraw, how many addresses you screen and how many transfers you monitor each month, and who will work the alerts. A custodian holding a few assets for institutional clients has different needs from a retail exchange listing hundreds of tokens.

Then ask each vendor for its chain and token list in writing and match it against yours. Headline counts vary widely and do not tell you whether your assets are covered. [Scorechain's homepage](https://www.scorechain.com/), for example, says it covers 28+ blockchains, while the wallet screening in [Blockpass](/providers/blockpass/) covers five chains according to our review. Ask separately about stablecoins on each network you use, and about what the tool does when funds cross a bridge to another chain.

## Attribution: where the labels come from

A blockchain analytics risk score is only as good as the labels behind it. When the tool says an address belongs to a mixer, an exchange or a sanctioned entity, someone or something made that link. Ask how: by clustering heuristics run on chain data, by the vendor's own investigations, by data from partners or law enforcement, or by sanctions lists such as OFAC's SDN entries. Ask how quickly a new label (a fresh hack, a newly listed address) reaches your screening, and whether you are told when a label that affected your past decisions changes.

We saw why this matters in a small test. On 2 December 2026 we took an Ethereum address that OFAC's [Sanctions List Search](https://sanctionssearch.ofac.treas.gov/) returns as part of the SDN entry for LAZARUS GROUP (program DPRK3), and checked it with the free tiers of two tools: [Scorechain's address check](https://ai.scorechain.com/) and SlowMist's [MistTrack](https://misttrack.io/).

<figure class="art-fig art-fig--img"><img src="/assets/img/guides/blockchain-analytics/ofac-sdn-search-lazarus.webp" width="1400" height="528" loading="lazy" alt="OFAC Sanctions List Search result for the Ethereum address 0x098B716B8Aaf21512996dC57EB0615e2383E2f96: one match, LAZARUS GROUP, entity, program DPRK3, list SDN."><figcaption>The test address in OFAC's Sanctions List Search, 2 December 2026.</figcaption></figure>

Our test results, 2 December 2026, free tiers:

| | Scorechain (free address check) | MistTrack (free plan) |
|---|---|---|
| Sanctions link found | Yes: "Sanction list", North Korea | Yes: "OFAC Sanctions", direct (1 hop) |
| Risk score | Outgoing 1, incoming 22 | 100 |
| Scale | Lower number means higher risk | Higher number means higher risk |
| Label on the address | Hidden on the free tier | "Ronin Bridge Exploiter" |
| Largest source of incoming funds | 95.61% typed "Gambling", medium risk, name hidden | Axie Infinity, 47.8%, no risk tag (52.2% "Unknown") |
| Hidden on the free tier | Counterparty names | Risk graph |

Both tools flagged the sanctions link. They disagreed on where the money came from. Scorechain put 95.61% of the incoming value (about $317 million) under the type "Gambling", rated medium risk; the counterparty's name was hidden on the free tier. MistTrack labelled the address itself "Ronin Bridge Exploiter" and named Axie Infinity as the source of 47.8% of the volume (about $315 million), with no risk tag on that counterparty, and "Unknown" for the other 52.2%. A free tier does not show enough to say which label is closer to the truth. It does show that two vendors can file the same funds under different categories, and a screening rule written for one category will not fire on the other.

<figure class="art-fig art-fig--img"><img src="/assets/img/guides/blockchain-analytics/misttrack-counterparties.webp" width="1135" height="323" loading="lazy" alt="MistTrack counterparty analysis for the test address: Unknown 52.181 percent, Axie Infinity 47.819 percent with no risk tag, FixedFloat tagged Risky Exchange, Binance tagged Exchange."><figcaption>MistTrack's counterparty view of the same address (free plan, 2 December 2026).</figcaption></figure>

Ask also whether the vendor tracks its own mistakes. In the Bitcoin Fog prosecution, a US district court admitted evidence based on Chainalysis Reactor after the defense argued it had no known error rate. The [court's opinion](https://storage.courtlistener.com/recap/gov.uscourts.dcd.232431/gov.uscourts.dcd.232431.259.0_2.pdf) (29 February 2024) records Chainalysis saying it had not gathered false positives and false negatives in a central location, and finds the tool reliable on other grounds, such as the fact that competing tools and manual tracing can replicate its clustering and the witnesses' experience with it. The court also notes that Reactor was not the only evidence in the case.

<figure class="art-fig art-fig--img"><img src="/assets/img/guides/blockchain-analytics/sterlingov-opinion-p28.webp" width="986" height="762" loading="lazy" alt="Page 28 of the Sterlingov memorandum opinion, where the court discusses the error rate factor and notes that Chainalysis has not gathered false positives and false negatives in a central location."><figcaption>United States v. Sterlingov, Dkt. 259, page 28.</figcaption></figure>

The ruling decided what evidence a criminal trial could hear; it did not assess how well any tool fits a compliance program. What a buyer can take from it is narrower: vendors do not publish error rates you can compare, so plan to measure them yourself.

## Risk scores: can you see and tune them

A blockchain analytics risk score is a single number that is hard to defend to an auditor, and the numbers do not even run in the same direction across vendors. In our test, Scorechain gave the address an outgoing score of 1 ("Critical risk") and an incoming score of 22 ("High risk"), where a lower number means more risk. MistTrack gave it 100 ("Severe"), where a higher number means more risk. Both scores put the address in the top risk band, but a reviewer who does not know each vendor's scale could read them the wrong way round.

<figure class="art-fig art-fig--img"><img src="/assets/img/guides/blockchain-analytics/scorechain-risk-scores.webp" width="1255" height="627" loading="lazy" alt="Scorechain risk analysis for the test address: incoming score 22, High risk, with 95.61 percent typed Gambling; outgoing score 1, Critical risk, with sanction list and hack counterparties."><img src="/assets/img/guides/blockchain-analytics/misttrack-risk-score.webp" width="1135" height="280" loading="lazy" alt="MistTrack AML risk score for the same address: 100, Severe, OFAC Sanctions, tags Malicious address and Theft."><figcaption>Same address, same day. Top: Scorechain, incoming 22 and outgoing 1 (lower is riskier). Bottom: MistTrack, 100 (higher is riskier). Free tiers, 2 December 2026.</figcaption></figure>

So ask what the score is made of and whether an analyst can see it: which entities the address is exposed to, whether the exposure is direct or several hops away, and what share of the funds it covers. Both free tiers hid part of this (counterparty names in one, the risk graph in the other), so check what the paid plan you are quoted actually shows. Then ask what you can change. Can you set your own thresholds per risk category, treat direct and indirect exposure differently, and write different rules for deposits and withdrawals? Can you record why an alert was closed?

The EBA guidelines treat a high-risk result from an analytics tool as a risk factor in its own right (21.3(g)), so whatever the tool flags has to lead to a documented decision. Check that the tool keeps the score, the exposure path and the decision together, and that you can export them. Our [transaction monitoring guide](/guide/transaction-monitoring-a-complete-guide/) covers alert handling in general.

## Fit with your stack and your Travel Rule tool

A blockchain analytics tool has to fit the systems you already run, so ask for the API documentation before the demo. You need screening calls fast enough to run before a withdrawal is released, webhooks for KYT alerts, and a way to send alerts into the case management you already use. Ask whether the vendor offers a sandbox with real chain data.

Many firms also need blockchain analytics inside their [Travel Rule](/glossary/travel-rule/) workflow, to screen the counterparty address and to spot self-hosted wallets. Some Travel Rule tools build analytics in, others let you bring your own vendor. [Ospree](/providers/ospree/) screens wallets with data from TRM Labs, Crystal and Global Ledger and accepts keys for other providers. In our [CryptoSwift](/providers/cryptoswift/) sandbox, Scorechain is set as the primary AML check provider next to other analytics options.

<figure class="art-fig art-fig--img"><img src="/assets/img/screens/cryptoswift/11-integrations.webp" width="1422" height="636" loading="lazy" alt="CryptoSwift sandbox settings, External integrations tab: Notabene for Travel Rule message routing and Scorechain marked Primary under AML check providers."><figcaption>Our CryptoSwift sandbox account, External integrations tab (sample data).</figcaption></figure>

If you already have a Travel Rule provider, check which analytics vendors it connects to before you pick one. Our [Travel Rule ranking](/providers/travel-rule/) lists the tools we review.

## Security record and certificates

A blockchain analytics vendor sees every address you screen and, through them, a map of your customers' activity. Treat it as part of your own security perimeter. Ask for its incident history and how it tells customers. Chainalysis, for example, [disclosed in October and November 2026](https://www.chainalysis.com/blog/security-incident-october-30/) that an attacker reached its internal tools and exposed login data for all its users, and it took Reactor, KYT and address screening offline before restoring them on 7 November; our [incident tracker](/incidents/) keeps the timeline and the vendor's response. Ask what your fallback is if screening is down.

For certifications, ask to see the certificate itself. An [ISO/IEC 27001](/glossary/iso-27001/) certificate names the certification body and the scope; a [SOC 2](/glossary/soc-2/) report names the auditor and the period. When Scorechain [announced ISO/IEC 27001:2022 certification](https://www.scorechain.com/blog/iso-27001-2022-certification) in April 2026, it named the certification body, which gives you something to check. Ask where screening data and investigation notes are stored and for how long.

## Crypto AML software pricing: what counts as a check

Most blockchain analytics vendors quote business plans rather than publish them. Some sell retail check credits: [AMLBot's plans page](https://blog.amlbot.com/amlbot-plans-explained/) prices credits from $1 down to $0.10 depending on the bundle, one credit per standard check, while its business pricing is on request. Free tiers exist too, but as our test showed, they hide the counterparty names or the risk graph that a decision needs. Retail and free tiers tell you little about an enterprise contract, so ask each vendor the same questions:

- What is billed: each address screened, each transfer monitored, each re-screen, each investigation seat?
- Is there a monthly or annual minimum, and does it cover usage?
- Are chains, tokens or API calls priced separately?
- What happens to price if your volume doubles?

## Run a pilot on your own history

Because no independent test compares blockchain analytics tools, the best evidence is your own. Take a few hundred past transfers that you already know the answer to: deposits you blocked, alerts that turned out to be clean, addresses later named in a sanctions action or a hack. Run them through two or three vendors in a sandbox and compare what each flags, what it misses, how each labels the source of funds and how long an analyst needs to close each alert. Agree in advance how you will count a miss.

## Questions to take into the demo

| Question | Why it matters |
|---|---|
| Which chains and tokens do you cover? Send the list. | Headline counts do not show whether your assets are covered. |
| How are address labels made, and how fast do new ones arrive? | The labels decide what the score can see. |
| Do you build your own attribution data, or resell another vendor's? | Resold data may limit what you can investigate and tune. |
| How many hops do you trace, and can we set the depth? | A score that counts funds several hops away depends on how far the tool looks. |
| Do you track false positives and missed exposure? | No vendor publishes a comparable error rate. |
| What does your score scale mean, and can an analyst see the exposure path? | Scales differ between vendors, and you must explain decisions. |
| Can we set thresholds per category and per direction? | One default score rarely fits your risk appetite. |
| Which Travel Rule tools do you connect to? | Avoids a second integration. |
| Which incidents have you had, and how did you tell customers? | Your screening data sits with the vendor. |
| Can we see the ISO/IEC 27001 certificate or SOC 2 report? | A badge on the website does not show the scope or the date. |
| What exactly is billed, and what is the minimum? | Quotes are not comparable otherwise. |

For the identity side of a crypto onboarding, see our [Crypto KYC ranking](/providers/crypto/) and the checklist in [how to choose a KYC provider](/guide/how-to-choose-a-kyc-provider/).
