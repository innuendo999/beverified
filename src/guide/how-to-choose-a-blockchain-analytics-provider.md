---
title: "How to Choose a Blockchain Analytics (KYT) Provider: Questions to Ask"
seoTitle: "How to Choose a Blockchain Analytics Provider | BeVerified"
seoDescription: "How to choose a blockchain analytics or KYT provider: questions on attribution data, risk scores, chain coverage, security record and price, then run a pilot."
lede: "Choose a blockchain analytics provider by checking where its address labels come from, whether you can see and tune what drives a risk score, and whether it covers the chains and tokens you actually handle. No independent lab tests these tools, so a pilot on your own past transfers is the best evidence you can get."
section: guide
cover_label: "Picking a KYT vendor"
cover_motif: magnifier
cover_palette: dark
published: 2026-12-02
updated: 2026-12-02
author: andrii-klymenko
takeaways:
  - "EU guidance expects crypto-asset service providers to consider blockchain analytics tools as part of monitoring, scaled to their volume and the assets they offer (EBA/GL/2024/01)."
  - "Ask each vendor how its address labels are made and how quickly new ones arrive: the labels decide what a risk score can see."
  - "No vendor publishes a comparable error rate, and in the Bitcoin Fog case Chainalysis said it had not compiled its false positives in one place, so test the tool on your own cases."
  - "Get the chain and token list in writing and check it against what your customers deposit, not against a headline count."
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
faq:
  - q: "What is a blockchain analytics provider?"
    a: "A blockchain analytics provider labels crypto addresses with the services and actors behind them, such as exchanges, mixers, sanctioned entities or hacks, and uses those labels to score wallets and transfers. Compliance teams use it to screen addresses before funds move, to monitor transfers over time (often sold as KYT) and to investigate alerts."
  - q: "What is the difference between KYT and wallet screening?"
    a: "Wallet screening checks one address at a point in time, usually before a deposit is credited or a withdrawal is sent. KYT (Know Your Transaction) monitors transfers on an ongoing basis and raises alerts when exposure changes. Most vendors sell both on the same data."
  - q: "Is there an independent test for blockchain analytics tools?"
    a: "We found no independent lab test or certification that compares the accuracy of blockchain analytics vendors, nothing like iBeta's liveness testing for identity verification. That is why a pilot on your own past transfers and known cases matters more than vendor accuracy claims."
  - q: "How much does blockchain analytics software cost?"
    a: "Most business plans are quoted, not published. Some vendors sell retail check credits; AMLBot, for example, prices credits from $1 down to $0.10 depending on the bundle and quotes its business plans on request. Ask what counts as a billable check and what minimums apply."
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
  - title: "United States v. Sterlingov, Memorandum Opinion and Order (Dkt. 259, 29 Feb 2024)"
    publisher: "U.S. District Court for the District of Columbia (via CourtListener)"
    url: "https://storage.courtlistener.com/recap/gov.uscourts.dcd.232431/gov.uscourts.dcd.232431.259.0_2.pdf"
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

Most blockchain analytics demos look alike: paste an address, get a risk score, follow the funds on a graph. The differences sit behind that screen, in the labels the score is built on, the chains the data covers and the terms of the contract. This guide is the list of questions we would ask before signing, written for a compliance team at an exchange, a custodian, a payment firm or a bank that holds crypto for clients. We do not rank blockchain analytics vendors yet, so there are no scores here, only what to check.

## What the tool is for, and what regulators say about it

Compliance teams buy blockchain analytics for three jobs. Wallet screening checks one address before a deposit is credited or a withdrawal goes out. Transaction monitoring, usually sold as KYT (Know Your Transaction), watches transfers over time and raises an alert when exposure to a risky source appears. Investigation tools let an analyst follow funds across many hops to answer an alert or a law enforcement request. Our glossary entry on [Know Your Wallet](/glossary/know-your-wallet/) explains how address screening differs from checking that a customer owns a [self-hosted wallet](/glossary/self-hosted-wallet/).

