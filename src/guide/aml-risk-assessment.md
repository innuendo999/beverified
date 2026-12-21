---
title: "AML Risk Assessment: Template and Example"
seoTitle: "AML Risk Assessment: Template and Example | BeVerified"
seoDescription: "A free AML risk assessment template in Excel, four steps to fill it in, a worked example and the cases where regulators found the assessment wrong."
lede: "An AML risk assessment lists where criminals could misuse your business, rates each risk, checks your controls and shows what risk is left. Fill in the template on this page or download it for Excel, then compare it with the worked example."
section: guide
cover_label: "Risk assessment"
cover_motif: tiles
layout: guide-feature.njk
feature_palette: [mist, white, paper, white, paper, white, paper]
feature_how: "We read every rule and order in the original, searched our AML Fines Tracker and the AML provider records behind our ranking, and wrote the template rule ourselves. The worked example is made up."
feature_next:
  - title: "Compare AML software"
    text: "Our ranking of AML screening and monitoring providers, scored on a published rubric."
    url: /providers/aml/
  - title: "AML Fines Tracker"
    text: "Final AML, KYC and sanctions actions since 2025, each built from the regulator's own order."
    url: /aml-fines/
  - title: "Customer risk scoring"
    text: "How to rate one customer once the business-wide assessment is done."
    url: /glossary/customer-risk-scoring/
editor_take:
  # The owner chose this wording on 20 Dec 2026 (draft variant 1, approved in chat). Change only with his approval.
  text: "A risk assessment can be neat and still miss the point. American Express had one, and its regulator said it was about the wrong part of the bank. Before you rate a single risk, write down where your money actually comes from. Start there."
  date: 2026-12-20
published: 2026-12-18
updated: 2026-12-18
author: andrii-klymenko
takeaways:
  - "AMLA, the EU's anti-money laundering authority, asks for four things: a business overview, the risk before controls, the quality of controls and the risk that is left."
  - "UK law requires a risk assessment and an up-to-date written record of it. US bank examiners call it good practice, not a specific legal requirement, and build one themselves if the bank has none."
  - "In our AML Fines Tracker, every US order that names the risk assessment is a cease-and-desist order telling the bank to build, update or revise it."
topics: [Risk Assessment, AML Compliance, Business-Wide Risk Assessment]
provider_slugs: []
ranking_keys: [aml, aml/banks]
about_terms: [risk-based-approach, anti-money-laundering]
mention_orgs:
  - name: "Authority for Anti-Money Laundering and Countering the Financing of Terrorism"
    url: "https://www.amla.europa.eu/"
  - name: "Federal Financial Institutions Examination Council"
    url: "https://www.ffiec.gov/"
  - name: "Office of the Comptroller of the Currency"
    url: "https://www.occ.gov/"
  - name: "Financial Crimes Enforcement Network"
    url: "https://www.fincen.gov/"
faq:
  - q: "What should an AML risk assessment include?"
    a: "At least four parts: an overview of the business, the risks before controls, the quality of the controls and the risk that is left. Those are the minimum requirements in AMLA's guidelines. The risks cover customers, products and transactions, countries, and delivery channels."
  - q: "Is an AML risk assessment mandatory?"
    a: "In the UK, yes: regulation 18 of the Money Laundering Regulations 2017 requires it. In the EU, Article 10 of the AML Regulation requires it from 10 July 2027, and national laws apply until then. For US banks, the FFIEC manual says it is not a specific legal requirement, but examiners review it."
  - q: "How often should an AML risk assessment be updated?"
    a: "Set a yearly review date and update it sooner when a risk changes. AMLA's guidelines ask for a review date in each calendar year. The FFIEC manual sets no fixed schedule and expects an update when products, customers or countries change."
  - q: "What is the difference between a business-wide and a customer risk assessment?"
    a: "A business-wide risk assessment rates the risks of the whole firm. A customer risk assessment rates one customer, and its factors should follow from the business-wide one."
  - q: "Can a consultant or a vendor write the risk assessment?"
    a: "They can help. AMLA's guidelines allow outside help as long as the proposal and the approval stay inside the firm, and the firm must be able to explain the method and the results to its supervisor."
