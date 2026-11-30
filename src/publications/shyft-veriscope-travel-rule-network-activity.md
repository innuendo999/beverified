---
title: 'Is Shyft Veriscope Still Active? 90 Days of Public Records'
seoTitle: 'Is Shyft Veriscope Still Active? Travel Rule Audit | BeVerified'
seoDescription: 'A 90-day audit of public Shyft Veriscope records found four posting firms, three of them in India, and no record that proves Travel Rule data reached a recipient.'
lede: 'Over 90 days in 2026, only four organisations posted Travel Rule attestations on the public Shyft Veriscope contract, and one Indian exchange made 90.2% of the posts. The public records show requests going out. They do not show any recipient getting the data.'
section: publications
cover_label: 'Veriscope public records'
cover_motif: magnifier
cover_palette: dark
published: 2026-11-30
updated: 2026-11-30
author: andrii-klymenko
takeaways:
  - 'From 21 August to 19 November 2026, 21 Analytics counted, and BeVerified re-counted, 10,385 Veriscope attestations from four posting organisations: Giottus, Unocoin, Carret and Endl.'
  - 'Shyft named six firms in its August 2021 rollout announcement (Binance, Deribit, Bitfinex, BitMEX, Tether and Huobi); none of them posted an attestation in the audited window.'
  - 'In four XRP payments from Giottus to a wallet labelled as Unocoin, the payment settled 70 to 90 seconds before the matching attestation appeared, so any data exchange started by those attestations came after the funds moved.'
  - 'An attestation records a withdrawal request. It does not show that the receiving firm got the customer data, and the public records do not show that for any transfer in the window.'
  - 'Before relying on any Travel Rule network, ask for a recent production record for the counterparties you need, with a timestamp and a confirmation of receipt.'
topics: [Travel Rule, Shyft Veriscope, Travel Rule Interoperability, Counterparty Due Diligence]
about_terms: [travel-rule, travel-rule-interoperability]
provider_slugs: [width, block-infrastructure, notabene]
ranking_keys: [travel-rule, crypto]
mention_orgs:
  - name: "Financial Intelligence Unit, India"
    url: "https://fiuindia.gov.in/"
faq:
  - q: 'Is Shyft Veriscope still active?'
    a: 'Shyft Veriscope still has some posting activity, but very little. In the 90 days from 21 August to 19 November 2026, 21 Analytics counted 10,385 attestations from four organisations, and 90.2% came from one Indian exchange, Giottus. None of the six firms named in Shyft''s 2021 rollout announcement posted in that window.'
  - q: 'Does a Veriscope attestation prove that Travel Rule data was delivered?'
    a: 'No. A Veriscope attestation is a public record of a withdrawal request that points to a destination wallet. Delivery happens off-chain between the two firms, so proof of receipt has to come from the firms themselves, not from the attestation.'
  - q: 'Who posts attestations on Shyft Veriscope?'
    a: 'In the audited window, four organisations posted: Giottus (9,371 attestations), Unocoin (895) and Carret (117), all in India, and Endl (2), registered for Canada and Poland. 21 Analytics could not verify the operating entity behind the Endl entry.'
  - q: 'Can Shyft Veriscope reach Binance?'
    a: 'The public records do not show it. Binance was named in Shyft''s 2021 rollout, but the audit found no Veriscope registry entry linked to Binance by name, domain or endpoint. Attestations did point at 305 Binance-labelled addresses in the window, with no posting Binance entry to answer them on-chain.'
  - q: 'Which Travel Rule providers reviewed on BeVerified mention Veriscope?'
    a: 'WIDTH, Block Infrastructure and Notabene name Veriscope among the networks they support or aim to reach. None of them says on the pages we checked that a Veriscope route is live with named counterparties, so treat those mentions as vendor-stated.'
