---
title: "AI Fraud Detection in Banking: How It Works and How to Test It"
seoTitle: "AI Fraud Detection in Banking: How It Works | BeVerified"
seoDescription: "How banks and fintechs use machine learning to catch fraud and scams, which rules apply to fraud models, what vendors publish, and how to test a model before you buy."
lede: "AI fraud detection uses machine learning models to score logins, payments and new accounts in real time, usually next to rules a fraud team writes itself. It catches patterns rules miss, such as a scam victim's hesitant typing or a ring of mule accounts, but it only works as well as the fraud labels and the testing behind it."
section: guide
cover_label: "Models against fraud"
cover_motif: network
cover_palette: dark
published: 2026-11-30
updated: 2026-11-30
author: andrii-klymenko
takeaways:
  - "Most bank fraud models are supervised machine learning: they learn from past transactions labelled as fraud or genuine and give every new event a risk score; rules still decide what happens at a given score."
  - "In the UK, authorised push payment fraud losses rose 19% to £576.4 million in 2025 while unauthorised fraud losses fell 5%, according to UK Finance; scams are where models need behavioural and payee signals, not only transaction history."
  - "Under the EU AI Act, AI used to detect financial fraud is excluded from the high-risk credit scoring category in Annex III, point 5(b)."
  - "In the US, the April 2026 model risk guidance (SR 26-2, OCC Bulletin 2026-13) covers machine learning fraud models but leaves generative and agentic AI outside its scope."
  - "The test that matters before signing is a back-test on your own labelled history, judged at the alert volume your team can actually work."
topics: [AI in Compliance, Fraud Prevention, Machine Learning, Scams, Account Takeover]
provider_slugs: [seon, sardine, unit21, feedzai, socure, quantexa]
ranking_keys: [fraud-prevention, aml]
about_terms: [account-takeover, authorised-push-payment-fraud, money-mule, transaction-monitoring]
mention_orgs:
  - name: "UK Finance"
    url: "https://www.ukfinance.org.uk/"
  - name: "Financial Crimes Enforcement Network (FinCEN)"
    url: "https://www.fincen.gov/"
  - name: "Board of Governors of the Federal Reserve System"
    url: "https://www.federalreserve.gov/"
  - name: "Office of the Comptroller of the Currency (OCC)"
    url: "https://www.occ.gov/"
  - name: "Prudential Regulation Authority (PRA)"
    url: "https://www.bankofengland.co.uk/prudential-regulation"
  - name: "European Commission AI Act Service Desk"
    url: "https://ai-act-service-desk.ec.europa.eu/"
faq:
  - q: "How is AI used in fraud detection?"
    a: "Banks and fintechs use machine learning models to score each login, payment or application for fraud risk in real time, to link accounts that share devices or payees, to spot behaviour that does not fit the customer, and to help investigators summarise cases. Rules written by the fraud team decide what to do at each score."
  - q: "Is AI fraud detection better than rules?"
    a: "They do different jobs. Rules are easy to explain and change on the day a new attack appears; models find combinations of signals no analyst would write as a rule. Most banks run both, with models scoring and rules acting on the score."
  - q: "Is AI fraud detection high-risk under the EU AI Act?"
    a: "Not under the credit scoring entry: Annex III, point 5(b) covers creditworthiness and credit scores but excludes AI systems used to detect financial fraud. A fraud tool can still fall under another Annex III point, for example if it is also used for credit decisions, so the use has to be checked case by case."
  - q: "Can AI detect authorised push payment scams?"
    a: "Partly. In a scam the real customer logs in and approves the payment, so device and password checks pass. Models look for other signals: unusual hesitation or a phone call during the session, a first payment to a new payee, payee accounts that behave like mules. Confirmation of Payee and a warning or hold at the right moment do the rest."
  - q: "What should I ask a vendor about its fraud model?"
    a: "Ask what data the model was trained on and whether your data will train models for other clients, whether you can run it on your own history before signing, whether it gives a reason for each score, how you test rule and model changes before they go live, and how drift is monitored after launch."
