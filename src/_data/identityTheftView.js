// View of src/_data/identityTheftCases.yml for /publications/identity-theft-cases/ (owner, 2026-12-16: evergreen article).
// Counts, chart widths and labels are derived here; nothing is typed twice.
import fs from "node:fs";
import yaml from "js-yaml";

const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const day = (s) => { const [y, m, d] = iso(s).split("-").map(Number); return `${d} ${LONG[m - 1]} ${y}`; };
const short = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)} million` : n.toLocaleString("en-US"));

export default function () {
  const d = yaml.load(fs.readFileSync(new URL("./identityTheftCases.yml", import.meta.url), "utf8"));
  const counted = d.cases.filter((c) => c.people_n).sort((a, b) => b.people_n - a.people_n);
  const max = counted[0].people_n;
  return {
    checkedIso: iso(d.checked),
    checkedLabel: day(d.checked),
    total: d.cases.length,
    openCount: d.cases.filter((c) => c.open).length,
    groups: [
      { id: "prosecuted", label: "Criminal cases", items: d.cases.filter((c) => c.kind === "prosecuted") },
      { id: "breach", label: "Data breaches and leaks", items: d.cases.filter((c) => c.kind === "breach") },
    ],
    chart: counted.map((c) => ({ name: c.name, year: c.year, label: short(c.people_n), claim: c.claim || "", pct: Math.max(0.5, +((100 * c.people_n) / max).toFixed(1)) })),
    updates: d.updates.map((u) => ({ ...u, iso: iso(u.date), anchor: d.cases.find((c) => c.id === u.id).anchor, label: u.label || day(u.date) })),
    checks: d.checks,
  };
}