sources:
  - title: "Final Report: Guidelines on business-wide risk assessment under Article 10(4) AMLR"
    publisher: "AMLA"
    url: "https://www.amla.europa.eu/document/download/7d7a7071-aa17-4a5d-a726-108047df1a81_en?filename=Final%20Report%20-%20Guidelines%20under%2010%284%29%20AMLR.pdf"
    accessed: 2026-12
  - title: "Explainer: Guidelines on business-wide risk assessment"
    publisher: "AMLA"
    url: "https://www.amla.europa.eu/document/download/c9f4296a-703d-4f6e-8bca-234b3f7a65e0_en?filename=Explainer%20-%20GLs%20on%20business-wide%20risk%20assessment.pdf"
    accessed: 2026-12
  - title: "Regulation (EU) 2024/1624 (Anti-Money Laundering Regulation), Article 10"
    publisher: "Official Journal of the European Union"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R1624"
    accessed: 2026-12
  - title: "Money Laundering Regulations 2017, regulation 18"
    publisher: "legislation.gov.uk"
    url: "https://www.legislation.gov.uk/uksi/2017/692/regulation/18"
    accessed: 2026-12
  - title: "BSA/AML Examination Manual: BSA/AML Risk Assessment"
    publisher: "Federal Financial Institutions Examination Council"
    url: "https://bsaaml.ffiec.gov/manual/BSAAMLRiskAssessment/01"
    accessed: 2026-12
  - title: "Anti-Money Laundering and Countering the Financing of Terrorism Programs (proposed rule, 91 FR 18704)"
    publisher: "Federal Register"
    url: "https://www.federalregister.gov/documents/2026/04/10/2026-07033/anti-money-laundering-and-countering-the-financing-of-terrorism-programs"
    accessed: 2026-12
  - title: "Consent Order AA-ENF-2026-46, American Express National Bank"
    publisher: "Office of the Comptroller of the Currency"
    url: "https://www.occ.gov/static/enforcement-actions/eaAA-ENF-2026-46.pdf"
    accessed: 2026-12
