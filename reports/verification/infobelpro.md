# InfobelPRO: new review (2026-12-15)

New record, not a re-check. Paid fast review with followed links (invoice BV-INF-2612-001, due 18 Dec 2026). Sources: infobelpro.com, Stargate API docs and OpenAPI file, Belgian Data Protection Authority, Crossroads Bank for Enterprises, Forbes Belgium, ICT Rechtswijzer, G2. Pages opened in Chrome; decision 199/2025 (PDF) read through a fetch tool in French and Dutch.

## Scores (owner to confirm)

- v3.1: **3.1** (`scripts/rescore.mjs`); 2.8 in the first pass, before the web apps were checked. 3.0 if the GDPR fine were counted.
- KYB 1.0 dry run: **2.4** (2.375), 16th of the 23 eligible records; #10 ComplyCube has 2.9. Not written to `category_scores`, not in `rankings.yml`.
- Eligibility is open: the record meets rules 2 and 3, but `docs/scoring-kyb.md` (section 2 and section 12 item 3) leaves company data vendors unscored. Marked PENDING in `scripts/rescore-kyb.mjs`.

| KYB 1.0 criterion | Score | Why |
|---|---|---|
| Registry verification 25% | 3.5 | Companies House, 11 named EU registers, filed documents, coverage pages |
| Ownership and people 25% | 2.5 | group tree, directors |
| Screening and risk 15% | 1.5 | industry codes only |
| Ongoing monitoring 15% | 1 | none found |
| Integration and case handling 10% | 3 | filed accounts as data, free Search.app account |
| Pricing transparency 5% | 3 | web apps priced, API quoted |
| Security assurance 5% | 1 | none published |

## Fact sheet against what we found

| Fact sheet, 15 Dec 2026 | Found |
|---|---|
| 375M+ companies, 41M+ linked, 255M+ tax IDs | 377M+, 42M, 256M+ on the live site; live figures used |
| Ownership data is group structure, not beneficial owners | API has a `ubo` section with register-declared owners, Europe only: 35 countries on the site, 24 markets in the OpenAPI file |
| "Refreshed monthly" | Confirmed on the API and integrations pages; the compliance page FAQ says "current registration status rather than a cached database" |
| Privacy overview as the security source | 404 on 15 Dec 2026 |
| No ISO 27001 or SOC 2 | Confirmed, none found |
| "No public price list"; asks us not to publish figures | Search.app and Get.app show prices on InfobelPRO's own subdomains, without a login |
| GDPR and CCPA compliant | Not repeated. EUR 40,000 fine of 27 Nov 2025, cut to EUR 5,000 on 3 Jun 2026, not mentioned in the fact sheet |

## Incident

`infobelpro-2025-11` added, `counted: false`, `other_business_line` (rule of 14 Dec 2026, Experian case): consumer marketing data, not company data. It is the same legal entity, and the B2C product is sold on the same site, so the owner should confirm.

## Second reading, same day

All product, solution, use case, developer, comparison and legal pages in the sitemap, with the FAQ answers kept in page data. New: no link back to the original filing (its own words), no adverse media screening, 75 countries for tax IDs, automatic renewal of Search.app, and its own study where 1 in 12 UK companies changed a controlling owner in under two years. Not read one by one: 100+ country pages beyond those checked, company directories, industry code pages and most of the 451 blog posts.

Screenshots: 6, three of them InfobelPRO's own Search.app pictures with 2023 data, one our own Get.app run, two from the API docs. Permission not asked yet.

## Not found in public

API and bulk prices, self-serve API sandbox sign-up, webhooks or change alerts, support hours, subprocessor list, a named beneficial ownership register, IRS TIN match, a list of US states covered.

## Subdomains checked after the first pass

search, get, improve, partners and bizsearch.infobelpro.com. The apps show older totals (250M to 350M companies, against 377M on the main site), and the main Company Search page does not link to Search.app. Ask InfobelPRO whether Search.app and Get.app are still sold: 0.3 of the overall score rests on them.

## Check before release, 17 Dec 2026

- No reply from InfobelPRO yet (questions sent 15 Dec).
- Re-read in Chrome: Search.app prices unchanged; 16 pages of the main site and the API docs mention no webhooks or alerts, and the main site names no ISO 27001, SOC 2, SLA or uptime. Scores stay 3.1 and 2.4.
- New: the sandbox describes itself without a key (stargate-sandbox.infobelpro.com/sandbox): demo data only, keys issued by sales. Beneficial owners are rows of type Person with a percentage of voting shares.
- New: G2 read in full. 4.9 from 5 reviews, the dates seen run from January to April 2025, before the change of owner and the Stargate API. Review themes added to the record; prices there read "Contact us".
- The two API docs pictures were captured again at 2.5 times the size. No newer dashboard pictures exist on the site, Search.app, G2 or YouTube (YouTube tutorials show the old partner tools).
- Added to the KYB ranking by score, with a "Visit website" button on its own row (owner, 16 Dec 2026).
