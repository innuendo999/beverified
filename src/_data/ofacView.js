// View for /publications/ofac-sanctions-lists/ (owner approved the refresh on 2026-12-10).
// Reads src/_data/ofacLists.yml (lists, programmes, jurisdictions, penalties, changes) and picks enforcement cards
// from enforcement.yml. Every count shown on the page is derived here; nothing is typed twice.
import fs from "node:fs";
import yaml from "js-yaml";
import { loadEnforcement, pickCases, day } from "../_lib/article-cases.js";

const PROGRAM_BASE = "https://ofac.treasury.gov/sanctions-programs-and-country-information/";
const iso = (x) => (x instanceof Date ? x.toISOString().slice(0, 10) : String(x));
const usd = (n) => "$" + Number(n).toLocaleString("en-US");
const usdShort = (n) => (n >= 1e9 ? `$${(n / 1e9).toFixed(2)} billion` : `$${(n / 1e6).toFixed(1)} million`);

// Enforcement cards: list and ownership failures, picked by id and pin (the screening guide covers the process cases).
const CASE_PICKS = [
  ["ofac-2025-12-16-exodus", "p. 3", "Sanctioned jurisdictions", "screen users"],
  ["ofac-2026-03-17-tradestation", "p. 4", "List updates"],
  ["ofac-2026-10-13-bank-of-america", "p. 4", "List updates"],
  ["ofac-2025-06-12-gva-capital", "p. 4", "50 Percent Rule"],
  ["ofac-2025-12-02-ipi-partners", "p. 3", "Ownership checks"],
];

export default function () {
  const d = yaml.load(fs.readFileSync(new URL("./ofacLists.yml", import.meta.url), "utf8"));
  const byProgram = Object.fromEntries(d.programs.map((p) => [p.slug, { ...p, url: PROGRAM_BASE + p.slug }]));
  for (const j of d.jurisdictions) for (const s of j.programs) {
    if (!byProgram[s]) throw new Error(`ofacView: jurisdiction ${j.name} points to unknown programme ${s}`);
  }
  const jurisdictions = d.jurisdictions.map((j) => ({
    ...j,
    kind: j.broad ? "broad" : j.government ? "government" : j.partial ? "partial" : "targeted",
    programs: j.programs.map((s) => byProgram[s]),
  }));
  const max = Math.max(...d.penalties.map((p) => p.total));
  const penalties = d.penalties.map((p) => ({
    ...p, totalLabel: usd(p.total), short: usdShort(p.total), pct: Math.max(1, Math.round((100 * p.total) / max)),
    asOfLabel: p.as_of ? day(iso(p.as_of)) : "",
  }));
  const ed = loadEnforcement(new URL("./", import.meta.url));
  return {
    checked: iso(d.checked), checkedLabel: day(iso(d.checked)), sources: d.sources,
    lists: d.lists, nonSdnCount: d.lists.filter((l) => l.file === "consolidated").length,
    programs: d.programs.map((p) => byProgram[p.slug]),
    programCount: d.programs.length,
    countryPrograms: d.programs.filter((p) => p.group === "country").map((p) => byProgram[p.slug]),
    themePrograms: d.programs.filter((p) => p.group === "theme").map((p) => byProgram[p.slug]),
    jurisdictions,
    broad: jurisdictions.filter((j) => j.broad).map((j) => j.name),
    government: jurisdictions.filter((j) => j.government).map((j) => j.name),
    faq10Updated: day(iso(d.sources.faq10.updated)),
    penalties, latestPenalty: penalties[penalties.length - 1],
    records: { ...d.records, effectiveLabel: day(iso(d.records.effective)) },
    changes: d.changes.map((c) => ({ ...c, iso: iso(c.date), label: day(iso(c.date)) })),
    cases: pickCases(ed, CASE_PICKS, "ofacView"),
    enforcementChecked: ed.enf.checked ? day(String(ed.enf.checked)) : "",
  };
}
