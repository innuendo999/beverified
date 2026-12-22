# Travel Rule scoring methodology, Travel Rule 1.0 (final, 2026-12-07)

Status: **final, approved by the owner on 2026-12-07** after a public consultation and a second round of provider comments (21 Analytics, email and Doc comment of 1 Dec; section 6). The 1 Dec text was approved first and never published; the changes of 7 Dec are wording and logic only, plus pricing for the Travel Rule product only and the NDA route for security certificates (section 7). Provider-facing text: Claude Doc "BeVerified Travel Rule Methodology 1.0 (final text, v4)". History: first approved on 2026-11-25 (buyer profile, criteria, weights, pricing at 10%, network type as a label) and revised the same day after a critique. Draft v3 ("BeVerified Travel Rule Methodology 1.0 (draft for consultation, v3)", Google Doc) went to every ranked provider on 2026-11-25 with comments to support@beverified.org by 2 Dec 2026; it added two proposals (a network size bonus and calibration) and four open questions. Comments came from 21 Analytics (Lucas Betschart, COO) and CryptoSwift (Uve Poom); both are ranked providers, so every comment is weighed for who it helps (section 6). The owner's decisions of 2026-12-01 are in section 7.

**Publication:** planned for 6 Dec 2026, moved to 7 Dec 2026 to answer the comments of 1 Dec first. Earlier plan: The comment window on draft v3 closes on 2 Dec. The cap on provider-stated connections (4.1) is new after the consultation, so providers get the final text with a list of changes on 2 Dec and may comment on the cap until 5 Dec. A comment that raises a fact we missed is answered before publication. No provider has a Travel Rule 1.0 score yet; the methodology section is published before any score.

Applies to the ranking `/providers/travel-rule/` (rankings.yml key `travel-rule`, 11 providers on 2026-11-25). Replaces the shared rubric v3.0 for this ranking only. The H1 and title stay as they are.

Background: the owner decided on 2026-11-04 to build a separate Travel Rule methodology with more weight on network and protocol coverage, and announced it to 21 Analytics, which is #1 in the ranking and buys sponsored placements. The process therefore has to be visibly vendor-neutral (see "Neutrality safeguards").

## 1. Buyer profile (ICP)

