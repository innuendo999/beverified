# Award badges

**Yearly awards (owner, 8 Dec 2026).** The awards of a year are fixed on 1 December; a ranking that launches or moves to a new methodology after that date fixes its awards on its launch day. Fixed awards never change: a 2026 award stays a 2026 award, and every year has its own awards. Fix a year with `node scripts/awards-fix.mjs <year> --date <YYYY-MM-DD>`; a later launch with `--ranking <key> --date <launch day>`. Data `src/_data/awardsFixed.json`. 2026 was fixed on 1 December 2026, Travel Rule on 7 December 2026 (Travel Rule 1.0 launch). KYC on 17 December 2026 (KYC 1.0 launch; Editor's Choice from Shufti Pro to Didit). Transaction Monitoring on 22 December 2026 (Transaction Monitoring 1.0 launch; Shufti Pro, Sumsub, Didit). `board_label` in `rankings.yml` is a "Best for" line on a top 3 card without an award: no badge. Badge paths: 2026 keeps `/badges/<ranking>/<slug>…`; later years use `/badges/<year>/<ranking>/<slug>…`. In January set `site.json v3.awards.year` to the new year; until that year is fixed, its awards follow the rankings live. Award emails to vendors: only awards in rankings with their own methodology, and only the provider's best award (Editor's Choice, then #2, then #3).

Owner decisions, 23 Nov 2026 (canvas "BeVerified: award badges for providers, design and rules", https://claude.ai/artifact/698aPatEs52r7FUTtAjFmg):

- Badges only for **Editor's Choice (rank 1) and the awards of ranks 2 and 3** in each ranking (`rankings.yml`). Editor's Choice anywhere but rank 1 is held back.
- Every "Best for" award must rest on a fact in the provider record or its ranking entry; checked before launch (`reports/awards-check-2026-11.md`).
- Rules and the embed picker live on **/about/#awards** (no separate page). `/about/#<slug>` preselects the provider's first award; `/about/#<ranking>/<slug>` (e.g. `/about/#uk/veriff`) preselects that award. Both scroll to the picker (fixed 8 Dec 2026: before, the page stayed at the top). Use the `<ranking>/<slug>` form in emails to vendors.
- Vendors are told in a **separate email** after launch (not in the 1 Dec tracker emails).
- Awards and badges are never sold (sentence in `site.json` `v3.adPolicy`).
- Review pages: an awards block under the score card on desktop is proposed on the canvas (artboard ReviewHero), not built yet.

## How it works

- `src/_lib/awards.js` → `currentAwards()`: the live awards from `rankings.yml` (published providers, top 3, Editor's Choice at rank 1, minus `site.json` `v3.awards.exclude`).
- `src/_data/awardsIssued.json`: every award ever issued (`ranking/slug`). `node scripts/awards-register.mjs` adds new ones and never removes; `scripts/checks/awards.mjs` (in `npm run check`) fails when a live award is not registered.
- `src/_data/awards.js` + `src/badges/badges.njk`: one SVG per issued award, size and theme at `/badges/<ranking>/<slug>-<size>-<theme>.svg` (sizes card 300x130, square 200x200, small 120x120, banner 468x60, compact; themes light, dark) plus `/badges/<ranking>/<slug>.svg` (card, light). Drawn by `src/_lib/badge-svg.js` with system fonts (an `<img>` on another site cannot load our webfont).
- An issued id that is in no year any more (removed by hand, or replaced when a ranking relaunched before the year was fixed) keeps its URLs and renders "Reviewed on BeVerified". Fixed awards never expire (the old `v3.awards.until` switch is gone).
- Embed code: a link to the ranking page around the image, brand alt text, width only (height follows the image).

## New year

On 1 December run `scripts/awards-fix.mjs` for the year. In January set `v3.awards.year` to the new year; the new year's badges get `/badges/<year>/` paths and the old year's badges stay as they are.
