// Fixes the awards of a year (owner, 2026-12-08). Awards of a year are fixed on 1 December; a ranking that launches
// or moves to a new methodology after that fixes its awards on its launch day. Fixed awards never change again.
//   node scripts/awards-fix.mjs 2026 --date 2026-12-01            all rankings, as they stand now
//   node scripts/awards-fix.mjs 2026 --ranking travel-rule --date 2026-12-07   one ranking (relaunch)
// Writes src/_data/awardsFixed.json and registers the ids in awardsIssued.json. Spec docs/award-badges.md.
import fs from "node:fs";
import { currentAwards } from "../src/_lib/awards.js";
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const year = String(process.argv[2] || "");
const date = arg("--date"), ranking = arg("--ranking");
if (!/^\d{4}$/.test(year) || !/^\d{4}-\d{2}-\d{2}$/.test(date || "")) { console.error("usage: awards-fix.mjs <year> --date YYYY-MM-DD [--ranking <key>]"); process.exit(2); }
const f = new URL("../src/_data/awardsFixed.json", import.meta.url);
const fixed = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
const y = (fixed[year] ??= { fixed_on: {}, awards: [] });
const pick = (a) => ({ id: a.id, key: a.key, slug: a.slug, name: a.name, award: a.award, rank: a.rank, ranking: a.ranking, rankingUrl: a.rankingUrl, short: a.short, year: Number(year) });
const now = currentAwards().out.filter((a) => !ranking || a.key === ranking).map(pick);
y.awards = y.awards.filter((a) => ranking && a.key !== ranking).concat(now).sort((a, b) => a.id.localeCompare(b.id));
if (ranking) y.fixed_on[ranking] = date; else { for (const k of Object.keys(y.fixed_on)) if (k !== "default") delete y.fixed_on[k]; y.fixed_on.default = date; }
fs.writeFileSync(f, JSON.stringify(fixed, null, 1) + "\n");
const fi = new URL("../src/_data/awardsIssued.json", import.meta.url);
const issued = JSON.parse(fs.readFileSync(fi, "utf8"));
for (const a of now) { const id = Number(year) === 2026 ? a.id : `${year}/${a.id}`; if (!issued.includes(id)) issued.push(id); }
fs.writeFileSync(fi, JSON.stringify(issued.sort(), null, 1) + "\n");
console.log(`awards ${year}: ${now.length} fixed${ranking ? ` for ${ranking}` : ""} on ${date}; ${y.awards.length} in the year`);
