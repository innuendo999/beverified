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
  - "In the US, 60% of institutions in the Federal Reserve's 2026 risk officer survey reported check fraud and 75% saw debit card fraud attempts; the April 2026 model risk guidance (SR 26-2) leaves only generative and agentic AI outside its scope."
  - "The test that matters before signing is a back-test on your own labelled history, judged at the alert volume your team can actually work."
topics: [AI in Compliance, Fraud Prevention, Machine Learning, Scams, Account Takeover]
provider_slugs: [seon, sardine, unit21, feedzai, socure, quantexa]
ranking_keys: [fraud-prevention, aml]
about_terms: [account-takeover, authorised-push-payment-fraud, money-mule, deepfake-identity-fraud, transaction-monitoring]
mention_orgs:
  - name: "Federal Reserve Financial Services"
    url: "https://www.frbservices.org/"
  - name: "Federal Bureau of Investigation (FBI)"
    url: "https://www.fbi.gov/"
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
  - q: "How to use AI for fraud detection?"
    a: "Start with the decisions you already make: approve, step up, hold, open a case. Add a model that scores each login, payment or application, let rules act on the score, and run it in shadow mode against your current setup before it blocks anything. Judge it on fraud caught at the number of alerts your team can work."
  - q: "What is the best AI fraud detection software?"
    a: "It depends on the fraud you lose most to. Our Fraud Prevention ranking scores platforms for banks and fintechs on fraud types covered, signals, decisioning, investigations and fit, from public evidence, and shows which one leads for each use case."
  - q: "Is AI fraud detection high-risk under the EU AI Act?"
    a: "Not under the credit scoring entry: Annex III, point 5(b) excludes AI systems used to detect financial fraud. A system used for credit decisions as well can still fall under that point, so the intended use has to be written down and checked."
  - q: "Can AI detect deepfakes and voice clones?"
    a: "Sometimes, but not in the payment itself. Liveness and injection-attack detection catch some deepfakes at onboarding. When a voice clone talks a customer into paying, the bank sees a genuine login, so models look at the session (a call running, hesitation) and at the payee (a new or mule-like account)."
  - q: "Should a bank build its own fraud model or buy one?"
    a: "Most do some of both: a vendor platform for signals, scoring and case work, with the bank's own rules and, at larger banks, its own models on top. Ask whether the vendor lets you run your own models and features, because that decides how much you can adapt later."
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
  - title: "Financial institutions report rising fraud trends across all major payment channels as criminal tactics evolve, risk officer survey finds (2026 Risk Officer Report)"
    publisher: "Federal Reserve Financial Services"
    url: "https://frbservices.org/news/press-releases/042226-financial-institutions-report-rising-fraud-trends-major-payment-channels-criminal-tactics-evolve-risk-officer-survey-finds"
    accessed: 2026-11
  - title: "Cybercrime losses reach all-time high (on the FBI 2025 Internet Crime Report)"
    publisher: "The Register"
    url: "https://www.theregister.com/2026/04/07/cybercrime_losses_reach_alltime_high/"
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
agent_ladder:
  title: "One payment, step by step"
  note: "An illustrative scam payment at a retail bank. The names of the signals are real; the scores and thresholds are made up to show the mechanics."
  caption: "Illustration, not vendor data. Real models use hundreds of features, and each bank sets its own thresholds and actions."
  rungs:
    - title: "Signals arrive"
      desc: "The customer logs in on their usual phone and starts a transfer."
      items:
        - { decision: "Device and login match the customer", basis: "Passes" }
        - { decision: "Payee was added two minutes ago", basis: "New payee" }
        - { decision: "A phone call is active during the session", basis: "Behaviour" }
        - { decision: "Payee account received money from many new senders this week", basis: "Link analysis" }
    - title: "The model scores the payment"
      desc: "One number for this payment, plus the inputs that moved it most."
      items:
        - { decision: "Risk score 870 out of 1,000", basis: "Example" }
        - { decision: "Top reasons: new payee, active call, mule-like payee", basis: "Reason codes" }
    - title: "A rule decides what happens"
      desc: "The fraud team writes the thresholds and actions, not the model."
      items:
        - { decision: "Below 400: approve", basis: "Rule" }
        - { decision: "400 to 799: show a scam warning, ask the purpose", basis: "Rule" }
        - { decision: "800 and above: hold the payment and call the customer", basis: "Rule" }
    - title: "The customer sees the action"
      desc: "The payment is held with a message that this looks like a scam and the bank will call."
      items:
        - { decision: "Payment held, not declined", basis: "Customer journey" }
    - title: "An analyst works the case"
      desc: "The case opens with the score, the reasons and the linked payee accounts."
      items:
        - { decision: "Analyst calls, customer confirms a 'bank' caller asked for the transfer", basis: "Outcome" }
        - { decision: "Label recorded as scam; payee account flagged", basis: "Feeds the next model" }