sources:
  - title: "Annual Fraud Report 2026 (press release)"
    publisher: "UK Finance"
    url: "https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release"
    accessed: 2026-11
  - title: "APP scams reimbursement dashboard"
    publisher: "Payment Systems Regulator"
    url: "https://www.psr.org.uk/information-for-consumers/app-scams-reimbursement-dashboard/"
    accessed: 2026-11
  - title: "FinCEN Alert on Fraud Schemes Involving Deepfake Media Targeting Financial Institutions (FIN-2024-Alert004)"
    publisher: "FinCEN"
    url: "https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf"
    accessed: 2026-11
  - title: "Treasury announces enhanced fraud detection processes, including machine learning AI, prevented and recovered over $4 billion in fiscal year 2024"
    publisher: "U.S. Department of the Treasury"
    url: "https://home.treasury.gov/news/press-releases/jy2650"
    accessed: 2026-11
  - title: "Artificial intelligence in UK financial services, 2024"
    publisher: "Bank of England and Financial Conduct Authority"
    url: "https://www.bankofengland.co.uk/report/2024/artificial-intelligence-in-uk-financial-services-2024"
    accessed: 2026-11
  - title: "AI Act, Annex III: High-risk AI systems referred to in Article 6(2)"
    publisher: "European Commission, AI Act Service Desk"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3"
    accessed: 2026-11
  - title: "SR 26-2: Revised Guidance on Model Risk Management"
    publisher: "Board of Governors of the Federal Reserve System"
    url: "https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm"
    accessed: 2026-11
  - title: "Agencies issue revised model risk management guidance (news release 2026-29)"
    publisher: "Office of the Comptroller of the Currency"
    url: "https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-29.html"
    accessed: 2026-11
  - title: "Regulation (EU) 2016/679 (GDPR), Article 22: Automated individual decision-making, including profiling (as adopted)"
    publisher: "legislation.gov.uk"
    url: "https://www.legislation.gov.uk/eur/2016/679/article/22/adopted/data.htm"
    accessed: 2026-11
  - title: "SS1/23 Model risk management principles for banks, 1. Introduction"
    publisher: "Prudential Regulation Authority, PRA Rulebook"
    url: "https://prarulebook.co.uk/guidance/supervisory-statements/ss01-23--model-risk-management-principles-for-banks/1--introduction/17-05-2024?p=1"
    accessed: 2026-11
---

A fraud model is only one part of a bank's defences. It sits between the signals a bank collects (devices, behaviour, payments, payees) and the decisions a fraud team makes (approve, hold, warn, block, open a case). This guide explains what the model does in that chain, which rules apply to it in the EU, US and UK, what the platforms in our [Fraud Prevention ranking](/providers/fraud-prevention/) publish about their signals and models, and how to test a model on your own data before you sign.

## What AI fraud detection is, and what it is not

Most fraud detection sold as "AI" is supervised machine learning. The model learns from historical events that were later confirmed as fraud or as genuine, then gives each new event a score. A rule then turns the score into an action: approve below one threshold, step up authentication above it, hold the payment above another.

Two other kinds of model sit next to it. Unsupervised models (anomaly detection) flag behaviour that is unusual for this customer or this device without needing fraud labels, which helps with attacks the bank has not seen before. Graph models look at links between accounts, devices, phone numbers and payees, which is how [money mule](/glossary/money-mule/) networks and synthetic identity rings show up.

Generative AI is newer and does a different job. It does not score payments. Vendors use it to summarise cases, draft notes and suspicious activity reports, and let analysts query data in plain language; our guide to [AI agents in KYC and AML](/guide/ai-agents-for-kyc-and-aml/) covers that side.

What AI fraud detection is not: a replacement for rules, a fixed product that works the same at every bank, or proof that a vendor catches more fraud. A model trained on one bank's card fraud says little about another bank's scam losses.

## The five jobs AI does in a fraud stack

| Job | Typical technique | What it catches | Where it sits in Fraud 1.0 |
|---|---|---|---|
| Score each payment or login | Supervised models on transaction, device and customer history | Card and payment fraud, unusual transfers | Fraud coverage, Decisioning |
| Spot a session that does not fit the customer | Behavioural biometrics: typing, swiping, navigation, hesitation | [Account takeover](/glossary/account-takeover/), bots, a scam victim being coached on the phone | Signals |
| Link accounts and payees | Graph analytics, consortium data shared across clients | Mule networks, synthetic identity rings, repeat fraudsters | Signals, Fraud coverage |
| Catch fraud at sign-up | Models on application, device and identity data | Synthetic and stolen identities, first-party fraud | Fraud coverage |
| Help investigators | Alert prioritisation, generative AI for case summaries and reports | Faster case work, fewer missed escalations | Investigations |

