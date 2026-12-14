// View for /guide/fatf-travel-rule/ (Travel Rule status by jurisdiction). Joins the FATF Annex A transcription
// (fatfAnnexA2026.yml, the jurisdictions' own answers, July 2026) with the rows we read against the legal text
// (travelRuleJurisdictions.yml, also behind the recap). Every figure is derived here; nothing is typed twice.
import fs from "node:fs";
import yaml from "js-yaml";

const read = (f) => yaml.load(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
const iso = (x) => (x instanceof Date ? x.toISOString().slice(0, 10) : String(x));
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (x) => { const [y, m, d] = iso(x).split("-"); return `${Number(d)} ${MON[Number(m) - 1]} ${y}`; };

// Annex A name -> code of a row in travelRuleJurisdictions.yml. EU member states share the EU row.
const NAME_TO_CODE = {
  "Australia": "AU", "Canada": "CA", "Hong Kong, China": "HK", "Japan": "JP", "Republic of Korea": "KR",
  "Singapore": "SG", "Switzerland": "CH", "United Arab Emirates": "AE", "United Kingdom": "UK", "United States": "US",
};
const EU = ["Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark", "Estonia", "Finland", "France",
  "Germany", "Greece", "Hungary", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Netherlands", "Poland",
  "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden"];
const DISPLAY = { "Virgin Islands (British)": "British Virgin Islands", "Russian Federation*": "Russian Federation" };
const LAW_LABEL = { "Yes": "Law in place", "In progress": "In progress", "No": "No law", "N/A": "VASPs prohibited" };

export default function () {
  const t = read("./travelRuleJurisdictions.yml");
  const a = read("./fatfAnnexA2026.yml");
  const byCode = Object.fromEntries(t.jurisdictions.map((j) => [j.code, j]));
  const col = (r, k) => r[a.columns.indexOf(k)];
  for (const [name, code] of Object.entries(NAME_TO_CODE)) {
    if (!byCode[code]) throw new Error(`fatfTravelRuleView: no row ${code} for ${name}`);
    if (!a.rows.some((r) => col(r, "jurisdiction") === name)) throw new Error(`fatfTravelRuleView: ${name} not in Annex A`);
  }
  const detail = (j) => {
    const checked = j.basics_checked || t.checked;
    return {
      threshold: j.threshold, since: day(j.since), sinceNote: j.since_note || "", regulator: j.regulator,
      law: j.law, url: j.url, checked: day(checked), checkedIso: iso(checked), anchor: j.anchor,
    };
  };
  const rows = a.rows.map((r) => {
    const name = col(r, "jurisdiction");
    const tr = col(r, "travel_rule");
    const isEu = EU.includes(name);
    const code = NAME_TO_CODE[name] || (isEu ? "EU" : null);
    return {
      name: DISPLAY[name] || name,
      eu: isEu,
      law: tr, lawLabel: LAW_LABEL[tr] || tr,
      lawKind: tr === "Yes" ? "yes" : tr === "In progress" ? "progress" : tr === "N/A" ? "banned" : "no",
      action: col(r, "enforcement"), r15: col(r, "r15"),
      d: code ? detail(byCode[code]) : null,
    };
  });
  const count = (f) => rows.filter(f).length;
  const lawYes = rows.filter((r) => r.law === "Yes");
  const stats = {
    total: rows.length,
    yes: lawYes.length,
    progress: count((r) => r.law === "In progress"),
    noLaw: count((r) => r.law === "No"),
    banned: count((r) => r.law === "N/A"),
    yesNoAction: lawYes.filter((r) => r.action !== "Yes").length,
    detailed: count((r) => r.d),
    euMembers: count((r) => r.eu),
    ownRows: t.jurisdictions.length,
  };
  const freshest = t.jurisdictions.map((j) => iso(j.basics_checked || t.checked)).sort().pop();
  return {
    rows, stats,
    annex: { ...a.source, published: day(a.source.published), checked: day(a.checked) },
    dataChecked: day(t.checked), basicsChecked: day(freshest),
    noThreshold: t.jurisdictions.filter((j) => j.group === "none").map((j) => j.name),
    below: t.jurisdictions.filter((j) => j.group === "below").map((j) => `${j.name} (${j.threshold})`),
  };
}