---

A fraud model is only one part of a bank's defences. It sits between the signals a bank collects (devices, behaviour, payments, payees) and the decisions a fraud team makes (approve, hold, warn, block, open a case). This guide follows one payment through that chain, then covers what fraudsters do with AI, whether to build or buy, what the platforms in our [Fraud Prevention ranking](/providers/fraud-prevention/) publish about their signals and models, which rules apply in the EU, US and UK, and how to test a model on your own data before you sign.

## What AI fraud detection is, and what it is not

Most fraud detection sold as "AI" is supervised machine learning. The model learns from historical events that were later confirmed as fraud or as genuine, then gives each new event a score. A rule then turns the score into an action: approve below one threshold, step up authentication above it, hold the payment above another.

Two other kinds of model sit next to it. Unsupervised models (anomaly detection) flag behaviour that is unusual for this customer or this device without needing fraud labels, which helps with attacks the bank has not seen before. Graph models look at links between accounts, devices, phone numbers and payees, which is how [money mule](/glossary/money-mule/) networks and synthetic identity rings show up.

Generative AI is newer and does a different job. It does not score payments. Vendors use it to summarise cases, draft notes and suspicious activity reports, and let analysts query data in plain language; our guide to [AI agents in KYC and AML](/guide/ai-agents-for-kyc-and-aml/) covers that side.

It does not replace rules, and it does not behave the same at every bank. A model trained on one bank's card fraud says little about another bank's scam losses, so a vendor's results elsewhere prove little about yours.

## One payment, step by step

The quickest way to see how the parts fit is to follow one payment. The example below is a scam: a customer is on the phone with someone posing as their bank and is sending money to a "safe account".

{% include "figures/agent-ladder.njk" %}

Some of this is easy to miss. The login was genuine, so a password or device check alone would have approved it. The model did not decide anything; it produced a score and reasons, and the bank's own rule chose a hold over a decline. And the analyst's label at the end is what the next version of the model learns from, which is why slow or missing labels hurt so much (more on that below).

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

Rules still catch the fraud they were written for. The growth is in fraud they catch badly. UK Finance's [Annual Fraud Report 2026](https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release) shows unauthorised fraud losses falling 5% to £703.4 million in 2025, with £1.68 billion of unauthorised fraud prevented. Authorised push payment (APP) fraud went the other way: losses rose 19% to £576.4 million. Two thirds of APP cases started online and 17% through telecoms.

