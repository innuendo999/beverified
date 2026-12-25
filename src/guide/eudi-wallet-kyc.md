---
title: "Which KYC Providers Support the EUDI Wallet?"
seoTitle: "EUDI Wallet Tracker for KYC: Providers and Country Status"
seoDescription: "Which of 15 KYC providers support the EUDI Wallet, which national wallets they can test, and where all 27 EU countries stand. Checked 25 December 2026."
lede: "None can take a certified wallet yet, because on 25 December 2026 we found no EU country that has one. Five of the 15 providers we checked say which national wallets they can test: Persona, Regula, IDnow, Entrust and GBG. All five list France."
section: guide
layout: guide-feature.njk
cover_label: "EUDI Wallet tracker"
cover_motif: person
cover_regions: [eu]
feature_palette: [white]
feature_how: "We read what each provider and each government has published, and used press reports where no official page gave a date. We tested none of the integrations."
published: 2026-12-25
updated: 2026-12-25
author: andrii-klymenko
takeaways:
  - "No EU country had a certified wallet on 25 December 2026. Denmark and Italy have opened national wallets without EU certification."
  - "Germany plans to open its d-you wallet on 2 January 2027 and Romania its RO Wallet on 14 January."
  - "On our reading of the regulation, banks have to accept the wallet from 24 December 2027 when a customer asks."
topics: [EUDI Wallet, eIDAS 2, Reusable Identity, Identity Verification]
provider_slugs: [persona, regula, idnow, onfido, gbg, sumsub, seon, alloy, ondato, signicat, didit, daon, fourthline, shufti-pro, zyphe]
ranking_keys: [eu]
about_terms: [eidas-2, reusable-digital-identity, know-your-customer]
mention_orgs:
  - name: "European Commission"
    url: "https://commission.europa.eu/"
faq:
  - q: "Can a bank use the EUDI Wallet for KYC?"
    a: "For the identity check, yes. The bank still does sanctions screening, risk assessment and the rest of customer due diligence."
  - q: "Does the EUDI Wallet replace document and selfie checks?"
    a: "No. Customers can refuse to use it, and ten EU countries have no launch date yet. Keep the document route or the national eID you accept now."
  - q: "What is the difference between a national ID app and an EUDI Wallet?"
    a: "A national ID app follows one country's rules. An EUDI Wallet falls under Regulation (EU) 2024/1183, has to be certified and should work in every EU country."
sources_inline: generated
sources:
  - title: "Regulation (EU) 2024/1183 (European Digital Identity Framework)"
    publisher: "EUR-Lex, Official Journal of the European Union"
    url: "https://eur-lex.europa.eu/eli/reg/2024/1183/oj/eng"
    accessed: 2026-12
  - title: "Commission Implementing Regulation (EU) 2025/848 on the registration of wallet-relying parties"
    publisher: "EUR-Lex, Official Journal of the European Union"
    url: "https://eur-lex.europa.eu/eli/reg_impl/2025/848/oj/eng"
    accessed: 2026-12
  - title: "eIDAS Dashboard: wallet providers"
    publisher: "European Commission"
    url: "https://eidas.ec.europa.eu/efda/wallet/lists-of-trusted-entities/wallet-providers"
    accessed: 2026-12
  - title: "eIDAS Dashboard: candidate wallets"
    publisher: "European Commission"
    url: "https://eidas.ec.europa.eu/efda/wallet-candidate/certified-wallet"
    accessed: 2026-12
---
{%- set ew = eudiWalletView -%}
The EUDI Wallet (EU Digital Identity Wallet) is a phone app that lets people in the EU prove who they are, online and in person. Each country provides or recognises its own.

<h2 id="providers">EUDI Wallet support by provider</h2>

{% include "figures/eudi-providers.njk" %}

<h2 id="status-by-country">EUDI Wallet status by country</h2>

{{ ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][ew.beforeDeadline.length] or ew.beforeDeadline.length }} countries name a launch window that ends before 24 December 2027, when banks must start accepting the wallet: {% for n in ew.beforeDeadline %}{{ n }}{% if loop.revindex == 2 %} and {% elif not loop.last %}, {% endif %}{% endfor %}.

The Commission's [page for wallet providers](https://eidas.ec.europa.eu/efda/wallet/lists-of-trusted-entities/wallet-providers) named no country on 25 December 2026. Its [list of candidates](https://eidas.ec.europa.eu/efda/wallet-candidate/certified-wallet) shows Croatia, Finland, Luxembourg and Spain.

{% include "figures/eudi-status.njk" %}

## When banks have to accept the EUDI Wallet

{% include "figures/eudi-dates.njk" %}

Our [report on the wallet deadline](/news/eu-digital-identity-wallet-deadline-december-2026/) covers the law in more detail.

## What changed in December 2026

<ol class="euw-log">{% for c in ew.changes %}<li><time datetime="{{ c.date }}">{{ c.day }}</time><span>{{ c.html | safe }}</span></li>{% endfor %}</ol>

## What to ask a provider before you sign

- Which national wallets have you tested, and can we see the result?
- Which can you take in production today?
- Who registers as the relying party, the business that asks the wallet for data: you or us?
- How do you check who issued the data and whether it was revoked?
- What evidence stays in our customer file?
- If a customer has no wallet, can they switch to a document and selfie without starting again?

Our [identity verification](/providers/identity-verification/) and [eKYC](/providers/e-kyc/) rankings compare providers on the rest of the check.
