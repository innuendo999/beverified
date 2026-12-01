# SEO checkpoint, November 2026

Measurement only. No content or template changes come with this report.

## Data used

| Set | Period | Source |
|---|---|---|
| Baseline | 92 days, 16 Jul to 15 Oct 2026 | `data/gsc/` (Chart, Pages, Queries) and `data/bing/*-2026-10-17.csv` on `main` |
| Previous 28 days | the 28 days before "last 28 days" (about early to late October) | GSC Performance export, compare mode, exported 30 Nov 2026 |
| Last 28 days | the 28 days to the GSC data cut-off before 30 Nov 2026 (about November) | same export |
| GSC AI features | last 28 vs previous 28 days, impressions only | GSC "Search Generative AI features" export, 30 Nov 2026 |
| Bing | Bing's own compare period (length not stated in the file) | Bing Webmaster `PageTrafficReport` (keyword level, 25 rows) and `AICompareSearchQueriesReport` (535 grounding queries), 30 Nov 2026 |

The November exports were attached in the session, not committed. Baseline figures are scaled to 28 days (x 28/92) so they can sit next to the 28-day periods. Site totals come from the Devices table (GSC totals); page-type and cluster figures are sums of the Pages and Queries tables, so they do not add up to the site totals (GSC counts a search once per URL shown and hides rare queries). Positions are impression-weighted averages.

### Read this before the numbers

The redesign and many changes landed in the same weeks: pricing sections (Onfido, Trulioo), the re-verification of all reviews (22 Oct), rebuilt AML, IDV, eKYC, Age Verification and KYB rankings with capability matrices (23 to 25 Oct), alternatives on 5 reviews (early Nov), the KYC Pricing Index, the glossary, news and the trackers. Google also changed how it shows AI features over the same period. None of the movements below can be pinned on a single change. They show where demand and visibility moved, not why.

## Site totals

| | Baseline, per 28 days | Previous 28 days | Last 28 days |
|---|---|---|---|
| Clicks | 158 | 163 | 642 |
| Impressions | 71,376 | 65,239 | 208,918 |
| CTR | 0.22% | 0.25% | 0.31% |
| Avg. position | 16.3 | 15.9 | 16.5 |

The previous 28 days look like the baseline, so the jump is in the last 28 days. Mobile clicks went from 41 to 301 and desktop from 122 to 340. "Review snippet" results went from 54 to 133 clicks (25,082 to 38,970 impressions). Average position did not improve because the new impressions come from pages that rank lower (glossary, rankings).

## By page type

Sums of the GSC Pages table. Baseline scaled to 28 days.

| Page type | Baseline clicks / impr. / pos. | Previous 28 d | Last 28 d |
|---|---|---|---|
| Reviews `/providers/<slug>/` | 112 / 47,913 / 8.8 | 93 / 37,122 / 8.3 | 185 / 58,065 / 7.4 |
| Rankings (category and region) | 28 / 16,403 / 36.5 | 43 / 20,483 / 28.5 | 62 / 43,522 / 20.6 |
| Articles (guide, news, publications) | 7 / 4,469 / 16.3 | 3 / 1,471 / 8.9 | 217 / 51,781 / 9.0 |
| Glossary | 0 / 0 / n.a. | 4 / 2,782 / 28.5 | 166 / 48,870 / 30.5 |
| Homepage | 10 / 1,116 / 12.2 | 11 / 1,343 / 11.1 | 7 / 4,055 / 5.1 |
| Reviews directory `/providers/` | 0 / 1,089 / 30.6 | 3 / 3,028 / 24.2 | 5 / 7,352 / 24.6 |
| Trackers (incidents, AML fines, certifications) | 0 / 0 / n.a. | 0 / 0 / n.a. | 1 / 269 / 6.3 |
| Other (hubs, about, methodology, compare, archives, `/providers/aml/banks/`) | 2 / 1,967 / 37.1 | 7 / 2,629 / 7.9 | 30 / 12,724 / 8.2 |

What changed in the mix: reviews were about 66% of impressions in the baseline and are about 26% now. They still grew in absolute terms (+56% impressions and roughly double the clicks against the previous 28 days). Articles and the glossary went from almost nothing to about 45% of impressions and 57% of page-level clicks. Most of the article clicks come from two news posts and the whitelist guide (see movers).

Rankings doubled their impressions and moved from position 28.5 to 20.6, but they are still on page two or three for most queries.

### GSC AI features (impressions only)

