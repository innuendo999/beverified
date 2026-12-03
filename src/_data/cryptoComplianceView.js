// View of src/_data/cryptoCompliance.yml for /guide/crypto-exchange-compliance-checklist/
// (owner, 2026-12-03: evergreen guide, facts re-checked monthly). Timeline states ("In force" / "From <date>")
// are worked out at build time, so a date that passes flips on the next build without a text edit.
import fs from "node:fs";
import yaml from "js-yaml";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const monthLabel = (s) => {
  const [y, m] = iso(s).split("-").map(Number);
  return m ? `${MONTHS[m - 1]} ${y}` : String(y);
};
const dayLabel = (s) => {
  const [y, m, d] = iso(s).split("-").map(Number);
  if (!m) return String(y);
  return d ? `${d} ${LONG[m - 1]} ${y}` : `${LONG[m - 1]} ${y}`;
};
// A year-only date counts as in force from 1 January of that year.
const startOf = (s) => {
  const p = iso(s).split("-");
  return new Date(Date.UTC(+p[0], p[1] ? +p[1] - 1 : 0, p[2] ? +p[2] : 1));
};

// Section keys used by checklist items → heading ids in the guide (markdown-it-anchor slugs).
const SECTIONS = {
  us: "united-states-register-run-a-program-report",
  "us-sanctions": "united-states-sanctions-screening-and-geoblocking",
  "eu-mica": "european-union-mica-authorisation-capital-and-conduct",
  "eu-aml": "european-union-aml-travel-rule-and-self-hosted-wallets",
  stablecoins: "stablecoins-genius-act-and-mica",
  tax: "tax-reporting-form-1099-da-and-dac8",
};

// Colour families for checklist groups (guide accent style, owner 2026-12-03). Green stays reserved for confirmed checks.
const FAMILIES = [
  { id: "licence", label: "Licence and capital", groups: ["Register", "Capital"] },
  { id: "aml", label: "AML program and reports", groups: ["AML program", "Reporting", "Records"] },
  { id: "sanctions", label: "Sanctions", groups: ["Sanctions"] },
  { id: "travel", label: "Travel Rule", groups: ["Travel Rule"] },
  { id: "conduct", label: "Conduct and trading", groups: ["Conduct", "Trading platform"] },
  { id: "other", label: "Tax and stablecoins", groups: ["Tax", "Stablecoins"] },
];
const familyOf = (g) => (FAMILIES.find((f) => f.groups.includes(g)) || { id: "other" }).id;

export default function () {
  const data = yaml.load(fs.readFileSync(new URL("./cryptoCompliance.yml", import.meta.url), "utf8"));
  const now = new Date();
  const timeline = (data.timeline || []).map((t) => {
    const inForce = startOf(t.date) <= now;
    return { ...t, iso: iso(t.date), label: dayLabel(t.date), inForce, state: inForce ? "In force" : "Coming" };
  }).sort((a, b) => startOf(a.date) - startOf(b.date));
  const cells = (data.checklist || []).concat(data.pending || []);
  const oldest = cells.map((c) => iso(c.checked)).sort()[0];
  return {
    checkedIso: iso(data.checked),
    checkedLabel: dayLabel(data.checked),
    oldestCellMonth: oldest ? monthLabel(oldest) : "",
    tags: data.tags || [],
    tagLabel: Object.fromEntries((data.tags || []).map((t) => [t.id, t.label])),
    checklist: (data.checklist || []).map((c) => ({
      ...c,
      when: c.when || [],
      unless: c.unless || [],
      anchor: SECTIONS[c.section] || "",
      month: monthLabel(c.checked),
      family: familyOf(c.group),
      host: new URL(c.source).hostname.replace(/^www\./, ""),
    })),
    regions: ["US", "EU"].map((r) => ({ id: r, name: r === "US" ? "United States" : "European Union", count: (data.checklist || []).filter((c) => c.region === r).length })),
    timeline,
    upcoming: timeline.filter((t) => !t.inForce),
    nextIso: (timeline.find((t) => !t.inForce) || {}).iso || "",
    families: FAMILIES,
    pending: (data.pending || []).map((p) => ({ ...p, month: monthLabel(p.checked) })),
  };
}
