# Article spec (guides, news, publications)

Articles live as Markdown in `src/guide/`, `src/news/`, `src/publications/`. The file name is the URL slug:
`src/guide/what-is-a-whitelist.md` → `/guide/what-is-a-whitelist/`. Old WordPress URLs are kept exactly.
Layout, related posts, "Mentioned providers", "Related rankings", schema and archive pages are generated; the file only holds content.
Validate with `node scripts/checks/articles.mjs` (add `--file src/guide/x.md` for one file).

## Front matter

```yaml
---
title: "What Is a Whitelist? Meaning, Examples and Uses in Compliance"   # H1, under ~70 chars
seoTitle: "What Is a Whitelist? Meaning and Examples | BeVerified"          # under ~60 chars incl. brand
seoDescription: "One or two sentences, 140-160 chars, answers the query."
lede: "Two sentences under the H1 that answer the main question directly."
section: guide              # guide | news | publications | compare | recap
published: 2025-06-12       # original publish date from the old site; omit if unknown (never guess)
updated: 2026-10-18         # date of this refresh
author: andrii-klymenko
takeaways:                  # 3-5 bullets, each one sentence, each a real fact or instruction
  - "..."
topics: [Whitelist, Sanctions screening]   # 2-5 short topic tags, Title Case
provider_slugs: [complyadvantage, sumsub]  # provider slugs from src/_data/providers that the article genuinely discusses (0-6)
ranking_keys: [aml, kyb]                   # ranking keys from src/_data/rankings.yml relevant to the reader (1-3)
about_terms: [sanctions-screening]          # optional: 1-5 glossary slugs the article is about -> Article "about" (DefinedTerm), Entity SEO
mention_orgs:                              # optional: regulators or standard bodies the article relies on -> Article "mentions"
  - name: "Financial Crimes Enforcement Network"
    url: "https://www.fincen.gov/"
faq:                                       # 3-5, use real search queries where given
  - q: "What does whitelisted mean?"
    a: "Plain answer, 1-3 sentences."
sources:                                   # every external fact in the body must be backed here
  - title: "Specially Designated Nationals And Blocked Persons List"
    publisher: "U.S. Treasury, OFAC"
    url: "https://ofac.treasury.gov/..."
    accessed: 2026-10
sponsored_by: "Partner name"               # only for a paid partner article (owner, 2026-11-24): shows the "Sponsored" label on the
                                           # article and makes it eligible for the Blog menu slot (placements.yml surface: menu-blog)
---
```

## Cover image

Covers never repeat the article title (the card and the page already show it). Front matter:

```yaml
cover_label: "Allowlists explained"   # 2-4 words, the topic in plain words, not the headline
cover_motif: list                      # illustration from scripts/cover-motifs.cjs
cover_palette: violet                  # optional: light | warm | violet | dark | accent (default cycles per section)
```

Motifs: list, stacks, magnifier, coin, wallet, bank, cycle, cyclebiz, flow, bars, threshold, org, gavel, globe, document, idcard, face, gear, newspaper, network, fingerprint, passport, unlock. Pick one that differs from the neighbouring posts where possible; add a new motif to `scripts/cover-motifs.cjs` if none fits.
Then run `npm run covers` (renders `src/assets/img/covers/<slug>.png`, 1600x900; `--force` re-renders all). The cover is used on the article, on post cards (title + date only), as og:image and as schema `image`. A custom image can be set with `cover: /assets/img/...`.

## Body

- Markdown. Start with a short intro paragraph (no heading). Then `##` sections (4-8), `###` allowed. Tables allowed.
- Do not repeat the H1, the lede or the takeaways in the body.
- Internal links: 3-8 natural links to our pages (provider reviews, rankings, hubs, methodology) plus 1-3 links to sibling articles. Only URLs from the list in `scripts/checks/articles.mjs` output (`--urls`) are valid.
- External links: link to the primary source inline where the claim is made (regulator, official journal, law text, vendor page). Every such URL must also be in `sources`.
- Articles show no Sources block at the end (owner, 2026-11-20). Every `sources` entry must therefore be linked inline in the body; `articles.mjs` fails otherwise. `sources` stays in front matter: it feeds the validator and the JSON-LD `citation`. Pages whose source links live in generated tables (KYC Pricing Index, comparisons) set `sources_inline: generated`.
- News items keep the original story and its date, then end with a section `## What has happened since` (status as of the refresh date, sourced). If nothing changed, say so and say what was checked.
- Guides and publications are refreshed to be correct as of the `updated` date: new laws, deadlines that passed, changed thresholds, renamed lists, acquisitions.

## Rules

- No number, date, fine, threshold, count or name ships without a source you actually opened. Unknown = leave it out or say "not publicly disclosed". Never invent quotes, statistics, case details or customer names.
- No em dashes or en dashes anywhere (body or front matter). Use commas, colons, full stops or parentheses. Use "to" for ranges.
- Natural voice (see `.claude/skills/humanizer`): concrete, plain, varied sentence length. Avoid "In today's...", "landscape", "delve", "crucial", "robust", "seamless", "navigate the complexities", "it's important to note", rule-of-three padding and closing summaries that restate the article.
- Not legal advice: guides explain rules; they don't tell a specific reader what they must do.
- Mention providers neutrally. Never claim a provider holds a certification or feature without a source.

## Accent style (`article_style: accent`, owner 2026-12-03)

Default for new guides from 2026-12-03 (owner: "so it is not a flat grey canvas"). First used on `/guide/crypto-exchange-compliance-checklist/`.

