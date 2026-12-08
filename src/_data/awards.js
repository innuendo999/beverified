import fs from "node:fs";
import { badgeSvg, SIZES } from "../_lib/badge-svg.js";
import { awardYears, badgeBase } from "../_lib/awards.js";

const mrz = (s) => String(s).toUpperCase().replace(/[^A-Z0-9]+/g, "<").replace(/^<|<$/g, "");
// Badge files and the /about/#awards list. Award rules: src/_lib/awards.js. Spec docs/award-badges.md.
// Fixed years never change (owner, 2026-12-08). An issued id that is in no year any more (removed by hand) renders
// "Reviewed on BeVerified" so its URL keeps working.
export default function () {
  const { cfg, years, held, P } = awardYears();
  const issued = JSON.parse(fs.readFileSync(new URL("./awardsIssued.json", import.meta.url), "utf8"));
  const files = [], badges = [], seen = new Set();
  const view = (a) => ({ award: a.award, ranking: a.ranking, short: a.short, year: a.year, mrz: `AWD<<${mrz(a.short.replace(/\s\d{4}$/, ""))}<<${a.year}<<${mrz(a.name)}<<<<<<<<<<<<<<`, label: `${a.award}, ${a.ranking}, BeVerified`, expired: false });
  const write = (base, v) => {
    for (const size of Object.keys(SIZES)) for (const theme of ["light", "dark"]) files.push({ path: `${base}-${size}-${theme}.svg`, svg: badgeSvg(v, size, theme) });
    files.push({ path: `${base}.svg`, svg: badgeSvg(v, "card", "light") });
  };
  for (const y of years) for (const a of y.awards) {
    const base = badgeBase(y.year, a.key, a.slug);
    seen.add(base); write(base, view(a));
    badges.push({ ...a, year: y.year, fixed: y.fixed, base, href: a.rankingUrl });
  }
  for (const id of issued) {
    const parts = id.split("/"), year = /^\d{4}$/.test(parts[0]) ? Number(parts.shift()) : 2026;
    const slug = parts.pop(), key = parts.join("/"), base = badgeBase(year, key, slug);
    if (seen.has(base)) continue;
    const name = P[slug]?.name || "BeVerified";
    write(base, { award: "Reviewed on BeVerified", ranking: "Independent KYC and AML reviews", short: "Reviews", year, mrz: `REV<<${mrz(name)}<<<<<<<<<<<<<<<<<<<<<<<<`, label: `${name} is reviewed on BeVerified`, expired: true });
  }
  const groups = [];
  for (const b of badges) { const k = `${b.year}/${b.key}`; let g = groups.find((x) => x.key === k); if (!g) groups.push((g = { key: k, year: b.year, title: b.ranking, items: [] })); g.items.push(b); }
  groups.forEach((g) => g.items.sort((x, y) => x.rank - y.rank));
  return { year: cfg.year, years: years.map((y) => ({ year: y.year, fixed: y.fixed, fixedOn: y.fixedOn })), files, badges, groups, held, sizes: Object.keys(SIZES) };
}