**Primary buyer:** a licensed or registered virtual asset service provider (VASP; a CASP under MiCA in the EU) that sends and receives crypto transfers for customers and must exchange originator and beneficiary data with the counterparty: centralised exchanges, banks, brokers, custodians and wallet providers, OTC desks, crypto payment firms and stablecoin issuers. (1 Dec 2026: "VASP" replaces "CASP" as the general term, CryptoSwift's comment; banks added, suggestion in the v3 draft.)

- **Where:** EU and EEA (Transfer of Funds Regulation 2023/1113 and EBA Travel Rule Guidelines, no threshold for CASP-to-CASP transfers), UK, Switzerland, North America (US: FinCEN Travel Rule at USD 3,000, stablecoin issuers under the GENIUS Act rules; Canada), and APAC markets with their own networks (South Korea, Singapore, Japan, Hong Kong). VASPs in the Middle East, Latin America and Africa have the same jobs; the score does not change by region. (1 Dec 2026: Canada and the other regions added after CryptoSwift's comment.)
- **Who decides:** the MLRO or head of compliance, with the CTO or engineering lead for integration and the DPO or CISO for data protection and vendor risk.
- **Size:** from a newly licensed CASP with a few thousand transfers a month to a large exchange with millions. Size changes the deployment and price questions, not the core job.
- **Secondary buyers:** banks with crypto custody, and payment firms adding stablecoin rails. Same jobs, stricter vendor risk review.

Situations that change the right choice but are not "better" or "worse" go into the fit check, not the score: hosted, self-hosted or hybrid (personal data kept on the customer's side, the rest hosted), the region where data must stay, which networks the buyer's main counterparties use, monthly volume, and whether Travel Rule data shows next to blockchain analytics and sanctions screening in one view.

## 2. Jobs to be done and pains

| Job | What goes wrong today | Source |
|---|---|---|
| **J1. Exchange Travel Rule data with every counterparty I transact with, both ways** | Counterparties sit on different networks and protocols; a transfer to a counterparty you cannot reach becomes a manual email, a delayed credit or a returned deposit | ADAN, CryptoUK and GDF report (Jul 2025) on interoperability; Notabene State of the Travel Rule 2025 (vendor research): 19.8% of VASPs return deposits that arrive without Travel Rule data |
| **J2. Know who is on the other side of an address** | Telling a self-hosted address from a VASP address, and finding which VASP, is error-prone; a wrong classification is itself a breach | EBA consultation responses; FATF targeted updates on VASP identification |
| **J3. Prove that a self-hosted wallet belongs to my customer** (EU: above EUR 1,000) | Verification adds friction; methods differ in how much proof they give and how much they annoy customers | EBA/GL/2024/11; ADAN, CryptoUK and GDF report |
| **J4. Decide whether I may send personal data to this counterparty** | Counterparty due diligence is slow and repetitive; some counterparties sit in jurisdictions where the rule is not yet in force (sunrise issue) | ADAN, CryptoUK and GDF report; VerifyVASP (vendor) argues the real bottleneck is counterparty due diligence, not interoperability |
| **J5. Handle incomplete or missing data and prove what I did** | The EBA expects detection of missing information and a documented decision (execute, reject, return or suspend) | EBA/GL/2024/11 |
| **J6. Keep customer data safe while it travels** | Personal data passes through intermediaries; GDPR, and DORA for EU CASPs, require knowing who holds it and where | GDPR; DORA Art. 28 and 30 |
| **J7. Go live fast and keep transfers moving** | Integration work, test environments, and support when a transfer is stuck | buyer profile |
| **J8. Know what it will cost** | Most vendors quote only after a sales call; cost per message or per month decides the choice for small CASPs | buyer profile |

FATF context: in its July 2026 update, 83% of surveyed jurisdictions had Travel Rule legislation, while almost half had not yet taken any Travel Rule supervisory or enforcement action. Enforcement is starting, so a tool that only looks compliant on paper is the risk.

## 3. What a buyer should weigh, and what we can score

| Question a buyer asks | Can public evidence answer it? | Where it goes |
|---|---|---|
| Can I reach my counterparties? | Partly: which connections are live and whether the other side confirms them | Criterion 1 |
| How big is each network? | No: vendor counts are self-declared and not comparable | Not scored, not compared |
| Is a network vendor-run, member-governed or an open protocol? | Yes, but it is a design choice, not a quality | Shown as a label, not scored |
| Will it tell me who is behind an address and help me vet them? | Partly: discovery, due diligence data, sunrise handling | Criterion 2 |
| How do my customers prove a self-hosted wallet? | Yes: methods named in docs | Criterion 3 |
| What happens when data is missing? | Partly: documented workflows | Criterion 4 |
| Who can read my customers' data in transit and at rest? | Partly: encryption design, data location, deployment | Criterion 5 |
| How fast can we integrate, and who helps when a transfer is stuck? | Partly: docs, sandbox terms, published support terms | Criterion 6 |
| Can I trust the vendor's security? | Partly: confirmed certificates, incidents | Criterion 7 |
| What will it cost? | Partly: published prices or a stated price basis | Criterion 8 |
| Hosted or self-hosted? Data region? Which networks matter to me? | Yes, but the answer depends on the buyer | Fit check (exists on reviews), no points |
| Does it work at my volume, and how fast are messages delivered? | No public evidence | "What to test in a pilot" |
| Is the service up? | No: a SaaS uptime figure is the vendor's own statement and self-hosted uptime depends on the customer (both commenters agreed, 26 Nov 2026) | Not scored; "What to test in a pilot" |
| Does it sit next to my blockchain analytics and sanctions screening? | Partly, but what fits depends on the buyer's existing tools | Fit check, no points (CryptoSwift's comment, 26 Nov 2026) |

## 4. Eligibility, criteria, weights and score

**Eligibility.** A published BeVerified review, and a generally available product that sends and receives Travel Rule messages using the IVMS101 data standard. A provider that fails is left out, not scored low. (IVMS101 moved here from a scored row: every candidate has it, so as points it would only add the same score to all.)

| # | Criterion | Weight |
|---|---|---|
| 1 | Counterparty reach | 30% |
| 2 | Counterparty identification and due diligence | 15% |
| 3 | Self-hosted wallet verification | 10% |
| 4 | Country rules, missing data and audit trail | 10% |
| 5 | Data protection in transit and at rest | 10% |
| 6 | Integration and support | 10% |
| 7 | Vendor security assurance | 5% |
| 8 | Pricing transparency | 10% |

**Criterion score (calibrated, owner decision 2026-12-01).** For criteria 1 to 7, after the evidence for every eligible provider is collected and before any score is published, each criterion gets a top: the highest number of points any eligible provider reached, but never lower than 3 points and never higher than the criterion's maximum. Criterion score = 1 + 4 x min(points, top) / top, not rounded. So the best provider on a criterion scores 5, and if every provider is weak on a criterion (best below 3 points), nobody gets a 5 there. A row that no provider earns adds nothing to any score. The calibration rule was in draft v3 and applies to every provider the same way (the own-network rows and the cap in 4.1 changed after the provisional run of 1 Dec, which the public text says); the tops are recomputed only at a full re-score, never for one provider. Criterion 8 uses its own scale (4.8).

A feature with no public evidence earns no points, and no weight moves, for every criterion including pricing. Each evidence item counts in one criterion only. A feature counts if the vendor documents it on any plan or as an option the customer can turn on; the review names the plan. One exception to public evidence (owner, 2026-12-07): a security certificate or audit report shown to the editor under NDA (4.7).

**Travel Rule score** = weighted average of the eight sub-scores, rounded to 0.1, minus 0.3 for each regulatory action, disclosed breach or security incident in the last 24 months (`incidents.yml`, `counted: false` excluded), floor 1. Grades: Excellent 4.5+, Great 4.0 to 4.4, Very Good 3.5 to 3.9, Good 3.0 to 3.4, Fair below 3.0. Stored in `category_scores.travel-rule`. **Ties** (owner, 2026-12-01): the unrounded score decides; if it is equal, the higher reach score, then the name.

### 4.1 Counterparty reach (30%)

| Connection | Points |
|---|---|
| Live and confirmed by the other side | 1 |
| Live, stated only by the provider | 0.5 |
| Bridge built on someone else's software | 0.5 |
| Works only through the customer's own membership, or inbound only | 0.25 |
| Provider's own network with a published list of participants by name | 0.5 |
| Provider's own network without such a list | 0.25 |
| Old major version only, "on request", planned, pending, historical | 0 |
| Reach for counterparties without a tool (secure email or web form) | 0.5, once |

Points summed, cap 4 (the calibrated top applies). **Provider-stated cap (owner decision 2026-12-01; reworded 2026-12-07 after a provider called it unclear):** the rows "live, stated only by the provider" and "bridge" add at most 1.5 points together, so a provider's own statements give no more than half of a top reach score. Confirmed connections, own networks, receive-only or membership routes and the no-tool route are not capped. The cap removes points, not connections: a connection over the cap still counts as live everywhere else (4.2 row 3). An own network stays outside the cap because its list of participants by name is a public artefact we can check. Reason: the dry run showed one provider reaching the maximum mostly from its own statements, which then set the calibrated top for everyone; a buyer can't rely on a connection nobody else confirms. This rule was not in draft v3 and is flagged to providers before publication. Own networks were lowered on 2026-12-01 (from 1 and 0.5): a list published by the network's own vendor is that vendor's statement, not a confirmation by another side, and a participant list is not proof of reach (21 Analytics' comment, section 6). "Confirmed by the other side" = the network operator lists the connection; or the protocol lists the provider as an implementer; or another implementer of the protocol has published a working connection with the provider. This lets connections to open protocols (no operator) be confirmed as well as connections to operated networks. A protocol counts only in its current major version or a version its own documentation calls compatible, checked against its repository or site. "On request" and "coming soon" score 0 until documented as available. OpenVASP is not counted as a protocol; TRP is. Network size is never scored; network type is a label only.

**Contradicted confirmations (owner, 2026-12-22).** A connection the other side confirms earns 0.5, as provider-stated and inside the cap, when the provider's own documentation contradicts it, for example by saying that the documented flow does not satisfy the Travel Rule. Applies to every provider. First case: Sumsub and GTR. GTR shows Sumsub under "Protocols Supported"; Sumsub's GTR page describes a name match that "cannot be considered a solution satisfying the Travel Rule requirements". With 1 point Sumsub would be #2 (net 3.72) instead of #4 (3.57), above 21 Analytics, which buys sponsored placements, so the reason is also in the public changelog. Checked on 2026-12-22: no other confirmed link in the ranking is known to be contradicted.

### 4.2 Counterparty identification and due diligence (15%)

| Evidence | Points |
|---|---|
| Tells whether an address belongs to a VASP and which one (directory, attribution or both) | 1 |
| The product itself shows due diligence data on the counterparty: licence or registration status, questionnaire results or a sanctions check | 1 |
| The provider runs a network, or has a live connection (0.5 points or more in 4.1, before the cap) to one, that checks members before they join, documented by the network | 1 |
| Documented handling of counterparties where the rule is not yet in force | 0.5 |
| Stated update frequency of counterparty records | 0.5 |

Notes (2026-12-07, after 21 Analytics' email): supporting an open protocol never lowers a score; a protocol connection earns reach points like any other and row 2 is open to every tool. An identifier such as an LEI shows a legal entity, not a licence, so it does not earn row 2 on its own. A network's member checks count in row 3 only.

### 4.3 Self-hosted wallet verification (10%)

| Evidence | Points |
|---|---|
| Each kind of proof that can be checked cryptographically or on-chain: a signed message (by any route, AOPP included, counted once), a micro-transaction, another wallet protocol | 1 each |
| Screenshot or video | 0.5 |
| Proof methods together, at most | 3 |
| Records for each transfer whether the other address is self-hosted or hosted, by any method, including the customer's declaration | 0.5 |
| Stores or links the proof with the transfer record | 0.5 |

Row 4 reworded on 2026-12-07 (was "Flags an address as self-hosted"): as applied it double-counted address attribution already scored in 4.2 row 1, and a customer's declaration was credited for one provider and not for another. Identifying whether an address is self-hosted is a separate step before any proof and applies to every transfer (EBA/GL/2024/11 section 4.8.2, paras 77 to 79: technical means, then the customer). The row scores the record, not the reliability of a heuristic. Which VASP owns an address counts in 4.2 only.

### 4.4 Country rules, missing data and audit trail (10%)

| Evidence | Points |
|---|---|
| Applies each country's thresholds and data requirements automatically | 1 |
| Detects missing or incomplete data before the transfer is credited | 1 |
| Configurable decision on missing data: execute, reject, return or suspend | 1 |
| Log of every message and decision, with export | 1 |

Clarified 2026-12-07: row 2 counts when the product flags a transfer whose Travel Rule data is absent or lacks required fields, including an on-chain deposit with no message, before the funds are credited; a check that only refuses a malformed message does not count on its own. One fixed outcome does not earn row 3. Planned or in-progress features score 0. A general protocol paper is not evidence of the product's behaviour.

### 4.5 Data protection in transit and at rest (10%)

| Evidence | Points |
|---|---|
| Vendor cannot read personal data in transit (end-to-end encryption, or data never passes through the vendor) | 1.5 |
| Customer chooses the storage region, or data stays on the customer's infrastructure | 1 |
| Retention period or deletion settings documented | 0.5 |
| Data processing terms or GDPR statement published | 0.5 |

A self-hosted product earns the first two rows by design; a hybrid product (personal data stored on the customer's infrastructure and sent only in the message to the counterparty) earns the storage row, and the first row only if the vendor also documents that it cannot read the message; a hosted product can earn both with end-to-end encryption and a region choice. (Hybrid sentence corrected 2026-12-07: the 1 Dec wording promised both rows, the scoring gave one.) The spec and the public text say this openly. (Hybrid added 2026-12-01, CryptoSwift's comment.)

### 4.6 Integration and support (10%)

| Evidence | Points |
|---|---|
| API documentation without login | 1 |
| Self-serve sandbox 1; on request 0.5 | 1 |
| Published list of supported blockchains or assets | 0.5 |
| Published critical-incident response time: 24 hours or faster 1; slower 0.5 | 1 |

Maximum 3.5 points. The uptime row (hosted products only, 0.5) and the self-hosted scaling were removed on 2026-12-01: both commenters said uptime can't be checked from public evidence (a SaaS figure is self-declared; self-hosted uptime is the customer's), and with the row gone hosted and self-hosted products reach the same maximum without scaling.

### 4.7 Vendor security assurance (5%)

| Evidence | Points |
|---|---|
| ISO/IEC 27001 or SOC 2 Type II confirmed (a public certificate or register entry, or the document shown to the editor under NDA) | 2 |
| A second one, also confirmed | 1 |
| Public security page describing encryption and access controls | 1 |
| A security certificate stated by the vendor that we could not confirm | 0.5, once |

NDA route (owner, 2026-12-07): certificates and most SOC 2 reports are shared only under NDA. When the editor has seen the document and it names the provider, the standard, the issuing body and a valid period, the certificate counts as confirmed; the record holds `status: confirmed`, `seen_under_nda: 'YYYY-MM-DD'`, issuer and validity, nothing else from the document. The review says "Seen by BeVerified under NDA" with the date (not green, desk rule of 2026-12-06). Open to every provider. Only security certificates: prices, roadmaps and unpublished papers under NDA still earn nothing.

Incidents are deducted from the total score (above), not only here, so they carry real weight.

### 4.8 Pricing transparency (10%)

Scores the price of the Travel Rule product only (owner, 2026-12-07); prices for other products such as KYC checks do not count. Published per message or per month 5; with a minimum spend, a deposit or an annual plan 4; some Travel Rule plans or modules priced 3; price only on request, or only a dated third-party price 2. If a public source shows a mandatory fee (setup, platform) that the price page leaves out, one level lower, never below 2. Always scored: if the criterion dropped out when nothing is published, a vendor hiding its prices would beat one whose price leaked to a marketplace. (Differs from v3.1, where "nothing anywhere" shared the weight out.)

## 5. What the score cannot measure

Public evidence cannot show how many of your counterparties a tool really reaches, how fast messages are delivered, how often transfers get stuck, or how the vendor behaves in an incident. The ranking page says so and keeps a "What to test in a pilot" block:
- list your top 20 counterparties by volume and ask the vendor to show a live, current-version connection to each;
- send test messages to one counterparty on each network you need, including a different vendor's customer;
- test one self-hosted wallet proof end to end with a real wallet;
- ask for the data flow: who can read personal data at each hop, and where it is stored.

## 6. Feedback from vendors and how it was used

All vendor input is treated as data to check, never as a rule. Private material (price lists, unpublished papers, planned features) is not used.

| From | Point | Decision |
|---|---|---|
| 21 Analytics (Lucas Betschart) | Network coverage matters most, but networks are not equal: vendor-controlled networks differ from permissioned, non-commercial ones with independent due diligence (such as TRUST) | Reach keeps the largest weight. Network type is shown as a label, not scored, because scoring governance type is a value judgment that would favour one network (and its sole interoperability partner, our sponsor). Independent membership due diligence counts under criterion 2 for any network that documents it |
| 21 Analytics | A network comparison page would mostly repeat self-declared, unverifiable claims and do more harm than good | Agreed: no network size comparison, no network comparison page |
| 21 Analytics | TRP 1.0 endpoints cannot talk to current TRP; "on request" can be claimed for any missing feature | Adopted as general rules in 4.1: current major version only, "on request" counts 0. Notabene's record already shows TRP as outdated (since 2026-11-11) |
| 21 Analytics | Our review called "no access to a deployment" vendor-stated in one place and stated it as fact in another | Fixed in PR #230. For the rubric: criterion 5 rewards "vendor cannot read the data" whether reached by encryption or by self-hosting |
| 21 Analytics | Why support scores 3.8 against Notabene's 4.1 | Published terms differ (Notabene: 24/7 critical cover, 30 minutes; 21 Analytics: 24/5, 3 business days on Essentials, 24 hours on Enterprise). In 1.0 support is one row in criterion 6; uptime SLA counts for hosted products only |
| 21 Analytics | B2B vendors do not publish prices; private price list sent | Private list not used. Pricing weight is the owner's decision (section 7) |
| 21 Analytics | OpenVASP is not a protocol | Already a site rule (2026-11-19), applied in 4.1 |
| 21 Analytics | Unpublished paper on Travel Rule networks | Not used until public |
| VerifyVASP (public blog) | The bottleneck is counterparty due diligence, not interoperability | Supports giving criterion 2 its own weight (15%) |
| Notabene (public consultation response, survey) | Self-hosted wallet rules and interoperability are the main pains | Reflected in J1 and J3 |

**Consultation on draft v3 (comments in the shared Google Doc, 25 to 26 Nov 2026).** Both commenters work for ranked providers: Lucas Betschart is COO of 21 Analytics (#2 in the dry run, buys sponsored placements); Uve Poom is with CryptoSwift (#1 in the dry run). For each point the table notes who the change would help. A rule was changed only when the reason holds without the vendor.

| From | Point | Who it helps | Decision |
|---|---|---|---|
| 21 Analytics | A size bonus counts 300 small VASPs above one Coinbase; 95%+ of a VASP's transfers go to large exchanges, so TRUST and GTR matter more than Sygna Bridge | Weighting by large exchanges helps TRUST and its sole interoperability partner, 21 Analytics | Size bonus dropped (option A). Weighting networks by which exchanges they hold is a value judgment we can't keep neutral; not adopted |
| 21 Analytics | Member lists published by commercial networks include firms that are no longer VASPs or never were | Argues against counting lists | Supports dropping the size bonus; also a reason why an own list is the vendor's statement (4.1) |
| CryptoSwift | Some networks keep their list private; what is the data source then? VASPnet could sell data | Neutral | No size score at all, so private networks lose nothing. Bought data is not public evidence; not used |
| 21 Analytics | An own network earns 1 point while bringing customers little beyond TRP and TRUST | Helps 21 Analytics (no own network); lowers CryptoSwift, Ospree and CODE | Owner decision 1 Dec: own network with a list 0.5, without a list 0.25 (4.1). Reason: an own list is not a confirmation by another side |
| CryptoSwift | Pricing should weigh 20 to 30%: small and mid-size VASPs, banks and PSPs are price-sensitive | Helps providers with published prices (CryptoSwift publishes prices) | Kept at 10% (owner) |
| 21 Analytics | Pricing should not be scored: B2B prices are negotiated, volatile and sold on different bases (packages or fixed prices) | Helps providers without public prices (21 Analytics) | Kept at 10% and always scored (owner); the criterion scores transparency, not the level of the price |
| Both | No public evidence of message delivery; uptime is self-declared for SaaS and impossible for self-hosted | Neutral; the uptime row only helped hosted products | Uptime row removed (4.6); delivery stays in "What to test in a pilot" |
| CryptoSwift | Hybrid deployment (personal data on-premises, sent only in the message) | Helps hybrid products, CryptoSwift among them | Recognised in 4.5 only with documentation that personal data stays with the customer; shown in the fit check |
| CryptoSwift | Travel Rule data, blockchain analytics and sanctions screening belong in one view | Helps platforms that bundle them | Fit check, no points in 1.0; sanctions checks on counterparties already count in 4.2 |
| CryptoSwift | "CASP" is an EU term; "VASP" is the general one | Neutral | Adopted (section 1) |
| CryptoSwift | Canada, and increasingly LatAm, the Middle East and Africa | Neutral | Added to the buyer profile; no scoring effect |
| Draft suggestion | Add banks to the buyer list | Neutral | Adopted (section 1) |

**Second round (21 Analytics, Hannah Zacharias: email and Doc comment of 1 Dec 2026, answered 7 Dec).** Each point was checked on public pages on 7 Dec 2026 (docs.21analytics.ch 8.4.0, 21analytics.co, the TRP paper PDF, GLEIF, competitors' pages for consistency).

| Point | Who it helps | Decision |
|---|---|---|
| Criterion 2 should be 5/5: TRUST covers it, and for TRP the data is available through the counterparty's LEI | 21 Analytics (+0.26, would be #1) | Declined. The docs show the due diligence status as the customer's own decision ("A thorough check of the counterparty VASP needs to be performed before adding it"); an LEI gives legal entity data (GLEIF level 1), not licence status; no stated update frequency; 21 Sunrise is the no-tool route already counted in reach. WIDTH earned row 2 for a check against regulators' licensee registers, so the standard is the same. Wording clarified (4.2) |
| Missing data is validated and rejected automatically; see section 3.3.1 of the TRP paper | 21 Analytics (+0.13 to +0.26, would be #1) | Declined on current evidence. 3.3.1 restates the regulatory requirement and describes TRP in general; the product is not named. Docs: Approve, Decline, Cancel by hand, per-counterparty auto-approve; no rule tied to missing data; nothing on deposits without a message. Invited to publish a docs page; wording clarified (4.4) |
| Why 3.9 on wallets | none | Explained: methods 2.5 of 3; no per-transfer record of the address type (docs leave it to the integrator); proofs kept per address and customer, not linked from the transfer |
| "Flags an address as self-hosted" cannot be done reliably; only a proof identifies it | Removal would lift 21 Analytics, WIDTH, VerifyVASP, TRP | Adopted in part: row reworded to the per-transfer record (4.3). Not removed: identification is a separate step under EBA 4.8.2 and applies below EUR 1,000 too |
| Not publishing prices is standard; list prices often hide setup or platform fees | First part helps 21 Analytics; second part is neutral | Weight stays 10%. Hidden-fee clause added (4.8) |
| The new rule (cap) is not clear | none | Reworded with an example (4.1) |

## 7. Owner decisions (2026-11-25 and 2026-12-01)

1. **Buyer profile** as in section 1.
2. **Weights** as in section 4. Reach rises from 20% to 30% and pricing falls from 20% to 10%. Both changes help a provider with strong confirmed connections and no public prices (today 21 Analytics). The reasons are independent of any vendor (owner decision of 2026-11-04; FATF and EBA material on interoperability; pricing at 10% is in line with the other rubrics), and the before and after for all 11 providers will be published with the scores. Owner chose pricing at 10% over the alternative of 15% with reach at 25%.
3. **Network type** shown as a label, not scored (section 6). Approved.
4. **No network size bonus** (2026-12-01): option A of the v3 draft; network size is never scored.
5. **Own network** (2026-12-01): 0.5 with a published list of participants by name, 0.25 without one (were 1 and 0.5).
6. **Pricing stays at 10%** (2026-12-01), against 20 to 30% (CryptoSwift) and 0% (21 Analytics).
7. **Calibration applied** (2026-12-01): criterion tops from the best eligible result, not below 3 points (section 4). Liveness 1.1 deferred calibration; Travel Rule 1.0 applies it.
8. **Cap on provider-stated connections** (2026-12-01): at most 1.5 points from unconfirmed connections and bridges (4.1). Raised by our dry run, not by a commenter. It moves 21 Analytics by +0.3, CryptoSwift +0.2 and leaves CODE unchanged; it is disclosed in the changelog and sent to providers before publication.
9. Changes made from neutral comments (VASP wording, banks, regions, hybrid, uptime row removed) are listed in section 6.

### Decisions of 2026-12-07 (owner)

10. **Publish the final text with wording and logic fixes only** (list in the public changelog). No weight changes.
11. **Pricing scores Travel Rule prices only**; hidden mandatory fee = one level lower (4.8). Moves WIDTH and Blockpass from 3 to 2; neither commented.
12. **Certificates under NDA count as confirmed** once the editor has seen them (4.7).
13. **21 Analytics' requests of 1 Dec** (criterion 2 at 5/5 through LEI; missing data through the TRP paper; wallets) were checked against public pages on 7 Dec by four reviewers: no new point on public evidence. Reasons in the reply to 21 Analytics and in section 6. Any one of them would have moved a sponsor to #1, so each needed public product evidence, not argument.
14. **Row "flags an address as self-hosted" reworded** to the per-transfer record (4.3).
15. Three weak rows found in the last review stay as they are in 1.0 and go to the 1.1 backlog (section 11).

**2026-12-22 (Sumsub joins):** the criterion tops are not recomputed for one provider (section 4). The scorer now keeps them in `TOPS` and recomputes them only with `--full`. With new tops Sumsub would lead the ranking and most other scores would drop. Pricing 2, because the published plans are KYC prices. Storage region 0, because Sumsub's docs do not name Travel Rule there.

## 8. Neutrality safeguards

- Criteria and weights are published with a date on `/methodology/` before any provider is scored.
- All eligible providers in the ranking are scored at once with the same evidence protocol: product pages, documentation, the vendor's own brochures, network operators' and other vendors' pages for confirmations, protocol repositories for versions. Pages behind a login or a form do not count.
- The before and after for every provider is published in the changelog.
- Payment, affiliate, paid-link or sponsored status never enters any criterion; sponsored placements stay labelled as they are.
- Vendors may correct facts with a public source through the corrections process; they cannot change a weight.

## 9. New data fields

`travel_rule{}` per record, each item `{value, url, checked}`: `discovery` (directory, attribution, both, no), `vasp_dd` (yes, partial, no), `network_dd` (per network, documented by the network), `sunrise`, `directory_freshness`, `shw_methods[]`, `shw_automated`, `shw_detection`, `country_rules`, `missing_data_detect`, `missing_data_actions`, `ivms101` (eligibility), `audit_export`, `shw_proof_stored`, `security_page`, `e2e_or_no_transit`, `data_location_choice`, `retention_controls`, `dpa_public`, `chains_listed`, `critical_response_hours`, `deployment` (hosted, self_hosted, hybrid; fit check). `uptime_sla` is no longer scored. Network entries in `networks[]` gain `confirmed_by` (url of the other side's page) and `version` where a protocol is versioned, plus `type` (open protocol, member network, vendor network) for the label. Scorer `scripts/rescore-travel-rule.mjs`, report `reports/rescore-travel-rule-1.0.csv`, `--write` adds `category_scores.travel-rule`.

## 10. Rollout

1. This file, approved by the owner (final 2026-12-01).
2. Methodology section `/methodology/#travel-rule`, `site.json v3.rubricTravelRule`, changelog. Merged on 6 Dec 2026 (comments on v3 to 2 Dec, on the new cap to 5 Dec), before any score.
3. Evidence for all eligible providers (PR #232), scorer `scripts/rescore-travel-rule.mjs` with the before and after report for the owner.
4. One PR: ranking re-ordered by the Travel Rule score, cards, quick answer and FAQ rewritten from the records (humanizer, invisible-characters, pre-publish check).

## Sources (accessed 25 Nov 2026)

1. EBA, Travel Rule Guidelines (EBA/GL/2024/11), 4 Jul 2024. https://www.eba.europa.eu/sites/default/files/2024-07/6de6e9b9-0ed9-49cd-985d-c0834b5b4356/Travel%20Rule%20Guidelines.pdf
2. FATF, Seventh Targeted Update on VAs/VASPs, 16 Jul 2026. https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-updated-virtualassets-vasps-2026.html
3. Regulation Tomorrow summary of the 2026 update. https://www.regulationtomorrow.com/2026/07/fatf-publishes-targeted-update-on-implementation-of-the-fatf-standards-on-virtual-assets-and-virtual-asset-service-providers/
4. ADAN, CryptoUK and GDF, CASP Travel Rule application: key challenges, Jul 2025. https://www.adan.eu/wp-content/uploads/2025/07/28.7.25_Travel-rule.pdf
5. Notabene, State of Crypto Travel Rule 2025 (vendor research). https://notabene.id/post/state-of-crypto-travel-rule-2025report
6. VerifyVASP, highlights from the EBA Travel Rule Guidelines (vendor blog). https://medium.com/verifyvasp/verifyvasp-highlights-from-ebas-travel-rule-guidelines-b6c592847b55
7. EBA, DORA register of information. https://www.eba.europa.eu/node/16835
8. 21 Analytics correspondence with the owner (Oct to Nov 2026), used only as listed in section 6.
9. Comments on "BeVerified Travel Rule Methodology 1.0 (draft for consultation, v3)" (Google Doc) by Lucas Betschart (21 Analytics) and Uve Poom (CryptoSwift), 25 to 26 Nov 2026, used only as listed in section 6.

## 11. Foundation for Travel Rule 1.1 (owner, 2026-12-07)

1.0 stays fixed until a full re-score. Candidates for 1.1, each collected as data from now on without any effect on the 1.0 score (`scripts/travel-rule-data/next-1.1.yml`, one entry per provider and field with `value`, `url`, `checked`):

| # | Candidate | Why | Data collected now |
|---|---|---|---|
| 1 | Remove "states how often counterparty records are updated" (4.2, 0.5) | Earned by one provider from a marketing phrase; cannot be checked | none |
| 2 | Narrow the sunrise row (4.2) to a documented procedure, not a fallback channel | Overlaps the no-tool route in 4.1 | `sunrise_procedure` |
| 3 | Reword "stores the proof with the transfer record" (4.3) to "the transfer record shows the proof that covers it" | EBA para 86 allows whitelisting, so per-address storage is lawful | `proof_visible_on_transfer`, `whitelisting` |
| 4 | Network-neutral route in 4.2 row 3: the tool checks each counterparty against a licence register before the first message and stops it when the check fails | Row 3 can only be earned through member networks today | `counterparty_licence_gate` |
| 5 | Weight of 4.4 (missing data) against reach | Closest to what supervisors test | none |
| 6 | Screenshot or video as a proof method (4.3, 0.5) | Not among the methods in EBA/GL/2024/11 para 83 | none |
| 7 | Asset and chain coverage (4.6, 0.5) | A tool without the buyer's chain is useless; today half a point | `chains_count_public` |
| 8 | Notabene end-to-end row (customer-held keys) | One rule for plan options is now in section 4; the page must say the vendor cannot read the data | `byok_documented` |
| 9 | Deposit detection without a message as its own row in 4.4 | The EBA case; today inside row 2 | `deposit_without_message` |
| 10 | Interoperability evidence between customers of different vendors | Main buyer question the score cannot answer; needs a public test both sides confirm | `cross_vendor_tests[]` |

Process for 1.1: same as 1.0 (draft to every ranked provider, comment window, final text with date before any score, all providers re-scored on one day, before and after published). Earliest: with the 90-day re-check of the Travel Rule reviews. Comments on 1.0 that arrive later are logged here, not applied to 1.0.
