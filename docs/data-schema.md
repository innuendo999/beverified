# Data schema (draft)

Extracted from the live pages by `scripts/extract.py` on 2026-10-18. Reconcile with the `{field}` labels in the Claude Design templates when the design export is added to `design/`.

Fields prefixed `legacy_` hold what the old pages showed. They are kept for reference and must not be rendered by new templates.

## `src/_data/providers/<slug>.yml`

| Field | Meaning | Status after extraction |
|---|---|---|
| slug, name, alternate_names | identity; alternate_names e.g. "Entrust Identity Verification" | name filled, alternate_names empty |
| rebranded_to | the new brand after a real rebrand or acquisition (e.g. "Entrust Identity Verification" for Onfido); shown as "now ..." under the logo. Legal names and product names stay in alternate_names (JSON-LD only) | empty |
| part_of | `{ slug, since }`: the product is no longer sold under its own name (company merged, brand retired). The page uses `src/_includes/v3/review-retired.njk`: no score, prices, capabilities, pros and cons or sponsor; the record is left out of the KYC Pricing Index. Set `score: null`. First case: Vespia (2026-12-16) | empty |
| fit.yes[], fit.no[{text, alt}] | review V4 "Who {name} is for": lines start with a verb ("are", "send", "need"), describe the buyer's situation, use only facts already in the record; a "Look elsewhere" line only when 100% certain, `alt` = slug of an alternative with a review (owner, 2026-11-10) | empty (block hidden) |
| networks[{name, status, note, evidence, source}] | review V4 networks card (Travel Rule). status: built_in, own, live, bridge, via_membership, pending, planned, inbound, claimed (the vendor says it connects, no confirmation from the network), fallback, outdated (offered only in a version current implementations do not accept), not_found | empty |
| screenshots[{file, width, height, caption, alt, long}], screenshots_meta{origin, provided, product_version, sample_data, environment, note, permission} | product screenshots under `/assets/img/screens/<slug>/` (webp). origin vendor = "Screenshots provided by {name}", beverified = "Captured by BeVerified"; vendor screenshots never turn on "Manually tested". `permission` is internal | empty (block hidden) |
| clips[{file, poster, width, height, seconds, caption, alt, long}] | review V6 "In use": our own short screen recordings (mp4 under `/assets/video/<slug>/`, H.264, no sound), shown above the screenshots with native controls, muted, preload none; personal data of third parties blurred before encoding | empty (hidden) |
| video{youtube, title} | review V6 "In use": our own walkthrough on YouTube (id), opened on click; never a vendor video | empty (hidden) |
| product_jobs[{title, text, shots[], minor}] | review V5 "What {name} does", grouped by the buyer's job; facts from features[] only; `shots` = screenshots[] indexes for the "See ..." buttons; `minor` = small last block (engineers) | empty (features[] list) |
| pricing_calc{volume_label, plans[{tier, price_item, cap_item, includes[], source}]} | review V5 pricing calculator. `price_item`/`cap_item` = pricing.items labels the figures are read from ("CHF 900 / month", "up to 5,000"); a tier with no price_item shows as quoted; `includes` = item labels, or {item, label} to print "label: value". Nothing is typed here | empty (tier cards from pricing.plans) |
| link.sticky | `true` = sticky "Visit site" bar at the bottom of a V4/V5 review; only for providers the owner names (owner, 2026-11-11; 21 Analytics) | off |
| product_history[{date, text, source}] | "Company timeline" on the classic review layout (after Company facts, nav item "Timeline"): dated company and product events, newest first; `date` YYYY-MM or YYYY-MM-DD, `source` = number in `sources[]` (required). Not the same as `changes`, which logs BeVerified's own edits and re-checks. Set in bulk with `python3 scripts/set-product-history.py scripts/history-data/<batch>.json`; checked by `scripts/checks/provider.mjs` | empty (hidden) |
| changes[{date, text}] | review V5 "What changed" under Sources, newest first; only real edits or re-checks | empty (hidden) |
| link.button | `primary` (dark Visit site) or `quiet` ("Official website ↗"), decided per provider by the owner; default primary for paid/affiliate, quiet for none | empty |
| sources[].type | optional override for the Sources grouping: register, counterparty, certificate, competitor, law, press, listing, vendor; otherwise inferred in `src/_lib/review-v4.js` | empty |
| status | published / draft | published |
| seo.title, seo.description, seo.h1 | current meta; `seo.h1` = "{name} Review", no year and no keyword tail (owner, 2026-12-21), the title keeps both | filled |
| logo.src, logo.background | logo file and tile colour | filled |
| tagline | one-line positioning | filled |
| score | editorial score from the provider's own page (single source of truth). The grade word is not stored: `src/_lib/grade.js` derives it (4.5+ Excellent, 4.0 Great, 3.5 Very Good, 3.0 Good, below Fair; `grade` filter in templates) | filled |
| primary_category, categories | category slugs. `primary_category` = the product the vendor puts first on its own site (owner, 2026-12-28); never a price level (`cheap-kyc`) or a country (`uk`), and never picked by the highest score. It decides the rubric of the overall score (`scripts/rescore.mjs`) | filled |
| link.url, link.type | outbound link; type = affiliate / paid / none (owner decides). affiliate or paid → rel="sponsored noopener" plus a visible "Sponsored link" label; optional link.rel overrides the rel value (used for KYCAID by agreement); optional link.label: false hides the "Sponsored link" label (KYCAID, editor decision); none or empty → rel="nofollow noopener" (filter `outRel`) | url filled, type empty |
| reviewer.name, reviewer.credential, last_verified | byline | filled |
| verdict | short answer, three parts in this order: who it is for, price, main limit (`scripts/checks/verdicts.mjs`). The review hero shows parts 1 and 3; the price sentence opens the Pricing section (`src/_lib/review-hero.js`) | filled from "Quick verdict" |
| verdict_full | optional `true`: the whole verdict stays in the hero, for a price sentence that also carries a caveat a buyer must see first | Block Infrastructure |
| what_is[] | paragraphs | filled |
| features[] | buyer-language features | filled |
| pricing.summary, pricing.plans[] | current pricing copy | filled |
| pricing.items[] | `{label, value, kind: official \| third_party, source, verified}` | empty |
| pricing.verified | YYYY-MM of last price check | empty |
| pricing.index | optional; puts the provider in the KYC Pricing Index official table (`src/_data/pricingIndex.js`, added 2026-11-02): `product` (short text), `price[]` and `minimum[]` (labels of official `items`, shown verbatim; an unknown label fails the build), `minimum_note` (text when no item states the minimum), `included` (plain words, no figures) | 18 records |
| pricing.index_exclude | optional reason a record with an official price figure stays out of the index table; a record with an official money figure and neither field fails the build | gbg, complead |
| facts[] | `{label, value, source}` | values filled, sources empty |
| pros[], cons[] | 3 + 3 | filled |
| alternatives[], choose_instead[] | slugs + reason; ratings come from each provider's own record | filled |
| choose_instead[].need | optional short buyer-need label shown above "Choose X instead" (added 2026-11-02); `text` uses only facts from the alternative's own record | 5 reviews |
| alternatives_columns[] | optional; columns of the "X and alternatives compared" table on the review (this provider + its `choose_instead`), built by `buildMatrix` in `src/_lib/capabilities.js` like the category matrices. Keys: any `capabilities{}` key, certificate column, or `price_from` (the record's facts "From" value) | 5 reviews |
| user_reviews.praise/criticize/by_profile | themes | filled |
| user_ratings[] | `{platform, rating, count, checked, url}` | empty |
| faq[] | `{q, a}` | filled |
| score_breakdown[] | `{criterion, weight, score, evidence}` | empty |
| use_case_verdicts[] | `{use_case, verdict, reason, evidence, source}`. Not typed in records (keep `[]`): built at build time by `useCaseVerdicts()` in `src/_lib/use-cases.js` (added 2026-12-07) and shown on the review as "{Provider} by use case" (KYC, KYB, AML, age verification, crypto). Rule per row: `verdict` = `ranked` when the provider is in that use case's ranking in `rankings.yml` (KYC: kyc, then identity-verification; KYB: kyb; AML: aml, then aml/banks; age: age-verification; crypto: crypto, then travel-rule), linked as "Ranked #n in X"; else the best status among the core `capabilities{}` keys: `yes` (Covered), `partial`/`beta` (Partly covered), `add_on` (Add-on), `no` (Not offered, only when every known core key is `no`). Core keys: KYC `identity_verification`, `liveness`; KYB `kyb_registry`, `kyb_ubo`, `kyb_entity_screening`; AML `sanctions_pep`, `transaction_monitoring`; age every `age_*` key. Crypto has no key of its own: it shows when ranked in crypto or travel-rule or when `networks[]` has a built-in, own or live network. `reason` lists the covered keys (core plus extras such as `nfc`, `kyb_monitoring`, `adverse_media`) in plain words; `evidence` = `independent` only with a confirmed certificate of a matching program (KYC: iBeta or other PAD, UK DVS, FIDO; age: ACCS naming age), else `vendor`. A row with nothing known (not ranked, keys missing or `not_disclosed`) is left out; the table shows from two rows | built |
| certifications[] | `{name, program, level?, status: confirmed \| vendor_stated \| not_found, source}`. Optional `seen_under_nda: 'YYYY-MM-DD'` with `issuer` and `valid_until` (owner, 2026-12-07): a security certificate or audit report the editor saw under NDA; `status` is then `confirmed`, the review says "Seen by BeVerified under NDA" with the date (not green), nothing else from the document is stored. `program`: `ibeta_pad`, `pad_other` (PAD claim without an iBeta letter), `uk_dvs`, `fido_face`, `fido_docauth`, `rivr`, `accs`, `iso27001`, `soc2`, `other`. `level`: number or `[1, 2]`, for iBeta, other PAD and FIDO Face. Read by the KYC Certification Tracker (`docs/cert-tracker.md`); register names per provider in `src/_data/certWatch.yml` | empty |
| segments[], capabilities{} | for "best for" blocks and the capability matrix (see below) | empty |
| hands_on | hands-on test block (later) | empty |
| sources[] | `{title, publisher, url, accessed}` | empty |
| entity.wikidata, entity.kg_mid, entity.same_as[] | Knowledge Graph ids | empty |

### `capabilities{}` (AML capability matrix, added 2026-10-22)

Each key is `{status, note, source}`; `source` = number in this record's `sources[]`; `note` = a few plain words, no numbers without the source.

| key | status values |
|---|---|
| sanctions_pep | yes \| add_on \| no \| not_disclosed |
| adverse_media | yes \| add_on \| no \| not_disclosed |
| transaction_monitoring | yes \| add_on \| no \| not_disclosed |
| case_management | yes \| add_on \| no \| not_disclosed |
| identity_verification | yes \| add_on \| no \| not_disclosed |
| deployment | cloud \| on_prem \| cloud_and_on_prem \| not_disclosed |
| published_pricing | yes \| partial \| no |
| nfc | yes \| add_on \| no \| not_disclosed (IDV, added 2026-10-23: SDK reads ePassport/eID chips) |
| video_ident | yes \| add_on \| no \| not_disclosed (IDV, added 2026-10-23: live agent video call, not an automated selfie video) |
| injection_detection | yes \| add_on \| no \| not_disclosed (IDV and liveness, added 2026-11-17: detects media that bypasses the camera, such as virtual cameras, emulators and injected or deepfake video streams). `note` starts with the evidence level: `independently tested` only when we opened a lab letter or test report that names injection attacks (for example under CEN/TS 18099 or a lab's own injection test), otherwise `vendor-stated`; then a few words. The note is always shown in matrices. Optional `checked: 'YYYY-MM'` = month this key was re-checked. Columns: liveness-detection and identity-verification matrices; glossary term `injection-attack-detection` |
| liveness_mode | passive \| active \| both \| not_disclosed (liveness ranking fit filter, added 2026-12-01; not scored). `passive` = no user action beyond taking a selfie or short video; `active` = the user must follow a challenge (turn the head, follow a dot, read numbers, or a flashing-light sequence the user must keep the face in); `both` = the buyer can choose either. iProov Dynamic Liveness (flashing colours, no user action) counts as passive; a mode the vendor itself calls "active" is active. Judged on the vendor's own product page, docs or SDK reference, or a lab letter that names the mode; marketing adjectives ("frictionless") are not evidence, so a page that names no mode or user action = `not_disclosed`. Every key carries `checked: 'YYYY-MM'`. Not shown in any matrix |
| liveness_offer | sdk \| platform \| both \| not_disclosed (liveness ranking fit filter, added 2026-12-01; not scored). `sdk` = sold as a liveness or face biometrics product the buyer integrates into its own flow, with no KYC case management; `platform` = liveness only inside a KYC or IDV platform; `both` = sold both ways, as a standalone liveness product and inside the platform. Same evidence rule and `checked` as `liveness_mode`. Not shown in any matrix. Liveness ranking fit filter: "Passive check only" = mode passive or both; "Liveness SDK, not a KYC platform" = offer sdk only; the shortlist table shows both keys |
| doc_forensics | yes \| add_on \| no \| not_disclosed (IDV 1.0, added 2026-11-17: document fraud checks described in the vendor's docs, such as tampering, template or security-feature checks, screen or print recapture) |
| manual_review | yes \| add_on \| no \| not_disclosed (IDV 1.0, added 2026-11-17: the vendor's own staff review cases the automated check cannot decide; review tools for the customer's own team do not count). Extra field `hours`: the vendor's published hours or turnaround for that review, or null. The IDV 1.0 point needs `hours` |
| proof_of_address | yes \| add_on \| no \| not_disclosed (IDV 1.0, added 2026-11-17: proof-of-address document or data check) |
| reverification | yes \| add_on \| no \| not_disclosed (IDV 1.0, added 2026-11-17: selfie or document re-check of a returning user at login, recovery or a high-risk action; reusable KYC between companies does not count) |
| age_document, age_facial_estimation, age_email_estimation, age_mobile_operator, age_credit_card, age_open_banking, age_digital_id, age_reusable | yes \| add_on \| no \| not_disclosed (age verification methods, added 2026-10-23; judged on the vendor's age verification pages) |
| age_database, age_step_up, age_liveness, age_challenge_age, age_signal_only, age_image_retention, age_on_device, age_appeal, age_double_blind | yes \| partial \| add_on \| no \| not_disclosed (Age Verification 1.0 inputs, added 2026-12-10, `docs/scoring-age-verification.md`; judged on the vendor's age pages; `partial` scores nothing). A method key may carry `run_by: own \| <partner>` (a partner method counts as an add-on) |
| age_price | `{status, per_check, currency, volume, note, source, checked}`: a per-check age price counts only with its volume (`any` when the price holds on every plan) |
| gambling_offer | yes \| partial \| no \| not_disclosed, plus `url` (iGaming KYC 1.0 rule 2, added 2026-12-10, `docs/scoring-igaming-kyc.md`): the vendor offers its product for gambling on its own site (industry page, docs or case study); a blog article alone is `partial` |
| db_verification | yes \| partial \| no \| not_disclosed, plus `markets[]: { market: GB \| US \| DE \| NL \| CA \| BR \| other, data_source }` (iGaming KYC 1.0 criterion 1, added 2026-12-10): a market is listed only when the vendor names the data source type for it (credit bureau, electoral roll, Receita Federal CPF, DMV, telco and so on) and the source holds a name with a date of birth or an ID number; markets listed without a source go in `note`, and `partial` means coverage is claimed but no market has a named source |
| self_exclusion | yes \| partial \| no \| not_disclosed, plus `registers[]` (gamstop \| oasis \| cruks \| betguard \| br_central \| nj_list) (iGaming KYC 1.0, added 2026-12-11): a documented connector to a national self-exclusion register; a list of restricted people that is not a self-exclusion register, or a page that only names self-excluded players, is `partial` and scores nothing |
| financial_risk | yes \| partial \| no \| not_disclosed (iGaming KYC 1.0, added 2026-12-11): affordability or financial risk data from a named credit reference agency or open banking; a claim with no named source is `partial` |
| db_first_fallback, digital_footprint | yes \| partial \| no \| not_disclosed (iGaming KYC 1.0, added 2026-12-11): database lookup first with document capture only on a miss, in one flow; email and phone risk signals (not plain OTP verification) |
| integration.pam_connectors | `{ status, names[], note, source, checked }` (iGaming KYC 1.0, added 2026-12-11): PAM platforms with a published integration; `source` is the strongest announcement, others go in `note` |
| kyb_registry, kyb_ubo, kyb_entity_screening, kyb_monitoring, kyb_documents | yes \| add_on \| no \| not_disclosed (KYB, added 2026-10-25; kyb_registry note carries the vendor's registry/jurisdiction count with its source and is always shown) |
| kyb_pricing | yes \| partial \| no (KYB price published on the vendor's own site; note = the price point, always shown) |
| kyb_website_check, kyb_industry_class, kyb_match_vmss, kyb_card_data | yes \| add_on \| no \| not_disclosed (merchant onboarding checks for PSPs, added 2026-11-23; report `reports/verification/kyb-psp-checks-2026-11.md`). `kyb_website_check`: the vendor scans the merchant's website (domain, content, policies); `kyb_industry_class`: the vendor classifies what the business does (MCC, NAICS or its own labels) from data or the website, registry codes copied from filings do not count; `kyb_match_vmss`: a Mastercard MATCH or Visa VMSS terminated-merchant check run by the vendor; `kyb_card_data`: card revenue or processing data for underwriting. `add_on` includes a named partner. Every key carries `checked: 'YYYY-MM'`. Not shown in any matrix yet (adding a column is a template change) |

Plus `checked: '2026-10'`. `yes` = in the core product per the vendor's current pages; `add_on` = separate module, plan tier or partner; `no` = the vendor says it does not, or the product clearly does not; `not_disclosed` = nothing found. `partial` pricing = some plans or per-check prices published, others quoted.

Certificate columns for category matrices (`liveness_pad`, `soc2`, `iso_27001`, `trust_framework`, `age_certification` = ACCS / ISO/IEC 27566-1, KJM, IEEE 2089.1) are not stored here: `src/categories.11tydata.js` reads them from the record's `certifications[]` (name match, best status wins; `confirmed` beats `vendor_stated`; a name containing "in progress" shows as In progress). Keep certification names standard (e.g. "ISO/IEC 30107-3 Level 2 (iBeta)", "SOC 2 Type II", "UK DIATF ...") so the match works.

### Fraud keys in `capabilities{}` (Fraud 1.0, added 2026-11-27)

Same shape as the other capabilities: `{status, note, source, checked}`; `status` is `yes`, `add_on`, `partial`, `no` or `not_disclosed`, and only `yes` and `add_on` earn points (`docs/scoring-fraud.md`). Written with `python3 scripts/set-capabilities.py scripts/fraud-data/<batch>.json`; scored by `scripts/rescore-fraud.mjs`.

| Key | Meaning |
|---|---|
| fraud_transaction, fraud_ato, fraud_scam, fraud_check, fraud_onboarding, fraud_mule | fraud types the vendor's own site describes a product or model for |
| behavioral_biometrics, device_intelligence, graph_analytics, fraud_consortium | signals |
| realtime_decisioning, fraud_rules, rule_testing, payment_interventions, explainability | decisioning and control |
| ai_investigation, regulatory_filing, alert_prioritisation | investigations (with the existing `case_management`) |
| payee_verification, instant_payments, named_fi_customers | bank and fintech fit (with `transaction_monitoring`, `deployment`, `data_residency`) |
| custom_models, data_orchestration | integration and openness |
| fraud_pricing | `status`: `published_list`, `entry_plan`, `model` or `quote`, for the fraud product |

### eKYC keys in `capabilities{}` (eKYC 1.0, added 2026-11-30)

Same shape: `{status, note, source, checked}`. Written with `python3 scripts/set-capabilities.py scripts/ekyc-data/<batch>.json`; scored by `scripts/rescore-ekyc.mjs` (`docs/scoring-ekyc.md`). `risk_scoring` and `audit_trail` (already in the AML table) feed the CDD criterion; `partial` and `beta` earn nothing.

| Key | Meaning |
|---|---|
| eid | national or bank eID accepted in the onboarding flow. Extra fields: `schemes[]` (names as the vendor gives them), `wallet`: `live`, `pilot` or `none` (none = no live integration or published pilot found; omitted = not checked) |
| qes | qualified electronic signature in the flow. Extra field `qtsp`: the QTSP's name when the vendor names it (own or partner). Authenticating a user who already holds a QES is `not_disclosed`, not `yes` |
| subprocessors | `yes` = public sub-processor list |
| biometric_engine | `yes` = own liveness or face engine (lab letter in the vendor's own name) or a named supplier; `no` = supplier not named; `not_disclosed` = nothing found |
| status_page | `yes` = public status page; uptime history noted when shown |

## Category `segments` (added 2026-10-23)

`segments: [{segment, slug, reason}]` in `src/_data/categories/<slug>.yml` renders the "Best pick by use case" table (heading override: `segments_heading`). `reason` = one plain sentence built only from facts in that provider's record; the review link carries the sources.

## `src/_data/rankings.yml`

`<category-slug>: {title, providers: [{slug, name, award, tagline, coverage, size, pros, cons, segments, legacy_price_shown, legacy_rating_shown}]}` — list order is the rank. Entries without `slug` are providers with no review page yet.

Starting price: a category file with `price_source: record` shows the price from the provider record, dated by `pricing.verified`: the `pricing.items[]` entry whose `label` equals the ranking entry's optional `price_item`, otherwise the `facts[]` "From" value. The build fails if `price_item` names a label the record does not have. Categories without the flag still show `legacy_price_shown` (retyped text, to be switched over one category at a time). Live on: liveness-detection (2026-11-03).

Outbound link on a listing: by default ranking cards link only to the review. An entry with `site_link: true` also shows "Official website ↗" to the provider record's `link.url`, with the rel from the record (`link.rel`, else sponsored for paid/affiliate, else nofollow) and the "Sponsored link" label for paid/affiliate unless `link.label: false`. Added 2026-11-10 (21 Analytics on travel-rule).

## `src/_data/categories/<slug>.yml`

`slug, url, seo, breadcrumb_label, quick_answer, reviewer, last_verified, explainer_html[] (legacy markup), faq[], adjacent[], capability_columns[], faq_templates[]`.


### liveness{} (Liveness 1.1, added 2026-12-01)

Inputs for the liveness ranking score (`scripts/rescore-liveness.mjs`, rules in `docs/scoring-liveness.md` section 4). Written with `python3 scripts/set-capabilities.py scripts/liveness-data/<batch>.json` (the block is created above `category_scores`). Every key carries `source` (number in `sources[]`) and `checked: 'YYYY-MM'`. A missing key scores as nothing found.

| Key | Fields | Meaning |
|---|---|---|
| pad | `lab`, `level` (1 to 3), `tested` (date of the tested version), `bpcer_public`, `bpcer_source`, `note` | best presentation attack letter we opened that names the provider or its own product (a supplier's letter does not go here) |
| iad | `step` (5, 4.5, 4 lab letter opened; 3 announced, letter not opened; 2.5 controls documented by the vendor), `note` | injection and deepfake defence |
| rivr_pad_passive, rivr_pad_active | `alias`, `apcer_met`, `bpcer_met`, `alias_source`, `note` | DHS RIVR Track 3 result; only an alias the vendor disclosed, matched on mdtf.org |
| retention, consent, wcag, face_search, priced_alone | `status: 'yes'`, `note` | documented retention and deletion; consent capture; WCAG conformance of the capture flow; 1:N face search or duplicate check; liveness priced as its own item |

The scorer's block `category_scores.liveness-detection` also stores `unrounded`, `evidence_share` (percent of the score from lab or register results, vendor pages and base points) and `rank_range` (rank when any one weight moves 5 points); the ranking page reads them. Category file `ranking_tools: liveness` turns on the fit filter, the evidence bar, the rank range and the shortlist (`src/_includes/v3/ranking-v2.njk`, `ranking-tools-script.njk`); `evidence: liveness` picks the top 3 columns and chips (`livenessTop3` / `livenessChips` in `src/_lib/ranking-evidence.js`).

Ranking layout v2 (added 2026-11-17, on Identity Verification only): `layout: v2` replaces the jump nav, the full ranked table, the rank cards and the "How we ranked" block with a top 3 table, a note (`score_note`, what the score does not measure), one sponsor slot (`placements.yml` `surface: ranking`), a list of every ranked provider with evidence chips, and a one-line methodology link. `list_noun` names the list heading ("All 10 <list_noun>, ranked"). Top 3 columns and chips come from the provider record via `src/_lib/ranking-evidence.js`: green only for a confirmed iBeta ISO/IEC 30107-3 letter, a DHS RIVR result with all goals met and a named alias, and a confirmed trust framework; NFC, vendor-stated tests and human review hours are plain.

## Reports (regenerated, not hand-edited)

- `reports/content-inventory.csv` — every page with GSC metrics; fill the `decision` column (keep / rewrite / merge / new).
- `reports/gsc-missing-urls.csv` — URLs Google still shows that the site no longer has.
- `reports/rating-conflicts.csv` — every place a provider's rating appears, where values differ.
- `reports/content-gaps.csv` — what each page still needs, sorted by impressions.

## Rubric v3.1 fields (added 2026-11-05, draft)

Read by `scripts/rescore.mjs`, rules in `docs/scoring-v3.1.md`. Every leaf `{status, note, source}` uses `status: yes | add_on | partial | no | not_disclosed`, `note` = a few plain words, `source` = number in this record's `sources[]`. Add `independent: true` only when the source is a lab letter, register or third-party test.

```yaml
pricing:
  model:                     # how the published pricing looks, from pricing.items
    published: core | partial | none   # core = per-check price for the main product is public
    minimum: true | false    # monthly minimum, annual commitment or paid plan required
    trial: true | false      # free trial, free checks or free tier without a sales call
    source: 1
integration:
  checked: '2026-11'
  docs_public: {status, note, source}    # API reference readable without login
  sdk_web: {status, note, source}
  sdk_ios: {status, note, source}
  sdk_android: {status, note, source}
  sandbox: {status, note, source}        # self-serve sandbox or free trial, no sales call
  no_code: {status, note, source}        # no-code workflow builder or hosted verification link
  support_hours: {status, note, source}  # published support channels AND hours or SLA
  webhooks: {status, note, source}       # AML 1.0: webhooks or callbacks for monitoring alerts
coverage:                    # identity family only
  checked: '2026-11'
  countries: {value: 220, note: 'countries and territories', source}   # integer or null
  document_types: {value: 14000, note: 'document types', source}       # integer or null
  non_doc: {status, note, source}        # database, bank or registry checks for individuals
track_record:
  ownership: {status: stable | changed_disclosed | pending_sale | unknown, note, source}
  # incidents are not stored here: the score reads src/_data/incidents.yml (counted: false is not deducted)
capabilities:                # new keys, same shape as the other capabilities
  liveness: {...}            # identity family: has a liveness product
  injection_detection: {...} # see the capabilities table above; independent: true (moves the score) only with an opened lab letter, owner decision
  reusable_id: {...}
  data_residency: {...}      # customer can choose the processing or storage region
  ongoing_monitoring: {...}  # AML: re-screening of customers on list change
  list_updates: {...}        # AML: named sanctions lists with stated update frequency
  pep_tiers: {...}           # AML: PEP tiers or relatives and close associates
  fuzzy_matching: {...}      # AML: configurable fuzzy matching or thresholds
  alert_explanation: {...}   # AML: match reason shown to the analyst
  audit_trail: {...}         # AML: decision log or audit trail
  risk_scoring: {...}        # AML: risk scoring or rules engine
  batch_screening: {...}     # AML: bulk or batch screening
  list_coverage: {status, lists: [ofac, eu, uk, un], note, source}   # AML 1.0: core lists the vendor names
  data_provenance: {...}     # AML 1.0: own research or a named data supplier
  transliteration: {...}     # AML 1.0: matching across transliterations / non-Latin scripts
  secondary_identifiers: {...} # AML 1.0: DOB, nationality, ID numbers used to rule out matches
  whitelisting: {...}        # AML 1.0: cleared matches suppressed on re-screening
  calibration_docs: {...}    # AML 1.0: public documentation of matching settings
  alert_reporting: {...}     # AML 1.0: reports on alerts, true matches, list update times
  model_validation: {...}    # AML 1.0: validation report, test pack or tuning service
  transfer_screening: {...}  # AML 1.0: payments or crypto transfers screened before execution
  # AML 1.0 extra fields on existing keys: list_updates.hours (stated time, rounded up to hours),
  # adverse_media.evidence (named|counted|taxonomy) + evidence_source,
  # ongoing_monitoring.trigger (list_change|daily|periodic) + trigger_source,
  # case_management.four_eyes (yes|partial) + four_eyes_source. Rules: docs/scoring-aml.md
```

`score_breakdown[]` is written by `node scripts/rescore.mjs --write`; never type it by hand.
## `src/_data/incidents.yml` (security incident tracker, added 2026-11-05)

One record per incident (`id, slug, vendor, date, occurred, type, sensitivity, status, counted, title, summary, data[], scale, response, since, news?, corrections[]?, appeal?, sources[]`), rules in the file header. Renders `/incidents/` (`src/incidents/`) and the "Security incidents" block on the review of `slug` (`src/reviews.njk`, nav pill "Incidents"). Update `checked` after every re-check. Vendors correct or appeal by email (each entry has a prefilled link); accepted corrections go in `corrections[]`, appeals in `appeal{received, outcome, decided, note}`. Same rules for every vendor, including affiliate and paid-link partners.

## `src/_data/placements.yml` (sponsored slots, added 2026-11-10)

List of `{use_case, slug, start, end}`. One slot per type of check on the homepage first screen, under its top 3, shown from `start` to `end` (ISO dates, build date). `use_case` is a `rankings.yml` key listed in `home.yml` → `first_screen`; `slug` has a published review with a score, is in that ranking and not in its top 3; slots for one use case never overlap. The slot always shows the "Sponsored" label, the provider's real rank in that ranking, its record score and the ranking entry's `tagline` (else the record's), and links to the review. Rules in `src/_lib/placements.js`, checked by `scripts/checks/placements.mjs`; an entry that breaks a rule is never rendered. Empty until the advertising policy is published.

Ranking page slot (added 2026-11-17): `{surface: ranking, category, slug, start, end}`. One slot under the top 3 of a layout v2 ranking. The sponsor has a published review with a score and a `link.url`, is ranked in `category` and not in its top 3; slots for one ranking never overlap. Shows the "Sponsored" label, the real rank, the score the page ranks on (category score when `score_source: category`) and the ranking entry's tagline; the outbound link is `rel="sponsored"`. Rules `rankingPlacementIssues` / `rankingSponsor`. Exception (owner, 2026-11-30, KYCAID on eKYC): `outside_list: true` books a provider that has `category_scores.<category>` but is not in the shown list; the card shows its position derived from the scores (1 + providers scored higher), e.g. "#12 in this ranking, below the top 10 we list", the category score and the entry's own `tagline`. Evidence for eKYC (`evidence: ekyc`): routes plain, green only for register entries we opened (ETSI TS 119 461, EU trusted list, ANSSI PVID, UK DVS, ISO/IEC TS 29003).

## `kya{}` (Know Your Agent data, KYA 1.0, added 2026-11-10)

Scored by `scripts/rescore-kya.mjs` under `docs/scoring-kya.md`; report `reports/rescore-kya-1.0.csv`. Not rendered yet.

- `checked` (date of the data pass), `methodology: kya-1.0`.
- Each item `{status, note, source}`; `source` is a 1-based index into the record's `sources[]`.
- `status`: `yes`, `beta` (both count), `partial`, `planned`, `no` (do not count). A key that is absent means not found. `availability.status` is `ga`, `beta`, `alpha` or `announced`; only `ga` and `beta` are eligible for the ranking.
- Keys: `product_name`, `availability`, `detect_undeclared`, `verify_signed`, `trust_score`, `shared_reputation`, `bind_person`, `bind_business`, `step_up`, `scoped_permissions`, `limits_expiry`, `revocation`, `pre_action_check`, `chaining`, `credential_format`, `protocols` (note = comma-separated protocol names), `open_spec`, `audit_log`, `tamper_evident`, `behaviour_monitoring`, `log_export`, `price`, `docs_public`, `self_serve`.
- Independent evidence for the human check is read from confirmed `certifications[]` (iBeta ISO/IEC 30107-3, IAL2, DIATF, eIDAS); the trust criterion reuses the v3.1 `score_breakdown` row.

## `budget{}` (Budget KYC data, Budget KYC 1.0, added 2026-11-11)

Inputs for `scripts/rescore-budget.mjs` (rules: `docs/scoring-budget-kyc.md`). No price is typed here: every amount is a `pricing.items` label, read from that item's value (`pick` = which amount when the value lists several).

- `checked`: date the vendor's pricing page was last opened for these figures (eligibility: 90 days).
- `currency`: `USD`, `EUR` or `GBP`; non-USD needs `fx{ rate, date, source }` (ECB reference rate on the check date, USD per unit).
- `options[]`: plans that include a full KYC check (document + liveness + face match): `plan`, `check[]` (item labels, summed), optional `aml[]` (screening add-on labels), `aml_included: true` when the plan's price already covers sanctions and PEP screening, optional `minimum{ item, covers_checks }` (`covers_checks: true` only when the vendor says so; otherwise the provider is not ranked. `covers_checks: estimator` = the vendor's own cost estimator shows no separate minimum line: the cost calculators treat the minimum as a floor and say so, but the provider is still not ranked. Missing or false: calculators add the minimum on top of the checks), optional `fee_on_top` (item label), optional `per_user_monthly[]` (per-user monthly fees such as storage, counted once per check).
- `monitoring{ item, basis }`: `basis` = `flat_month`, `subject_month`, `subject_year` or `per_check` (an add-on charged per verification); or `{ plan, included: true }`.
- `face_match: not_named` when the plan page does not name face match.
- `quote_above`: monthly volume above which the vendor quotes instead of using the list price.
- `aml_status`: `not_priced` (sold, no public price) or `not_sold`.
- `terms{ contract: none|monthly|annual|fixed_term|not_stated, self_serve: yes|no|not_stated, free_start: yes|no|programme|not_stated }`.
- `transparency{ parts_priced, aml_priced, tiers_published, addons_listed }` (booleans).
- `notes`: one line on how a fact was read.
- Output: `category_scores.cheap-kyc{ score, grade, methodology: budget-kyc-1.0, cost_s, cost_m, breakdown[] }`, written by `rescore-budget.mjs --write` for eligible providers only.

### KYB 1.0 keys (docs/scoring-kyb.md, added 2026-12-14)

Same shape as other capabilities (`status`, `note`, `source`, `checked`). `status`: yes, add_on, partial, no, not_disclosed.

| Key | Meaning |
|---|---|
| `kyb_markets` | Company checks with a named source in tracked markets; extra `markets[]` of `{market: US, GB, EU-27 or EU-n, source, via: direct, aggregator or partner}` |
| `kyb_tin_match` | US taxpayer ID (EIN) matched with the IRS |
| `kyb_registry_docs` | Official extracts or filed documents retrieved from the registry |
| `kyb_coverage_list` | A published list of countries or registries the buyer can check |
| `kyb_ubo_layers` | Ownership traced through corporate shareholders to people |
| `kyb_control_persons` | Directors, officers or signatories returned or verified |
| `kyb_bo_register` | Lookup in beneficial ownership or PSC registers |
| `kyb_discrepancy` | Support for reporting a mismatch to the register |
| `kyb_ubo_kyc` | Identity checks on owners and directors inside the KYB case |
| `kyb_ownership_sanctions` | Ownership-based sanctions exposure (OFAC 50% rule and similar) |
| `kyb_ownership_monitoring` | Alerts when directors or owners change |
| `kyb_webhooks` | Webhooks for KYB results or monitoring events |
| `kyb_applicant_flow` | Hosted or no-code onboarding form for business applicants |

## Transaction Monitoring (added 2026-12-22)

- `src/_data/tmEvidence.json`: one entry per candidate. `eligible`, `reason` when out, `fields.<key>` = `{status, note, url, basis, checked}`. `basis`: `docs` (documentation open to anyone, full points), `product_page` (marketing page, three quarters), `search` (looked for and not found), `record` (taken from the provider record). `open` = not looked up yet.
- `category_scores.transaction-monitoring{score, unrounded, methodology, scored, docs_share, facts{}, breakdown[]}`, written by `node scripts/rescore-tm.mjs --write`. The page reads `docs_share` and `facts` (`rule_testing`, `filing`, `history_import`, `four_eyes`, `case_export`, `segment_rules`, `price`).
- Category file `price_label: Transaction monitoring`: the page shows only the `pricing.items[]` price with that label, never the record's general "From".
