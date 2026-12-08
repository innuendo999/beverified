// Badge URLs stay stable: every award of every year (fixed or live) must be in src/_data/awardsIssued.json
// (run node scripts/awards-register.mjs, or scripts/awards-fix.mjs when a year is fixed). Spec docs/award-badges.md.
import fs from "node:fs";
import { awardYears } from "../../src/_lib/awards.js";
const issued = JSON.parse(fs.readFileSync(new URL("../../src/_data/awardsIssued.json", import.meta.url), "utf8"));
const { years, held } = awardYears();
let missing = 0, n = 0;
for (const y of years) for (const a of y.awards) {
  n++;
  const id = y.year === 2026 ? a.id : `${y.year}/${a.id}`;
  if (!issued.includes(id)) { missing++; console.log(`awards: ${id} not registered (run node scripts/awards-register.mjs)`); }
}
held.forEach((h) => console.log(`awards: held ${h.id}: ${h.why}`));
console.log(`awards: ${years.map((y) => `${y.year} ${y.fixed ? "fixed" : "live"} ${y.awards.length}`).join(", ")}; ${n} total, ${missing} issue(s)`);
process.exit(missing ? 1 : 0);