sources:
  - title: 'Shyft Veriscope: How Active Is the Travel Rule Network?'
    publisher: '21 Analytics'
    url: 'https://www.21analytics.co/blog/shyft-veriscope-how-active-is-the-travel-rule-network/'
    accessed: 2026-11
  - title: 'Global crypto exchanges begin phased deployment of Veriscope'
    publisher: 'Shyft Network'
    url: 'https://www.shyft.network/newsroom/global-crypto-exchanges-begin-phased-deployment-of-veriscope-the-decentralized-solution-to-the-fatf-travel-rule'
    accessed: 2026-11
  - title: 'Veriscope documentation'
    publisher: 'Shyft Network'
    url: 'https://docs.veriscope.network/docs/latest/index.html'
    accessed: 2026-11
  - title: 'XRP Ledger payment E2001655004E697AC3058F4469F6D4077D576C1FCEE92E6BDCADB227FBE9BA6B'
    publisher: 'XRPSCAN'
    url: 'https://xrpscan.com/tx/E2001655004E697AC3058F4469F6D4077D576C1FCEE92E6BDCADB227FBE9BA6B'
    accessed: 2026-11
  - title: 'Veriscope attestation 0x5fb4dfffee53c4c940ce6b9a53146ac5d5a62461fae1fc3549f8119f0429b1e9'
    publisher: 'Shyft Network explorer'
    url: 'https://bx.shyft.network/tx/0x5fb4dfffee53c4c940ce6b9a53146ac5d5a62461fae1fc3549f8119f0429b1e9'
    accessed: 2026-11
  - title: 'FinTech Newsletter, 30th edition (January to March 2026)'
    publisher: 'JSA Advocates & Solicitors'
    url: 'https://www.jsalaw.com/wp-content/uploads/2026/04/JSA-Newsletter-FinTech-30th-Edition-January-March-2026.Final_.pdf'
    accessed: 2026-11
---

Shyft Veriscope runs [Travel Rule](/glossary/travel-rule/) messaging on top of Shyft, a public blockchain. It launched with big names in 2021, and it still shows up in vendors' lists of supported networks next to TRUST, TRP and others. A new audit of 90 days of public Veriscope records shows how little of that list is visible on-chain today.

In those 90 days one Indian exchange made nine of every ten posts, and none of the six firms Shyft named at launch posted anything.