In the EU, the European Banking Authority's [amended ML/TF Risk Factors Guidelines](https://www.eba.europa.eu/sites/default/files/2024-01/a3e89f4f-fbf3-4bd6-9e07-35f3243555b3/Final%20Amending%20%20Guidelines%20on%20MLTF%20Risk%20Factors.pdf) (EBA/GL/2024/01, applicable from 30 December 2024) ask firms to consider whether advanced analytics tools such as blockchain analytics are needed (guideline 4.74(d)). For crypto-asset service providers they go further: providers should have suitable monitoring tools, including advanced analytics tools, scaled to their volume and the crypto-assets they offer (21.11), and should apply those tools on a risk-sensitive basis on top of standard monitoring, in particular to trace links to criminal activity for transfers involving self-hosted addresses (21.13). Staff should also be trained to read the results (6.2(d)). The EBA's [Travel Rule guidelines](https://www.eba.europa.eu/sites/default/files/2024-07/6de6e9b9-0ed9-49cd-985d-c0834b5b4356/Travel%20Rule%20Guidelines.pdf) (EBA/GL/2024/11) name blockchain analytics as one of the technical means to tell whether an address is self-hosted (paragraph 77).

In the US, OFAC's [sanctions guidance for the virtual currency industry](https://ofac.treasury.gov/media/913571/download) (October 2021) says companies may consider blockchain analytics tools to identify and reduce sanctions risk. None of these texts names a vendor or sets accuracy criteria. Choosing one, and showing why, is left to you.

## Start with your chains, tokens and volumes

Before the first demo, write down which networks and tokens your customers actually deposit and withdraw, how many addresses you screen and how many transfers you monitor each month, and who will work the alerts. A custodian holding a few assets for institutional clients has different needs from a retail exchange listing hundreds of tokens.

Then ask each vendor for its chain and token list in writing and match it against yours. Headline counts vary widely and do not tell you whether your assets are covered. [Scorechain's homepage](https://www.scorechain.com/), for example, says it covers 28+ blockchains, while the wallet screening in [Blockpass](/providers/blockpass/) covers five chains according to our review. Ask separately about stablecoins on each network you use, and about what the tool does when funds cross a bridge to another chain.

## Attribution: where the labels come from

A risk score is only as good as the labels behind it. When the tool says an address belongs to a mixer, an exchange or a sanctioned entity, someone or something made that link. Ask how: by clustering heuristics run on chain data, by the vendor's own investigations, by data from partners or law enforcement, or by sanctions lists such as OFAC's SDN entries. Ask how quickly a new label (a fresh hack, a newly listed address) reaches your screening, and whether you are told when a label that affected your past decisions changes.

Ask also whether the vendor tracks its own mistakes. In the Bitcoin Fog prosecution, a US district court admitted evidence based on Chainalysis Reactor after the defense argued it had no known error rate. The [court's opinion](https://storage.courtlistener.com/recap/gov.uscourts.dcd.232431/gov.uscourts.dcd.232431.259.0_2.pdf) (29 February 2024) records Chainalysis saying it had not gathered false positives and false negatives in a central location, and finds the tool reliable on other grounds, such as the fact that competing tools and manual tracing can replicate its clustering and the witnesses' experience with it. The court also notes that Reactor was not the only evidence in the case. That ruling is about admissibility in a criminal trial, not about how well any tool fits a compliance program. For a buyer the useful point is narrower: do not expect a published, comparable error rate from any vendor, and plan to measure it yourself.

## Risk scores and rules: can you see and tune them

A single number from 0 to 100 is hard to defend to an auditor. Ask what the score is made of and whether an analyst can see it: which entities the address is exposed to, whether the exposure is direct or several hops away, and what share of the funds it covers. Then ask what you can change. Can you set your own thresholds per risk category, treat direct and indirect exposure differently, and write different rules for deposits and withdrawals? Can you record why an alert was closed?

The EBA guidelines treat a high-risk result from an analytics tool as a risk factor in its own right (21.3(g)), so whatever the tool flags has to lead to a documented decision. Check that the tool keeps the score, the exposure path and the decision together, and that you can export them. Our [transaction monitoring guide](/guide/transaction-monitoring-a-complete-guide/) covers alert handling in general.

## How it fits your stack and your Travel Rule tool

Ask for the API documentation before the demo, not after. You need screening calls fast enough to run before a withdrawal is released, webhooks for KYT alerts, and a way to send alerts into the case management you already use. Ask whether the vendor offers a sandbox with real chain data.

Many firms also need blockchain analytics inside their [Travel Rule](/glossary/travel-rule/) workflow, to screen the counterparty address and to spot self-hosted wallets. Some Travel Rule tools build analytics in, others let you bring your own vendor. [Ospree](/providers/ospree/) screens wallets with data from TRM Labs, Crystal and Global Ledger and accepts keys for other providers; in [CryptoSwift](/providers/cryptoswift/) we saw settings to connect Scorechain, AMLBot or Lukka with your own key. If you already have a Travel Rule provider, check which analytics vendors it connects to before you pick one. Our [Travel Rule ranking](/providers/travel-rule/) lists the tools we review.

## Security and vendor risk

Your analytics vendor sees every address you screen and, through them, a map of your customers' activity. Treat it as part of your own security perimeter. Ask for its incident history and how it tells customers. Chainalysis, for example, [disclosed in October and November 2026](https://www.chainalysis.com/blog/security-incident-october-30/) that an attacker reached its internal tools and exposed login data for all its users, and it took Reactor, KYT and address screening offline before restoring them on 7 November; our [incident tracker](/incidents/) keeps the timeline and the vendor's response. Ask what your fallback is if screening is down.

For certifications, ask for the certificate, not the logo. An [ISO/IEC 27001](/glossary/iso-27001/) certificate names the certification body and the scope; a [SOC 2](/glossary/soc-2/) report names the auditor and the period. When Scorechain [announced ISO/IEC 27001:2022 certification](https://www.scorechain.com/blog/iso-27001-2022-certification) in April 2026, it named the certification body, which gives you something to check. Ask where screening data and investigation notes are stored and for how long.

## Price: find out what counts as a check

Most vendors quote business plans rather than publish them. Some sell retail check credits: [AMLBot's plans page](https://blog.amlbot.com/amlbot-plans-explained/) prices credits from $1 down to $0.10 depending on the bundle, one credit per standard check, while its business pricing is on request. Retail prices tell you little about an enterprise contract, so ask each vendor the same questions:

- What is billed: each address screened, each transfer monitored, each re-screen, each investigation seat?
- Is there a monthly or annual minimum, and does it cover usage?
- Are chains, tokens or API calls priced separately?
- What happens to price if your volume doubles?

## Run a pilot on your own history

Because no independent test compares these tools, the best evidence is your own. Take a few hundred past transfers that you already know the answer to: deposits you blocked, alerts that turned out to be clean, addresses later named in a sanctions action or a hack. Run them through two or three vendors in a sandbox and compare what each flags, what it misses and how long an analyst needs to close each alert. Agree in advance how you will count a miss.

## Questions to take into the demo

| Question | Why it matters |
|---|---|
| Which chains and tokens do you cover? Send the list. | Headline counts do not show whether your assets are covered. |
| How are address labels made, and how fast do new ones arrive? | The labels decide what the score can see. |
| Do you track false positives and missed exposure? | No vendor publishes a comparable error rate. |
| Can an analyst see the exposure path behind a score? | You must explain decisions to auditors. |
| Can we set thresholds per category and per direction? | One default score rarely fits your risk appetite. |
| Which Travel Rule tools do you connect to? | Avoids a second integration. |
| Which incidents have you had, and how did you tell customers? | Your screening data sits with the vendor. |
| Can we see the ISO/IEC 27001 certificate or SOC 2 report? | A logo is not evidence. |
| What exactly is billed, and what is the minimum? | Quotes are not comparable otherwise. |

For the identity side of a crypto onboarding, see our [Crypto KYC ranking](/providers/crypto/) and the checklist in [how to choose a KYC provider](/guide/how-to-choose-a-kyc-provider/).