The last column points to the criteria in our [Fraud 1.0 methodology](/methodology/), which scores vendors on these jobs from public evidence.

## Why banks are adding AI now

The fraud that rules handled well is shrinking, and the fraud they handle badly is growing. UK Finance's [Annual Fraud Report 2026](https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release) shows unauthorised fraud losses falling 5% to £703.4 million in 2025, with £1.68 billion of unauthorised fraud prevented. Authorised push payment (APP) fraud went the other way: losses rose 19% to £576.4 million. Two thirds of APP cases started online and 17% through telecoms.

In [APP fraud](/glossary/authorised-push-payment-fraud/) the real customer logs in on their own phone and approves the payment. Device checks and passwords pass. What changes is behaviour: a long pause before the payment, a call running during the session, a first payment to a payee that has just received money from many strangers. Those are model problems, and in the UK they are also a cost problem, because payment firms now reimburse most in-scope APP losses (see the [PSR reimbursement dashboard](https://www.psr.org.uk/information-for-consumers/app-scams-reimbursement-dashboard/)).

Fraudsters use AI too. FinCEN's [deepfake alert of 13 November 2024](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) reported an increase since 2023 in suspicious activity reports describing deepfake media, used to open accounts with fake identity documents and in schemes including check fraud, card fraud, APP fraud and loan fraud. Our guide to [synthetic identity and deepfake fraud](/guide/synthetic-identity-and-deepfake-fraud/) maps those attacks to controls.

Public results exist, though rarely from banks. The US Treasury said its Office of Payment Integrity prevented and recovered over $4 billion in fraud and improper payments in fiscal year 2024, up from $652.7 million the year before, and that using machine learning to identify Treasury check fraud faster produced [$1 billion in recovery](https://home.treasury.gov/news/press-releases/jy2650). In the UK, the [Bank of England and FCA survey of 118 firms](https://www.bankofengland.co.uk/report/2024/artificial-intelligence-in-uk-financial-services-2024) found 33% already using AI for fraud detection, and a further 31% expecting to within three years.

## What fraud platforms publish about their signals and models

We checked what each provider in our Fraud Prevention ranking describes on its own pages, in two groups. Signals are the data a model learns from: behaviour, device, links between accounts, data shared across clients. Model controls are what a bank needs to run a model safely: its own models, testing before go-live, a reason per decision, help with case work. This is what a buyer can check ahead of a sales call. It does not measure how well a model works, and no vendor publishes detection rates in a form anyone can check.

Read the table as a record of disclosure. "Not described" means we did not find it on the vendor's pages, not that the product lacks it. The table covers the providers we have reviewed. Featurespace (Visa), BioCatch, Alloy, DataVisor, Oscilar and Nasdaq Verafin, which banks often shortlist for AI fraud detection, are not in it yet: they join the ranking and this table as we finish their reviews.

{% include "figures/fraud-ai-matrix.njk" %}

In November 2026 three things stood out. Link analysis and AI help with cases are the most common claims; behavioural biometrics, consortium data and rule testing are less common, and they are the features that matter most against scams and account takeover. A reason per decision is not universal, which matters when a customer complains about a blocked payment. And several vendors describe their models in general terms only, so "Not described" often means you have to ask in the demo.

Each name links to our review, and the full scores are in the [Fraud Prevention ranking](/providers/fraud-prevention/). The vendors start from different places, which shows in the table: [SEON](/providers/seon/) and [Sardine](/providers/sardine/) from device and behaviour signals, [Unit21](/providers/unit21/) from rules and case work, [Feedzai](/providers/feedzai/) from payment scoring, [Socure](/providers/socure/) from identity data and [Quantexa](/providers/quantexa/) from entity resolution.

## Rules that apply to AI fraud models

This section explains the rules; it is not legal advice.

**EU, AI Act.** The AI Act lists high-risk uses in Annex III. Point 5(b) covers AI that evaluates creditworthiness or sets credit scores, [with the exception of AI systems used for the purpose of detecting financial fraud](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3). A fraud model is therefore not high-risk under the credit scoring entry. It can still be caught by another point if the same system is used for something else, such as credit decisions, so the intended use of the system matters.

**EU, GDPR.** Article 22 of the GDPR gives people the right [not to be subject to a decision based solely on automated processing](https://www.legislation.gov.uk/eur/2016/679/article/22/adopted/data.htm) that has legal or similarly significant effects on them. A model that blocks a payment or closes an account with no person involved may meet that test. The decision is then allowed only under one of the exceptions (a contract, a law with safeguards, or explicit consent), and for the contract and consent routes the customer keeps the right to human intervention, to state their view and to contest the decision. A reason per decision and a review queue are what make those rights workable.

**US.** On 17 April 2026 the Federal Reserve, OCC and FDIC replaced the 2011 model risk guidance. The Federal Reserve's [SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm) supersedes SR 11-7 and SR 21-8 (the 2021 statement on BSA/AML models) and is expected to be most relevant to banking organisations with over $30 billion in total assets. Only two kinds of model are carved out: the [OCC's announcement](https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-29.html) states that generative AI and agentic AI models are not within its scope. A machine learning fraud score is not among them; case-summary and agent tools are left to each bank's own governance.

**UK.** The PRA's model risk principles, [SS1/23](https://prarulebook.co.uk/guidance/supervisory-statements/ss01-23--model-risk-management-principles-for-banks/1--introduction/17-05-2024?p=1), apply from 17 May 2024 to UK banks, building societies and PRA-designated investment firms with internal model approval for regulatory capital. Within those firms they cover all models, vendor models included, so a bought fraud model sits in the same inventory and validation process as the bank's own. Banks without such approval are not in scope, though the PRA says they may find the principles useful. The commercial pressure comes from liability: payment firms reimburse APP scam victims in scope of the PSR rules, which makes catching a scam before the payment leaves worth money to the bank, not only to the customer.

## How to test an AI fraud model before you sign

Vendor figures on false positives or detection rates come without a published method. The only result that counts is one on your own data.

1. **Back-test on your labelled history.** Give the vendor six to twelve months of events with confirmed fraud labels, hold back the most recent months, and score them blind. Ask for the result at your real operating point: how much fraud is caught at the number of alerts your team can work each day.
2. **Count money, not cases.** A model that catches many small card frauds and misses one large scam can look good on case counts and still lose money.
3. **Run it in shadow mode.** Before it blocks anything, let the model and any new rules score live traffic alongside your current setup for a few weeks and compare decisions.
4. **Read the reasons.** Pick twenty high scores and check that the reason given would make sense to an analyst and to a customer who complains.
5. **Ask about data rights.** Find out whether your data will train shared or consortium models, how it is separated from other clients, and what happens to it if you leave.
6. **Plan for drift.** Ask how performance is monitored after launch, who retrains the model, how often, and how you approve a new version.

If your team already works alerts in a [transaction monitoring](/glossary/transaction-monitoring/) system, run the same back-test on that queue: fraud and AML alerts often land with the same analysts.

## Where AI fraud detection falls short

**Labels arrive late.** A card fraud is confirmed within weeks; a scam may be reported months later, and some never are. A model learns only from what was labelled, so new attack types are under-represented until the labels catch up.

**Fraud is rare.** Genuine events vastly outnumber fraud, so a model that looks accurate overall can still miss most fraud. Judge it on fraud caught at a fixed alert volume, not on accuracy.

**Attackers adapt.** Once a pattern is blocked, fraudsters change it. Models need retraining, and rules remain the fastest way to react on the day a new attack appears.

**Explanations are partial.** Reason codes describe which inputs moved the score, not why the model learned that link. That is usually enough for an analyst, less so for a complaint or a regulator.

**Scams start outside the bank.** UK Finance's figures show most APP cases begin on online platforms and phone networks. A bank's model sees only the last step, the payment, which is why payee checks such as [Confirmation of Payee](/glossary/confirmation-of-payee/) and a well-timed warning matter as much as the score.