- Set `article_style: accent` in front matter; the layout adds `art--accent` to `<main>`. Pages without it keep the plain look.
- Colour goes on blocks inside the article column only, never on full-width bands: those stay the mark of Recaps. Body text, lede, takeaways and FAQ stay plain.
- Palette is the Recap one (`--cc-navy`, `--cc-blue`, `--cc-violet`, `--cc-terracotta`, `--cc-saffron`, `--cc-paper`, `--cc-line`, set on `.art--accent`). Three or four colour accents per screen at most.
- Patterns: the main tool or checklist with a navy control bar and paper list; colour key for groups (dots plus a left bar); a kicker with flag above H2 when sections split by jurisdiction (`<p class="cc-kicker">`); one chart on a saffron card; dated timeline on a navy card with the next deadline marked; "not law yet" items on a light terracotta card.
- Green (`--ok`) only for a confirmed check and red (`--bad`) only for a repeat finding, as everywhere on the site. Everything reads complete without JS.
- Styles `.ccl*`, `.cc-*` and the `.art--accent` block in v3.css. Show the owner screenshots before the PR, as for any article.

## Evergreen data guides (owner, 2026-12-03)

- Facts that change live in one data file (example: `src/_data/cryptoCompliance.yml`) with a source and a `checked` month per item; tables, checklists, timelines and inline values read from it. Front matter text (lede, takeaways, FAQ) repeats only values the data file holds.
- Dated items show "In force" / "Coming" / "Next deadline" from the build date, so passing dates need no edit.
- A check script reports items older than `review_days` and dates that passed since the last check; a monthly scheduled task re-checks sources and opens a PR. H1 keeps the year and is updated each January.

## Recaps (`src/recap/`, owner 2026-12-02)

Special projects in the "Travel Rule, recapped" format: one subject compared across many jurisdictions or providers.
URL `/recap/<slug>/`, archive `/category/recap/` (tab "Recaps").

- One data file feeds the table, the story cards, the FAQ and the CSV/JSON downloads. No figure is typed twice.
- All text and tables are plain HTML. The story mode on top is an extra: it never holds a fact the page lacks, and the page reads complete without JavaScript.
- At most 10 story cards. Every number on a card names its source in the card footer.
- Never sponsored: no `sponsored_by` in this section.
- Data is re-read once a quarter (owner). Change `updated` only after a real re-check, and log what changed.
- Do not publish the section empty: the archive and the menu link go live with the first recap.
- Country flags: self-hosted SVGs in `src/assets/img/flags/<iso2>.svg` (flag-icons 7.6.0, MIT, licence file in the same folder; EU = `eu`). Decorative (`alt=""`), always next to the country name; add a file when a recap needs a new country. No emoji flags (Windows shows letters).

## Blog look and density (owner, 2026-12-07, after the AMLR 2027 guide)

Reference page: `/guide/amlr-2027/`. These rules come from five rounds of owner feedback on that guide and apply to every new guide, recap and publication.

**Text**
- No walls of text. If a section runs past three paragraphs, turn part of it into a block: rule cards, a step flow, a two-column split, claim and fact pairs, a diagram or a table. Target for a guide: about 2,000 words.
- Say a point once. Do not repeat the same warning (for example "the firm stays liable") in several sections.
- No build mechanics in visible copy ("statuses are set when the page is built").
- Expand every abbreviation at first visible use; one term per thing.
- Questions and checklists: six strong items, not eleven.

**Visual language for diagrams, charts and blocks** (classes `.amx-*` in `v3.css`)
- Drawn like a working schematic: white ground, optional dot grid, hairline borders (1px), 6 to 10px corners, thin connectors, small monospace labels (11px) for article numbers, step numbers and roles.
- No filled colour blocks: no paper, saffron or navy cards around diagrams, charts, rule cards or question cards. This overrides the earlier accent rule "one chart on a saffron card". Navy stays for the main tool bar and the key-dates timeline only.
- Colour only for meaning, one accent at a time (blue for "first choice", green only for a check we made ourselves in a register).
- Charts: prefer a unit chart (one square per item, filled = yes) or thin bars in plain rows over thick bars on a coloured card. The sentence before a chart must say only what the numbers show.
- Example figures in a diagram are labelled as made up for illustration.
- Real images only: document excerpts and register screenshots, linked to the full-size file, with "captured by BeVerified, month year".

**Tables**
- Never repeat a phrase down a column. Use marks with a text equivalent for screen readers and a key under the table: dot = stated by the provider, green tick = register entry we opened, dash = not publicly disclosed.
- The table has to fit the article column on desktop without sideways scroll; short column heads.

**Tools**
- One tool per guide, and only controls a reader will use. No CSV download and no Print button by default.
- No pill rows for stages: one status mark (shape, not only colour) plus one status sentence.
- Dates, days left, next deadline and "today" lines are recounted in the reader's browser, so a stale build never contradicts itself. Full content without JS, and no dead controls without JS.

**Links**
- About ten external links in the body of a guide. Link the primary source once where the claim is made; data items keep their source in the data file, and list pages are linked once under the tool.
- Descriptive anchors ("AML Regulation (EU) 2024/1624", not "the Regulation itself" or a bare domain).

**Order**
- What changes for the reader first, the tracker or tool second. Dates in one place.

**Before the owner sees it**
- Run the six checks used on this guide: reader interest and ICP/JTBD, AI slop and style, UI/UX and interactivity (keyboard, no JS, 390px, faked future dates), SEO/GEO/AEO and schema, links and fact check against sources, design references.
- Social cover: 1080x1350, navy with dot grid, one big date or number, two or three checked facts in hairline rows, mono footer with the URL and the check date.
