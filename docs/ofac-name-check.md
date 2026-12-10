# OFAC name check

Free tool on `/publications/ofac-sanctions-lists/`, placed before the takeaways with front matter `article_tool: ofac-check` (owner, 2026-12-10). It searches BeVerified's copy of OFAC's SDN list and Consolidated (non-SDN) list in the reader's browser.

## Data

- Source: OFAC Sanctions List Service, `SDN_XML.ZIP` and `CONSOLIDATED.ZIP` from `https://sanctionslistservice.ofac.treas.gov/api/PublicationPreview/exports/`. US government data, public domain. OpenSanctions was rejected (CC BY-NC).
- Checked in the owner's browser on 10 Dec 2026: SDN.XML 28.31 MB (ZIP 2.49 MB, last updated 10.12.2026), CONSOLIDATED.XML 1.03 MB (ZIP 84.55 KB, last updated 04.11.2026); Sanctions List Search links an entry as `Details.aspx?id=<uid>` (Banco Nacional de Cuba = 306); GitHub Pages serves JSON gzipped with `max-age=600`.
- Workflow `.github/workflows/ofac-list.yml` runs four times a day, tests the parser, builds `ofac/index.json` and `ofac/meta.json` with `scripts/ofac/build-index.mjs` and pushes them to the `ofac-data` branch (never main). When the lists changed it starts `deploy.yml`; the daily deploy picks up the newest fetch time otherwise.
- `deploy.yml` copies `ofac/index.json` from `ofac-data` into `_site/assets/ofac/index.json`. Without the branch the tool says the copy could not be loaded and points to OFAC's search.
- Index fields per entry: `u` uid, `f` file (S = SDN, C = Consolidated), `t` type (I, E, V, A), `n` name, `a` aliases, `p` programmes, `d` first date of birth, `c` up to three countries. Top level: `fetched`, `files.sdn` / `files.consolidated` (`publish`, `records`, `entries`).

## Matching

`src/assets/js/ofac-match.js`, run in the Web Worker `src/assets/js/ofac-worker.js`: names are normalised (accents removed, upper case, punctuation to spaces, a few particles dropped); each query token takes its best Jaro-Winkler score against the tokens of each listed name and alias; the score is the length-weighted average, lowered slightly when the query has fewer tokens than the name; 0 to 100. Default minimum 85, reader can set 70 to 100. At most 25 results.

## Rules

- Privacy: the typed name never leaves the browser. No request but the index, no storage, no analytics event, no URL parameter; the form is hidden without JS so a plain submit cannot put the name in a URL. Checked by `scripts/checks/ofac.mjs` (in `npm run check` and the deploy). Privacy policy section `#ofac-check`.
- Freshness: the tool shows OFAC's publish date of each file and our fetch date; amber after 2 days, a warning line after 7.
- Wording: a quick look-up, not screening; a match is not a finding, no match clears no one; every result links to OFAC's own page ("Check on OFAC"). No batch upload.
- Tests: `node scripts/ofac/test.mjs` (parser and matcher, fictional TEST entries plus uid 306). `--write-preview` writes that TEST index into `_site` for local screenshots only.
