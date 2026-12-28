# KYC Certification Tracker

Status: data (PR #168), certification re-check (PR #169 to #171), the page (PR #173) and the watcher are built. Planning doc (Ukrainian, owner decisions): Docs "BeVerified: реєстр незалежних перевірок і watcher, специфікація" (https://claude.ai/artifact/QSk3ga8ZJVYAjSFpGztJc5).

## What it is

A public page listing independent test results and certifications of the providers we review: iBeta ISO/IEC 30107-3 letters, the UK DVS register (DIATF), FIDO Face Verification and DocAuth, DHS RIVR, the ACCS registry, ISO/IEC 27001 and SOC 2. Every cell has a status, a link to the primary source and a date. No scores, no outbound commercial links.

Owner decisions (2026-11-20):
- Name: **KYC Certification Tracker**. URL `/kyc-certification-tracker/`, H1 "KYC Certification Tracker", menu item "Certifications" next to "Incidents".
- **KYC only:** a provider is listed when its `categories` include identity-verification, e-kyc, liveness-detection, cheap-kyc, age-verification or kyc, or it holds a confirmed identity check (iBeta, UK DVS, FIDO, RIVR, ACCS). Rule in `isListed()` in `src/_lib/cert-tracker.js`.
- Search box "Find a provider" filters the table rows only (not site search); placeholder names no provider. No source link per certificate; sources ship in the download. Rows A to Z.
- Only reviewed providers are listed (no rows for `tracked.yml` vendors).
- Data download (CSV and JSON) under CC BY 4.0.
- Daily scheduled deploy.
- PRs come through a state branch, as in the news pipeline (option B below).
- One plain email to each provider with at least one confirmed row, 1 to 2 weeks after launch, no follow-ups, same text for partners.

## What counts as confirmed

The provider or its legal entity is named on the issuer's register or in the issuer's letter. A press release, the vendor's own page or a letter held by an SDK supplier counts as `vendor_stated`. A RIVR alias counts only when the vendor disclosed it.

## Data

- `certifications[].program` and `level` in every provider record (`docs/data-schema.md`). Added by `scripts/cert-watch/add-program-fields.py` on 2026-11-20 (193 entries). Names, statuses and sources were not changed, so the build output is byte-identical.
- `src/_data/certWatch.yml`: source URLs and the names each provider has on each register (Sumsub appears on iBeta's list as Raritex Trade).
- Still to add from the registers on the watcher's first run, never parsed from free text: `product`, `issued`, `valid_to`, `register_name`, `confirmed` (date the owner merged it).

## Watcher (built 2026-11-20)

Script `scripts/cert-watch/watch.mjs`, workflow `.github/workflows/cert-watch.yml` (daily 05:07 UTC). It writes only to the `cert-watch` branch, folder `cert-watch/`: `snapshots/<source>.json`, `checked.json` (last good run per source), `latest.md` / `latest.json`, `history/<date>.md`. It never edits records and never deploys.

Sources and parsing:

| Source | How it is read | Matched by |
|---|---|---|
| iBeta letter list | table rows: date, vendor, level, product, version, PDF | `certWatch.yml` names (`ibeta_pad`) |
| UK DVS register | the "Download register CSV" link on the register page, columns found by header name | `certWatch.yml` names (`uk_dvs`) |
| FIDO IDV products | blocks starting "Company Name", fields Product Name, Component, Level, Certificate Expiration | `certWatch.yml` names (`fido_face`) |
| ACCS registry | each registry page cited by a provider's `accs` entry: "no certification listed", "Certification validity" dates, page hash | record source URL |
| DHS RIVR | page text hash and aliases; fails when the page returns almost no text (script-rendered) | none: an alias maps only when the vendor disclosed it |

Report sections: new rows for providers we review; rows removed; rows changed (for example a new expiry date); items to check against the record (iBeta letters from the last 18 months not in the record, ACCS pages that list nothing for a confirmed entry, validity passed, page changed); certifications ending within 60 days (register expiry dates and "valid to" dates in confirmed record entries); tracked vendors without a review (candidates only). The first run of each source is a baseline and reports no new rows. A source that parses 0 rows, or under half of the previous run, is reported as failed and its snapshot is kept.

First real run (manual, 20 Nov 2026): FIDO parsed 8 rows with empty vendor names (label and value in separate cells), iBeta failed with a network error, the UK DVS CSV link was not found, RIVR returned no text, ACCS validity dates were not read. Fixed the same day: FIDO and ACCS parsing allow the colon in its own element, the DVS link is found by its text or falls back to `/register/download-register`, a failed fetch is retried with curl and the error cause is logged, and a snapshot without vendor names is treated as a new baseline. Tested on fixtures (`scripts/cert-watch/fixtures/run1`, `run2`: `node scripts/cert-watch/watch.mjs --state /tmp/cw --fixtures scripts/cert-watch/fixtures/run1`, then `run2`). The real page structure is confirmed by the first scheduled run; a session cannot start the workflow by hand.

The drafting step is a scheduled Claude task (weekdays): it reads `cert-watch/latest.md`, opens each new letter or register entry, checks that it names the provider, and opens one PR with record changes and, where needed, `certTracker.yml` (`checked`, `changes`). The owner merges. The deploy workflow also runs daily (03:41 UTC) so dated content goes live without a merge.

### FIDO address change (2026-12-28)

On 17 Dec 2026 the old FIDO address began to serve the FIDO Device Onboard list. The watcher read its 4 rows as a good run and reported Veriff and iProov as removed. The address in `certWatch.yml` is updated, and a FIDO run now needs at least one Face Verification or Document Authenticity row: otherwise the source fails, the snapshot is kept, and the report says the register may have moved. A stored snapshot of another list counts as no baseline. Test: `--fixtures scripts/cert-watch/fixtures/fido-other-list`.

### Liveness additions (2026-12-01)

For the Liveness methodology (`docs/scoring-liveness.md`) the watcher also:
- checks that RIVR aliases a vendor disclosed (`names.<slug>.rivr`: Shufti Pro MTDS 15, Paravision PAD-P9 and MTDS 12, Incode PAD-P1 and PAD-A4) are still on the results page;
- matches FIDO Face Verification rows for iProov as well as Veriff;
- reads three news pages (`sources.lab_news`: Biometric Update's BixeLab company page and its Ingenium and IAD certification tags), because BixeLab and Ingenium keep no public register. A new line that names a reviewed provider goes to "To check". It is discovery only: the record changes only after we open the lab letter itself.

## Findings while building PR 1

- iBeta lists an Entrust Level 2 letter dated 4 Nov 2026 for "Facial Similarity Report: Motion". The Onfido record has the Motion letter at Level 1 (Jul 2026) only. Needs a record re-check (separate PR).
- `independent_tests.rivr` stays where it is; the page will read both it and `certifications[]`.

## Page (built 2026-11-20)

- Columns: Liveness (ISO/IEC 30107-3), UK DVS register, FIDO IDV, DHS RIVR, ACCS, ISO/IEC 27001, SOC 2. The liveness column reads `ibeta_pad` and `pad_other`: an iBeta letter shows its level ("iBeta L3"), another lab's confirmed result shows "Confirmed" (IDnow, LSTI). The "iBeta letter" filter needs an iBeta letter. (The design said "iBeta liveness"; renamed so a non-iBeta PAD claim is not shown as "None".)
- Cell states: confirmed (green check), stated by vendor, in progress (name contains "progress"), not found, none (no claim).
- "Checked {date} against ..." comes from `certTracker.yml` `checked` and `sources[]`; a source with its own `checked` date is listed separately (DHS RIVR, 17 Nov 2026, because mdtf.org was not readable on 20 Nov).
- "Recent changes" are hand-entered in `certTracker.yml`, each one already in a provider record with its source. The watcher will add them later.
- Downloads: `/kyc-certification-tracker/certifications.csv` and `.json`, one line per certification entry with source title and URL.
- JSON-LD: CollectionPage with ItemList of providers, Dataset with the two downloads, BreadcrumbList.

## Usability pass (2026-12-28)

- One filter, "Must hold": counts and rows are evidence we saw (confirmed, or read under NDA); "Include unconfirmed claims" adds vendor-stated rows. iBeta Level 2 or higher and Level 3 are filters of their own (`filterKeys()`, `filters()` in `cert-tracker.js`).
- Search also finds other names: `alternate_names`, register names from `certWatch.yml`, and `also_search` in `certTracker.yml`.
- From 1120 px the column header sticks under the site header. Below 1120 px rows are a list (name, confirmed results, number of vendor claims) with no sideways scrolling.
- A higher level confirmed at another lab is shown with the lab's name next to the iBeta level. The floating finder is off on this page (`hideFinder`).
- `#check-a-letter` = "How to check an iBeta letter".

## Internal links (owner approved A, B, C, F on 2026-11-20)

- A: review certifications block, "Compare with other providers in the KYC Certification Tracker", linking to `#<slug>`, on the 29 listed reviews only (`certTrackerRow` in `src/reviews.11tydata.js`, same `isListed()` rule).
- B: glossary "Providers that offer it" note on certificate terms (`offer.cert`): ISO/IEC 30107-3, liveness detection, UK DIATF, ISO 27001, SOC 2, ISO/IEC 27566-1.
- C: one line next to the methodology link on the identity-verification, e-kyc, liveness-detection, cheap-kyc and age-verification rankings (`src/categories.njk`).
- F: "Data sets" section in `/llms.txt` with the page and both downloads.
- Not done (not chosen): methodology evidence section, incident tracker cross-links.