| Page type | Previous 28 d | Last 28 d |
|---|---|---|
| Reviews | 10,437 | 21,629 |
| Rankings | 5,405 | 15,477 |
| Articles | 300 | 11,805 |
| Glossary | 214 | 4,158 |
| Homepage | 392 | 2,826 |
| All pages | 17,144 | 57,977 |

Top pages there: the whitelist guide (4,978), `/providers/identity-verification/` (4,168), the KYC Pricing Index (4,157, new), Veriff (2,944) and the homepage (2,826).

## Query clusters

Defined by words in the query: pricing = price, pricing, cost or fee; alternatives = alternative(s), competitor(s), vs or versus; category = best, top or leading. Baseline scaled to 28 days.

| Cluster | Baseline: queries / impr. / clicks / pos. | Previous 28 d | Last 28 d |
|---|---|---|---|
| Pricing | 66 / 1,429 / 6 / 8.6 | 88 / 1,584 / 6 / 7.2 | 88 / 9,279 / 9 / 4.7 |
| Alternatives | 87 / 1,799 / 0 / 15.9 | 130 / 3,257 / 2 / 10.7 | 130 / 10,986 / 0 / 7.8 |
| Category ("best/top") | 133 / 3,387 / 0 / 29.3 | 189 / 4,449 / 3 / 21.2 | 189 / 9,017 / 1 / 17.1 |