---
{%- set ra = amlRiskAssessmentView -%}
American Express National Bank had an anti-money laundering (AML) risk assessment. Its US regulator, the Office of the Comptroller of the Currency (OCC), said in [an October 2026 order](https://www.occ.gov/static/enforcement-actions/eaAA-ENF-2026-46.pdf) that the document focused on a small range of deposit accounts and paid too little attention to the bank's main business, credit and charge cards. The bank neither admitted nor denied the findings, and a separate order set a $350 million penalty. That is why our template starts with what your firm sells most.

<figure class="gf-doc"><a href="/assets/img/guides/aml-risk-assessment/occ-amex-risk-assessment-finding.png"><img src="/assets/img/guides/aml-risk-assessment/occ-amex-risk-assessment-finding.webp" width="830" height="245" loading="lazy" decoding="async" alt="Excerpt from the OCC consent order: the bank's risk assessment was not appropriately tailored to its business activities because it focused on the risks in its relatively narrow demand deposit account products and services and insufficiently on the risks in its more dominant credit and charge card products"></a><figcaption>OCC consent order AA-ENF-2026-46, Article II, pages 2 to 3. The dashed line marks the page break; the underline is ours. Captured by BeVerified, December 2026.</figcaption></figure>

## AML risk assessment template

Rate each risk twice: first as if you had no controls, then by how well your controls work. The template works out the risk that is left. [Step-by-step help](#how-to-do-an-aml-risk-assessment-in-four-steps) is below the template.

{% include "figures/ara-tool.njk" %}

{% include "figures/ara-file.njk" %}

The template rates the whole business. To rate one customer, see [customer risk scoring](/glossary/customer-risk-scoring/).

## Is an AML risk assessment mandatory?

Yes in the UK and the EU, and expected for US banks:

<ul class="amx-cards amx-cards--three">
<li><strong>United Kingdom: yes, by law</strong>You assess the risks and keep an up-to-date written record, unless your supervisor tells you in writing that you don't need one.</li>
<li><strong>European Union: yes, with one EU rule from July 2027</strong>National laws apply until the AML Regulation takes over on 10 July 2027. It adds sanctions risk, and supervisors can exempt some non-financial sectors.</li>
<li><strong>US banks: expected, not a specific legal requirement</strong>Examiners review it. If it is missing or inadequate, they have to develop one for the bank.</li>
</ul>

The UK rule is [regulation 18](https://www.legislation.gov.uk/uksi/2017/692/regulation/18) of the Money Laundering Regulations 2017, and the EU one is [Article 10](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R1624) of the AML Regulation. AMLA, the EU's AML authority, has published [final guidelines](https://www.amla.europa.eu/document/download/7d7a7071-aa17-4a5d-a726-108047df1a81_en?filename=Final%20Report%20-%20Guidelines%20under%2010%284%29%20AMLR.pdf) on Article 10. Most firms should bring their assessment in line with them during 2028. Our [AMLR guide](/guide/amlr-2027/) has the other dates and a readiness check.

The US position comes from the [bank examination manual](https://bsaaml.ffiec.gov/manual/BSAAMLRiskAssessment/01) of the Federal Financial Institutions Examination Council (FFIEC). It may change: in April 2026 the Financial Crimes Enforcement Network (FinCEN) [proposed a rule](https://www.federalregister.gov/documents/2026/04/10/2026-07033/anti-money-laundering-and-countering-the-financing-of-terrorism-programs) that would require risk assessment processes in every covered firm's AML program. We found no final rule as of 18 December 2026.

## How to do an AML risk assessment in four steps

Describe the business, rate each risk before controls, check whether the controls work, then act on the risk that is left. These are the four minimum requirements in AMLA's guidelines, and they work outside the EU too.

### 1. Describe the business

Write down what you sell, to whom, in which countries and through which channels, with numbers for the last 12 months. Include what you outsource and what you plan to launch. We'd put your largest product at the top of the list: in the Amex order, that is where the assessment fell short.

### 2. Rate each risk before controls

Go through customers, products and transactions, countries, and delivery channels. Ask how someone could use this part of the business to launder money, finance terrorism or get around sanctions, then rate the risk as if you had no controls at all. Our guide to the [three stages of money laundering](/guide/three-stages-of-money-laundering/) has real cases to think with.

Use your own data for the rating. The FFIEC manual gives an example: two banks each send 100 international transfers a day. At the first, about 90% are recurring, well-documented payments for long-term customers. At the second, 90% are one-off or made for people who aren't customers. The count is the same and the risk may not be.

### 3. Check whether the controls work

Link each control to a risk it reduces. Then look at two things: is it designed well, and does it run that way every day? Audit findings, file samples, overdue reviews and alert backlogs answer the second question. We don't count a policy on paper as evidence that a control works.

### 4. Work out what is left and act on it

Combine the two ratings. Neither AMLA nor the FFIEC prescribes a scale, so you pick a method and write down why. Ours is deliberately simple:

{% include "figures/ara-matrix.njk" %}

Only strong controls lower a rating, and only by one level, so a high risk never becomes low on paper. Fix weak controls before partial ones. AMLA's [explainer](https://www.amla.europa.eu/document/download/c9f4296a-703d-4f6e-8bca-234b3f7a65e0_en?filename=Explainer%20-%20GLs%20on%20business-wide%20risk%20assessment.pdf) uses four levels (low, medium, substantial and high) and says on page 22 that its table is an illustration, not a required method.

Every high rating that remains needs a next step, an owner and a date.

## AML risk assessment example

Here is the template filled in for a made-up payment app.

{% include "figures/ara-example.njk" %}

Look at the first line. The firm checks company owners, but only once, so the control is partial and the risk stays high. The partner line is a medium risk that stays medium because nobody has tested the control. Both lines end in a task that someone can finish.

## What regulators found wrong

In the cases we read, regulators make banks redo the assessment, and in Europe they look hard at how firms rate customers.

{% include "figures/ara-stats.njk" %}

We searched the {{ ra.tracker.total }} actions in our [AML Fines Tracker](/aml-fines/) for the AML risk assessment. It comes up in {{ ra.tracker.us | length + ra.tracker.customer | length }} of them. All {{ ra.tracker.us | length }} US orders among them are cease-and-desist orders that tell the bank to build, update or revise the assessment. In the {{ ra.tracker.customer | length }} European cases, the problem was how the firm rated its customers, not the business-wide assessment.

Four of these cases in detail. The first concerns the business-wide assessment, the other three concern customer risk:

{% include "figures/ara-cases.njk" %}

{% include "figures/editor-take.njk" %}

The other US orders that tell a bank to update or revise its risk assessment: {% for o in ra.orders %}{% if loop.last and not loop.first %} and {% elif not loop.first %}, {% endif %}<a href="/aml-fines/#{{ o.id }}">{{ o.firm | replace(", N.A.", "") }}</a>{% endfor %}.

## When to update it and who signs it

At least once a year, and before any new product, channel or country. Set one review date a year. AMLA asks for a date in each calendar year, and if nothing needs to change, you record that conclusion and the reason. The American Express order sets a limit of 12 months.

Don't wait for that date when something changes. Under Article 10, EU firms will have to assess the risk before they launch a product, use a new channel or technology, or enter a new country or customer segment. Fast growth belongs on your list as well, as the Monzo case above shows.

Article 10 also says who does what: the compliance officer draws up the assessment and the management body approves it. The American Express order also requires the board to approve the assessment and to record its review in the minutes.

## What software can and can't do

Software supplies the evidence; deciding which risk matters most stays with you. AML software gives you evidence for steps 2 and 3: transaction volumes by country, alerts by product, overdue reviews and a [risk score](/glossary/customer-risk-scoring/) for each customer. Of the {{ ra.aml.total }} providers in our [AML software ranking](/providers/aml/), {{ ra.aml.scoring }} say their product scores risk for customers, alerts or both. Of those, {{ ra.aml.configurable | length }} describe a customer risk model you can set up yourself: {% for p in ra.aml.configurable %}{% if loop.last and not loop.first %} and {% elif not loop.first %}, {% endif %}<a href="/providers/{{ p.slug }}/">{{ p.name }}</a>{% endfor %}.

Before you sign, ask the vendor three questions:

1. Can we set the risk factors and weights to match our own assessment, and see who changed them and when?
2. Can we export the data behind each rating, such as transactions by country and alerts by product, for the yearly review?
3. When we launch a product or enter a new country, how long does it take to add it to the risk model, and who does the work?

If a vendor can't show you the first one in a demo, we'd keep looking.