In [APP fraud](/glossary/authorised-push-payment-fraud/) the real customer logs in on their own phone and approves the payment. Device checks and passwords pass. What changes is behaviour, which is exactly what the example above turns on. In the UK this is also a cost problem, because payment firms now reimburse most in-scope APP losses (see the [PSR reimbursement dashboard](https://www.psr.org.uk/information-for-consumers/app-scams-reimbursement-dashboard/)).

US institutions report pressure on older channels too. In the Federal Reserve Financial Services [2026 Risk Officer Report](https://frbservices.org/news/press-releases/042226-financial-institutions-report-rising-fraud-trends-major-payment-channels-criminal-tactics-evolve-risk-officer-survey-finds), based on more than 400 risk professionals surveyed in the fourth quarter of 2025, 60% of institutions reported check fraud, with counterfeit checks up 32% and check washing up 21%. Debit card fraud was the most widespread: 75% saw attempts, and respondents put it at 40% of their payments fraud losses. Account takeover by authorised parties, meaning account holders or people impersonating them, affected 23% of institutions. Check and card fraud have years of labelled history, which suits supervised models; scams and impersonation need the behaviour and payee signals.

Adoption is broad already. In the UK, the [Bank of England and FCA survey of 118 firms](https://www.bankofengland.co.uk/report/2024/artificial-intelligence-in-uk-financial-services-2024) found 33% using AI for fraud detection, and a further 31% expecting to within three years.

## AI against AI: deepfakes, voice clones and scripts

Fraudsters use the same tools. FinCEN's [deepfake alert of 13 November 2024](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) reported an increase since 2023 in suspicious activity reports describing deepfake media, used to open accounts with fake identity documents and in schemes including check fraud, card fraud, APP fraud and loan fraud. The FBI's 2025 Internet Crime Report counted 22,364 complaints involving AI with more than $893 million in reported losses, and named voice clones, fake identity documents and fake videos of public figures or loved ones; the FBI notes that it identifies these complaints from the words victims use, so the real number is likely higher ([The Register's summary of the report](https://www.theregister.com/2026/04/07/cybercrime_losses_reach_alltime_high/)).

Where the attack lands decides which defence works:

| Attack | Where it hits the bank | What can catch it |
|---|---|---|
| Deepfake selfie or injected video at sign-up | Onboarding | [Liveness detection](/glossary/liveness-detection/) and [injection attack detection](/glossary/injection-attack-detection/); see our [Liveness Detection ranking](/providers/liveness-detection/) |
| AI-generated identity documents | Onboarding | Document checks plus data that a fake cannot easily match: device, phone, bureau history ([synthetic identity fraud](/glossary/synthetic-identity-fraud/)) |
| Voice clone of a relative or a "bank officer" | The customer, outside the bank | Session behaviour during the payment, new or mule-like payee, a warning or hold before the money leaves |
| Voice clone or AI email of an executive (business email compromise) | A company's finance team | Payee verification, call-back rules, and models on unusual business payments |
| AI-written scam scripts at scale | The customer | The same payment-side signals; the script itself is invisible to the bank |

A bank's fraud model rarely sees the deepfake itself. It sees a genuine customer doing something unusual, or a new account that behaves like others it has seen. Our guide to [synthetic identity and deepfake fraud](/guide/synthetic-identity-and-deepfake-fraud/) goes deeper on the onboarding side, and the glossary entry on [deepfake identity fraud](/glossary/deepfake-identity-fraud/) defines the attack and the standards that apply.

## Build, buy or both

Few banks choose one. A typical setup is a vendor platform for signals (device, behaviour, consortium data), scoring and case management, with the bank's own rules on top and, at larger banks, its own models alongside the vendor's. What decides how far you can go is whether the platform lets you bring your own models and features, test changes before they go live, and export decisions and reasons into your own systems.

Buying gets you signals a single bank cannot build, such as data pooled across many clients, and a working case tool on day one. Building gets you models trained only on your customers and full control of the code, at the cost of a data science team and a model risk process to run it. The "Own models" and "Pre-launch tests" columns in the table below show which vendors describe that flexibility on their own pages.

## What fraud platforms publish about their signals and models

We checked what each provider in our Fraud Prevention ranking describes on its own pages, in two groups. Signals are the data a model learns from: behaviour, device, links between accounts, data shared across clients. Model controls are what a bank needs to run a model safely: its own models, testing before go-live, a reason per decision, help with case work. This is what a buyer can check ahead of a sales call. It does not measure how well a model works, and no vendor publishes detection rates in a form anyone can check.

**How we built this table.** On 27 November 2026 we read each vendor's product, solution and documentation pages for eight capabilities and recorded "Yes" only where a page describes the capability itself, with the page linked from the cell. A passing mention without detail is "Partly". Add-ons count as Yes, as in the ranking. We did not test the products and did not use analyst reports or vendor case studies with performance figures. The same records feed the Fraud 1.0 scores, so the table changes when a vendor's pages change and we re-check them.

Read the table as a record of disclosure. "Not described" means we did not find it on the vendor's pages, not that the product lacks it. The table covers the providers we have reviewed. Featurespace and BioCatch (both owned by Visa), Alloy, DataVisor, Oscilar and Nasdaq Verafin, which banks often shortlist for AI fraud detection, are not in it yet: they join the ranking and this table as we finish their reviews.

{% include "figures/fraud-ai-matrix.njk" %}

When we checked in November 2026, link analysis and AI help with cases were the most common claims. Behavioural biometrics, shared data and pre-launch testing were less common, though they matter most against scams and account takeover. A reason per decision was not universal, which matters when a customer complains about a blocked payment, and under the GDPR rules below. Several vendors describe their models only in general terms, so "Not described" often means a question for the demo.

Each name links to our review, and the full scores are in the [Fraud Prevention ranking](/providers/fraud-prevention/). The vendors start from different places, which shows in the table: [SEON](/providers/seon/) and [Sardine](/providers/sardine/) from device and behaviour signals, [Unit21](/providers/unit21/) from rules and case work, [Feedzai](/providers/feedzai/) from payment scoring, [Socure](/providers/socure/) from identity data and [Quantexa](/providers/quantexa/) from entity resolution.

## Rules that apply to AI fraud models

This section explains the rules; it is not legal advice.

**EU, AI Act.** The AI Act lists high-risk uses in Annex III. Point 5(b) covers AI that evaluates creditworthiness or sets credit scores, [with the exception of AI systems used for the purpose of detecting financial fraud](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3). A fraud model is therefore not high-risk under the credit scoring entry. The exception follows the purpose: if the same system is also used to assess creditworthiness, that use is high-risk, and other Annex III points can apply to other uses. The intended use of the system matters.

**EU, GDPR.** Article 22 of the GDPR gives people the right [not to be subject to a decision based solely on automated processing](https://www.legislation.gov.uk/eur/2016/679/article/22/adopted/data.htm) that has legal or similarly significant effects on them. A model that blocks a payment or closes an account with no person involved may meet that test. The decision is then allowed only under one of the exceptions (a contract, a law with safeguards, or explicit consent), and for the contract and consent routes the customer keeps the right to human intervention, to state their view and to contest the decision. A reason per decision and a review queue are what make those rights workable.

**US.** On 17 April 2026 the Federal Reserve, OCC and FDIC replaced the 2011 model risk guidance. The Federal Reserve's [SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm) supersedes SR 11-7 and SR 21-8 (the 2021 statement on BSA/AML models) and is expected to be most relevant to banking organisations with over $30 billion in total assets. Only two kinds of model are carved out: the [OCC's announcement](https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-29.html) states that generative AI and agentic AI models are not within its scope. A machine learning fraud score is not among them; case-summary and agent tools are left to each bank's own governance.

**UK.** The PRA's model risk principles, [SS1/23](https://prarulebook.co.uk/guidance/supervisory-statements/ss01-23--model-risk-management-principles-for-banks/1--introduction/17-05-2024?p=1), apply from 17 May 2024 to UK banks, building societies and PRA-designated investment firms with internal model approval for regulatory capital. Within those firms they cover all models, vendor models included, so a bought fraud model sits in the same inventory and validation process as the bank's own. Banks without such approval are not in scope, though the PRA says they may find the principles useful. The commercial pressure comes from liability: payment firms reimburse APP scam victims in scope of the PSR rules, which makes catching a scam before the payment leaves worth money to the bank, not only to the customer.

## How to test an AI fraud model before you sign

Vendor figures on false positives or detection rates come without a published method. The only result that counts is one on your own data.

1. **Agree the data terms first.** A back-test means sending the vendor real customer data. Put it under a data processing agreement that says where the data is stored, who can see it, that it will not train models for other clients without your consent, and when it is deleted.
2. **Back-test on your labelled history.** Give the vendor a period long enough to include confirmed scams, which are often reported well after the payment, hold back the most recent months, and have them scored blind.
3. **Fix the operating point before you look at results.** Decide how many alerts your team can work per day, then compare models at that alert volume. Ask for three numbers there: the share of fraud value caught, the share of fraud cases caught, and how many genuine customers were stopped for each fraud caught.
4. **Check speed.** Ask for decision time at the slowest end of the range your payments need, not only the average. A score that arrives after an instant payment has settled cannot stop it.
5. **Run champion and challenger.** Before it blocks anything, let the new model and rules score live traffic next to your current setup (shadow mode) for long enough to see a full pay cycle, then compare decisions case by case.
6. **Read the reasons.** Pick twenty high scores and check that the reason given would make sense to an analyst and to a customer who complains.
7. **Plan for drift.** Ask how performance is monitored after launch, who retrains the model, how often, and how you approve a new version.

If your team already works alerts in a [transaction monitoring](/glossary/transaction-monitoring/) system, run the same back-test on that queue: fraud and AML alerts often land with the same analysts.

## Where AI fraud detection falls short

**Labels arrive late.** A card fraud is usually disputed quickly; a scam may be reported much later, and some never are. A model learns only from what was labelled, so new attack types are under-represented until the labels catch up.

**Fraud is rare.** Genuine events far outnumber fraud, so a model that looks accurate overall can still miss most fraud. That is why the test above fixes the alert volume first.

**Attackers adapt.** Once a pattern is blocked, fraudsters change it. Models need retraining, and rules remain the fastest way to react on the day a new attack appears.

**Explanations are partial.** Reason codes describe which inputs moved the score, not why the model learned that link. That is usually enough for an analyst, less so for a complaint or a regulator.

**Scams start outside the bank.** UK Finance's figures show most APP cases begin on online platforms and phone networks. A bank's model sees only the last step, the payment, which is why payee checks such as [Confirmation of Payee](/glossary/confirmation-of-payee/) and a well-timed warning matter as much as the score.