(The baseline note said 56 "alternatives" queries with 4,658 impressions over the full 92 days. This report's wider definition, which also counts "vs" and "competitor", finds 87 queries and 5,911 impressions in the same file.)

### Pricing

Most of the new pricing impressions are generic queries that appeared in November at positions 2 to 4: "kyc verification software pricing" (1,831, pos. 3.0), "kyc verification software cost" (1,562, 3.4), "kyc verification platform pricing" (1,497, 3.5), "aml compliance software pricing" (727, 2.3). All of them had 0 clicks. They line up in time with the KYC Pricing Index (6,963 impressions, 15 clicks, pos. 4.9), but the export does not join queries to pages, so this is not confirmed. "kyc pricing" moved from 22.2 to 13.3 and got 4 clicks.

Provider pricing queries are flat:

| Query | Baseline per 28 d: impr. / pos. | Previous 28 d: impr. / clicks / pos. | Last 28 d: impr. / clicks / pos. |
|---|---|---|---|
| sumsub pricing | 310 / 5.3 | 288 / 0 / 5.3 | 244 / 0 / 5.6 |
| onfido pricing | 113 / 3.8 | 112 / 2 / 3.7 | 102 / 0 / 2.7 |
| veriff pricing | 100 / 7.3 | 131 / 0 / 7.3 | 91 / 0 / 5.5 |
| trulioo pricing | 35 / 6.9 | 21 / 0 / 9.6 | 16 / 1 / 9.4 |
| jumio pricing | n.a. | 43 / 0 / 7.4 | 31 / 0 / 6.7 |

Onfido pricing now shows at position 2.7 and still gets no clicks. Trulioo pricing did not move.

### Alternatives

Impressions more than tripled and the average position improved from 10.7 to 7.8, but clicks are still 0 for 130 queries. Largest queries: "zyphe alternatives" (3,234, pos. 5.0), "beverified.org alternatives" (1,323, 1.8), "veriff alternatives" (897, 2.0), "aiprise alternatives" (478, 3.3), "complycube alternatives" (422, 1.7). Several sit at positions 1 to 2 with hundreds of impressions and no clicks, which is unusual for organic blue links and may point to AI features or "Things to know" style blocks. That needs the query-to-page view in GSC to check.

### Category "best/top"

Impressions doubled and the average position moved from 21.2 to 17.1, with 1 click. The head terms are still far down: "best aml software" 38.2 (was 41.7), "best kyc software" 41.5 (42.2), "best aml kyc software" 39.2 (37.6), "best kyc providers" 21.6 (18.1, slightly worse). Long-tail "top" queries rank well but bring no clicks: "top identity verification companies 2026" 1.5, "best kyc providers offering nfc chip document verification" 1.7, "best kyc platform for crypto exchanges" 2.6. Better: "top 10 aml software for banks" 24.7 to 15.5, "best aml software for banks" 31.5 to 17.3, which coincides with the AML for banks ranking (`/providers/aml/banks/`, 3,920 impressions, 5 clicks).

## Five biggest movers (last 28 vs previous 28 days)

Clicks are small. Differences under about 5 clicks are noise.

Up (by clicks):

| Page | Clicks | Impressions | Position |
|---|---|---|---|
| `/news/brookfield-in-exclusive-talks-to-buy-nice-actimize/` | 0 → 82 | 12 → 2,225 | 3.3 → 4.7 |
| `/guide/what-is-a-whitelist/` | 1 → 33 | 1,078 → 30,254 | 7.5 → 7.8 |
| `/news/veriff-total-wireless-data-breach/` | 0 → 16 | 0 → 444 | new, 4.4 |
| `/publications/kyc-pricing-index/` | 0 → 15 | 0 → 6,963 | new, 4.9 |
| `/providers/sumsub/` | 4 → 13 | 3,463 → 2,928 | 10.6 → 11.1 |

Also up on impressions: `/providers/aml/` 7,058 → 11,874 (position 47.8 → 42.4), `/providers/identity-verification/` 2,660 → 8,768 (17.2 → 9.4), `/providers/incode/` 2,029 → 6,091. The glossary as a whole went from 4 to 166 clicks; its best pages are facial age estimation (10), UBO (9) and UK DIATF (7).

Down:

| Page | Clicks | Impressions | Position |
|---|---|---|---|
| `/category/news/` | 7 → 1 | 151 → 242 | 6.1 → 6.5 |
| `/` (homepage) | 11 → 7 | 1,343 → 4,055 | 11.1 → 5.1 |
| `/providers/cheap-kyc/` | 6 → 3 | 697 → 2,285 | 11.0 → 6.4 |
| `/providers/verifymy/` | 6 → 3 | 1,395 → 1,966 | 7.1 → 7.2 |
| `/providers/castellum-ai/` | 5 → 2 | 524 → 520 | 6.8 → 7.1 |

Down on impressions: `/providers/sumsub/` −535, `/providers/namescan/` 1,071 → 675, `/providers/kyc360/` 588 → 390, `/providers/jumio/` 909 → 727 (position 10.7 → 13.9), `/providers/fourthline/` 449 → 296 (6.6 → 10.4). On queries, "onfido" fell from 14.2 to 23.2 and "incode" from 12.0 to 30.3; "namescan" impressions fell from 670 to 278.

The homepage and cheap-kyc moved up in position and gained impressions while losing a few clicks. That points to new queries where the snippet is shown but not chosen, not to a loss.

## Bing

Not comparable with the baseline. The October files are daily site totals; the November files are query-level lists with Bing's own compare period.

- Bing search (keyword report, 25 queries): 711 → 1,873 impressions, 1 click in each period. Most of the gain is one query, "read more about identity verification companies" (230 → 1,307, pos. 3.3 → 4.4), plus whitelist queries.
- Bing AI citations (535 grounding queries): 17,926 → 4,877. Entity queries rose ("complyadvantage" 0 → 981, "hawk ai" 0 → 822, "trulioo" 168 → 244, "kyc providers" 28 → 77). Long evaluation queries fell or vanished ("veridas identity verification company evaluation" 584 → 57, "sanction scanner" 424 → 30, "comply advantage" 593 → 0, "onfido verification" 380 → 0, "sumsub" 273 → 0). The baseline ran at about 25,600 citations per 28 days (84,037 over 92 days), so the drop is real in direction, but the size cannot be read from a query list. A daily site-level AI citations export is needed to confirm.

## Three suggested next actions

1. **Find out why alternatives and pricing queries at positions 1 to 6 get no clicks.** In GSC, filter Queries by "alternatives" and by "pricing", then open the Pages tab to see which URL is shown, and check the live results page for those queries (AI Overview, "Things to know", sitelinks). Only then decide whether a title or snippet test is worth running on 2 or 3 reviews as a controlled experiment (owner approval for any title change).
2. **Push the rankings past page two for the head terms through authority, not layout.** "best aml software", "best kyc software" and "best aml kyc software" sit around position 38 to 42 after the rebuild. Per the promotion priority, that means off-site citations and links to `/providers/aml/` and `/providers/kyc/`, and internal links from the glossary and the whitelist guide (together about 79,000 impressions) to the matching rankings.
3. **Fix the measurement for the next checkpoint.** Add the Dates (Chart) tab to the GSC export, export a GSC page-by-query view for the pricing, alternatives and "best" clusters, and export Bing AI citations as daily site totals so they can be set against the baseline. Look into the Bing AI citation drop first: it is the only large fall in this set.