The audit comes from 21 Analytics, a Swiss maker of Travel Rule software, which published its [full method and findings](https://www.21analytics.co/blog/shyft-veriscope-how-active-is-the-travel-rule-network/) on 30 November 2026. BeVerified did not run the audit. We re-counted the public Shyft and XRP Ledger records ourselves on 30 November 2026 and got the same numbers; the last section says what we checked and what we took from the audit.

## How Veriscope is supposed to work

In [Shyft's documentation](https://docs.veriscope.network/docs/latest/index.html), an attestation stands for a customer withdrawal request. The sending firm posts it to the Shyft Network with the destination wallet. Other firms on the network listen, and the one that controls that wallet answers directly. The two firms then swap encrypted customer data, address proofs and accept or reject messages over a private channel, and the documentation says this happens before the transaction goes on-chain.

So the public chain shows only the first step: a firm saying it wants to send to a wallet. The reply, the customer data and any receipt stay between the two firms and leave no public trace.

{% include "figures/veriscope-steps.njk" %}

Shyft [announced a phased rollout on 17 August 2021](https://www.shyft.network/newsroom/global-crypto-exchanges-begin-phased-deployment-of-veriscope-the-decentralized-solution-to-the-fatf-travel-rule) and named six firms taking part: Binance, Deribit, Bitfinex, BitMEX, Tether and Huobi. That announcement is likely where many old "Veriscope connects major exchanges" claims come from.

## Who posted attestations in 90 days

21 Analytics read every successful attestation event on the production Veriscope contract on Shyft mainnet from 21 August to 19 November 2026. It linked each posting address (a "Trust Anchor" in Veriscope terms) to an organisation through the endpoint that address registered on-chain.

| Posting organisation | Registered for | Attestations | Share |
|---|---|---:|---:|
| Giottus | India | 9,371 | 90.2% |
| Unocoin | India | 895 | 8.6% |
| Carret | India | 117 | 1.1% |
| Endl | Canada, Poland | 2 | under 0.1% |
| **Total** | | **10,385** | |

Our own count of the same contract and block range gave the same totals, and each posting address had registered an API endpoint on the organisation's own domain (giottus.com, unocoin.com, carret.in and endl.io). Shares are our arithmetic. The audit could not verify which legal entity operates the Endl entry. None of the six firms from the 2021 announcement posted a single attestation in the window.

Two limits matter here. A firm can listen and answer without ever posting, so these counts say nothing about how many firms receive. And Shyft lets a firm post for every withdrawal or only for new wallet addresses, so a high count is not the same as high volume.

## Where the attestations pointed

The blockchain analytics firm Global Ledger labelled the destination wallets for the audit: 133 addresses or clusters tied to 43 named exchanges and other services. The biggest targets had no posting Trust Anchor of their own in the window:

| Labelled destination | Attestations pointing to it | Posting Trust Anchor in the window |
|---|---:|---|
| Binance | 305 | None found |
| Gate.io | 32 | None found |
| Bybit | 13 | None found |
| Bitget | 9 | None found |
| Unocoin | 4 | Yes |

For Binance the audit found no registry entry linked to it by name, domain or endpoint, and notes that Binance names GTR as its main Travel Rule route. A wallet label shows where funds probably went. It does not show that anyone at that exchange saw the request.

## Four XRP payments, and the order of events

The only case where both sides were visible is Unocoin. 21 Analytics matched four Veriscope attestations to four successful XRP payments by sender, destination wallet, destination tag and timing. Together the payments moved 1,104.22805 XRP to a wallet labelled as Unocoin.

{% include "figures/veriscope-timing.njk" %}

We checked all four pairs. On [XRPSCAN](https://xrpscan.com/tx/E2001655004E697AC3058F4469F6D4077D576C1FCEE92E6BDCADB227FBE9BA6B) the first is a successful payment of 249.5 XRP at 04:57:00 UTC on 8 October 2026, from an account XRPSCAN labels as Giottus to an account it labels as Unodax and links to Unocoin's X account, destination tag 235907. The [matching attestation](https://bx.shyft.network/tx/0x5fb4dfffee53c4c940ce6b9a53146ac5d5a62461fae1fc3549f8119f0429b1e9) was posted by the Giottus Trust Anchor at 04:58:10 UTC and carries the same destination tag in its public data. The other three pairs line up the same way, and these four were the only payments from that Giottus account to that wallet between 8 and 14 October.

Giottus told 21 Analytics that all four payments went through its platform. It did not say whether, when or by which channel it sent the Travel Rule data. The audit reports no reply from Unocoin.

## Why the timing matters

In Veriscope's own workflow, the data exchange starts after an attestation is posted. Here every attestation came after the payment had already settled, so any exchange those attestations started came after the funds had moved.

India's rules are strict on this point. FIU-IND's updated guidelines for virtual digital asset providers of 8 January 2026 require immediate and secure transmission of originator and beneficiary data and [expressly prohibit post-facto submissions](https://www.jsalaw.com/wp-content/uploads/2026/04/JSA-Newsletter-FinTech-30th-Edition-January-March-2026.Final_.pdf), according to a summary by the law firm JSA. The audit also cites FATF's virtual asset guidance, which expects the data to go before or at the time of the transfer.

Three questions stay open. Did Giottus send the data in time some other way? Did it reach Unocoin? Did Unocoin answer through Veriscope at some later point? The chain records settle which event came first, but the private side of the exchange is not on them.

## What this means if you are choosing a Travel Rule provider

Some providers in our [Travel Rule ranking](/providers/travel-rule/) list Veriscope among their routes. [WIDTH](/providers/width/) names it as one of the networks it picks per counterparty, [Block Infrastructure](/providers/block-infrastructure/) names it as reachable through its adapter model, and [Notabene](/providers/notabene/) lists it in its protocol overview. None of them says on the pages we checked that a Veriscope route is live with named counterparties. After this audit, ask for proof before you count Veriscope as a working route.

The same test works for any network, not only Veriscope:

- List the exchanges and custodians your customers send to most, then ask the provider which route it uses for each of them.
- Ask for a recent production record for a counterparty you need: when the request went out, when the reply came, and proof the data was received. For Veriscope, the audit points to the "data requested" and "encrypted data received" records, which can be checked against the attestation without showing the customer data.
- Ask each counterparty directly which network it accepts, and for which of its legal entities.

The same goes for AI answers. If an assistant suggests Veriscope, look at how old its source is: a page from the 2021 rollout says nothing about who is reachable today.

How networks connect to each other is covered in our explainer on [Travel Rule interoperability](/glossary/travel-rule-interoperability/), and the [TRUST network guide](/guide/trust-network-explained/) shows what a members-only network with published due diligence looks like. If your firm has to keep Travel Rule data on its own servers, our [21 Analytics review](/providers/21analytics/) covers self-hosted software that connects to TRUST and TRP.

## What we checked, and what we did not

On 30 November 2026 we checked the audit against public records:

- **Attestations.** Through the public Shyft explorer we counted the events on the production Veriscope contract for the audit's block range: 10,385 from four posting addresses, split exactly as in the audit. Each address had registered an API endpoint on its organisation's domain.
- **Payments.** Through XRPSCAN we pulled the four Giottus payments to the Unocoin-labelled wallet from the XRP Ledger and found the four matching attestations, with the same timestamps and destination tags.
- **Background.** We opened Shyft's 2021 rollout announcement, the Veriscope documentation and a law firm's summary of the FIU-IND guidelines.

The Global Ledger wallet labels, the finding that no registry entry belongs to Binance, and Giottus's reply come from the audit; we did not check them. 21 Analytics says its evidence bundle (raw Shyft receipts, XRP Ledger responses, attribution records and reproduction scripts) is available on request from info@21analytics.co.

We did not contact Shyft before publishing, and the audit reports no comment from Shyft. If Shyft, Giottus or Unocoin sends a correction or a production record that changes these findings, we will update this article and say what changed.
