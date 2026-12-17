// KYB 1.0 scorer (docs/scoring-kyb.md). Dry run by default: prints the order and writes reports/rescore-kyb-1.0.csv.
// --batch <file>: overlay a scripts/kyb-data batch on the records before scoring (records stay unchanged).
// --write: adds a generated category_scores.kyb block to each ranked record and removes it from the rest.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { grade } from "./rescore.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const batchPath = args.includes("--batch") ? args[args.indexOf("--batch") + 1] : null;
const TODAY = "2026-12-16";
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];

const clamp = (x) => Math.max(1, Math.min(5, x));
const cap = (d, k) => (d.capabilities || {})[k];
// yes = 1, add_on = 0.5, everything else (partial, no, not_disclosed) = 0
const val = (c) => (!c ? 0 : c.status === "yes" ? 1 : c.status === "add_on" ? 0.5 : 0);
const certs = (d) => d.certifications || [];
const confirmed = (c) => c.status === "confirmed" || !!c.seen_under_nda;
const sum = (list) => {
  const got = list.filter(([w]) => w > 0);
  return [got.reduce((a, [w]) => a + w, 0), got.map(([w, l]) => `${l} (+${w})`).join(", ") || "none found"];
};

// Not generally available on the check date (rule 2), with the reason shown in the report.
// Left out by owner decision, 13 Dec 2026 (docs/scoring-kyb.md section 12).
const NOT_GA = {
  veriff: "KYB sign-up still a Limited Access Program (veriff.com/kyb-signup, 16 Dec 2026), although the Enterprise plan table says Available; owner: out",
  vespia: "merged into Veriff OÜ on 10 Jun 2026, no longer sold; owner: out",
  kychub: "registry verification only as an Enterprise add-on, rule 2; owner: out",
  enigma: "returns officers from state filings, not beneficial owners, rule 3; owner: out",
  kycaid: "owners declared by the applicant, no registry-based UBO identification found, rule 3; owner: out (14 Dec 2026)",
  sardine: "UBO Screening screens owners the customer submits, registry and TIN only through Middesk in the US, rule 3; owner: out (14 Dec 2026)",
};
// Pending owner decision: shown in the report, still scored.
const PENDING = {
  infobelpro: "company data vendor (spec sections 2 and 12 item 3 leave data vendors unscored), though it meets rules 2 and 3; owner to decide (15 Dec 2026)",
};

export const RUBRIC = [
  ["registry", "Registry verification", 25],
  ["ownership", "Ownership and people", 25],
  ["screening", "Screening and risk", 15],
  ["monitoring", "Ongoing monitoring", 15],
  ["integration", "Integration and case handling", 10],
  ["pricing", "Pricing transparency", 5],
  ["security", "Security assurance", 5],
];

function marketPoints(d) {
  const m = cap(d, "kyb_markets");
  if (!m || !["yes", "partial"].includes(m.status)) return [0, "no named market"];
  const parts = [];
  let p = 0;
  for (const x of m.markets || []) {
    const half = x.via === "direct" ? 1 : 0.5;
    let w = 0;
    if (x.market === "US" || x.market === "GB") w = 1;
    else if (/^EU-(\d+)$/.test(x.market)) { const n = +x.market.slice(3); w = n >= 27 ? 1 : n >= 10 ? 0.5 : 0; }
    if (w) { p += w * half; parts.push(`${x.market} ${x.via} (+${w * half})`); }
  }
  return [p, parts.join(", ") || "no tracked market"];
}

function registry(d) {
  const [mp, mwhy] = marketPoints(d);
  const [p, why] = sum([
    [mp, `markets: ${mwhy}`],
    [val(cap(d, "kyb_tin_match")) * 0.5, "IRS TIN match"],
    [val(cap(d, "kyb_registry_docs")) * 0.5, "official extracts retrieved"],
    [val(cap(d, "kyb_coverage_list")) * 0.5, "published coverage list"],
  ]);
  return [clamp(1 + p), why];
}

export function padLevel(d) {
  return Math.max(0, ...certs(d).filter((c) => confirmed(c) && /30107/.test(c.name))
    .map((c) => +(((c.name + " " + (c.what || "")).match(/Level\s*(\d)/i) || [])[1] || 1)));
}

function ownership(d) {
  const kyc = val(cap(d, "kyb_ubo_kyc"));
  const [p, why] = sum([
    [val(cap(d, "kyb_ubo_layers")), "multi-layer ownership"],
    [val(cap(d, "kyb_control_persons")) * 0.5, "control persons"],
    [val(cap(d, "kyb_bo_register")) * 0.5, "BO or PSC register lookup"],
    [val(cap(d, "kyb_discrepancy")) * 0.5, "discrepancy report support"],
    [kyc, "KYC on owners and directors"],
    [kyc && padLevel(d) >= 2 ? 0.5 : 0, "with confirmed PAD Level 2+"],
  ]);
  return [clamp(1 + p), why];
}

function screening(d) {
  const [p, why] = sum([
    [val(cap(d, "kyb_entity_screening")), "entity and people screening"],
    [val(cap(d, "kyb_ownership_sanctions")), "ownership-based sanctions"],
    [val(cap(d, "adverse_media")) * 0.5, "adverse media"],
    [val(cap(d, "risk_scoring")) * 0.5, "business risk score"],
    [val(cap(d, "kyb_industry_class")) * 0.5, "industry classification"],
    [val(cap(d, "kyb_website_check")) * 0.5, "website check"],
  ]);
  return [clamp(1 + p), why];
}

function monitoring(d) {
  const [p, why] = sum([
    [val(cap(d, "kyb_monitoring")) * 1.5, "registry change alerts"],
    [val(cap(d, "kyb_ownership_monitoring")), "director and ownership change alerts"],
    [val(cap(d, "ongoing_monitoring")), "ongoing re-screening"],
    [val(cap(d, "kyb_webhooks")) * 0.5, "webhooks"],
  ]);
  return [clamp(1 + p), why];
}

function integration(d) {
  const i = d.integration || {};
  const v = (x) => (x && (x === true || x.status === "yes" || x.value === true) ? 1 : x?.status === "add_on" ? 0.5 : 0);
  const [p, why] = sum([
    [val(cap(d, "kyb_documents")), "company document parsing"],
    [val(cap(d, "audit_trail")), "case management with audit trail"],
    [val(cap(d, "kyb_applicant_flow")) * 0.5, "hosted business form"],
    [v(i.sandbox), "self-serve sandbox"],
    [v(i.sdk_web) && v(i.sdk_ios) && v(i.sdk_android) ? 0.5 : 0, "web, iOS and Android SDKs"],
  ]);
  return [clamp(1 + p), why];
}

function pricing(d) {
  const c = cap(d, "kyb_pricing");
  if (c?.status === "yes") return [c.minimums_stated ? 5 : 4, `published KYB price${c.minimums_stated ? " with minimums" : ""}`];
  if (c?.status === "partial") return [3, "price for one product or market only"];
  return [2, "quote only"];
}

function incidentHit(d) {
  const since = new Date(TODAY); since.setDate(since.getDate() - 730);
  return INCIDENTS.some((i) => i.slug === d.slug && i.counted !== false && /breach|security|exposure/.test(i.type || "") && new Date(i.date) >= since);
}

function security(d) {
  const sec = certs(d).filter((c) => /27001|SOC ?2 Type (2|II)/i.test(c.name));
  const conf = sec.some(confirmed);
  const [p, why] = sum([
    [conf ? 2 : sec.length ? 0.5 : 0, conf ? "ISO/IEC 27001 or SOC 2 Type 2 confirmed" : "security certificate vendor-stated"],
    [val(cap(d, "data_residency")) * 0.5, "data residency choice"],
    [val(cap(d, "subprocessors")) * 0.5, "public subprocessor list"],
  ]);
  const hit = incidentHit(d);
  return [clamp(1 + p - (hit ? 1 : 0)), why + (hit ? "; counted incident in 24 months (-1)" : "")];
}

const FNS = { registry, ownership, screening, monitoring, integration, pricing, security };

export function eligible(d) {
  if (NOT_GA[d.slug]) return [false, NOT_GA[d.slug]];
  if (cap(d, "kyb_registry")?.status !== "yes") return [false, "no registry verification (rule 2)"];
  const u = cap(d, "kyb_ubo")?.status;
  if (u !== "yes" && u !== "add_on") return [false, "no beneficial owner identification (rule 3)"];
  return [true, ""];
}

export function score(d) {
  const breakdown = RUBRIC.map(([k, name, w]) => { const [s, why] = FNS[k](d); return { key: k, name, weight: w, score: s, why }; });
  const unrounded = breakdown.reduce((a, b) => a + (b.score * b.weight) / 100, 0);
  return { unrounded, score: Math.round(unrounded * 10) / 10, breakdown };
}

// ---- run ----
const dir = path.join(root, "src/_data/providers");
const batch = batchPath ? JSON.parse(fs.readFileSync(path.resolve(batchPath), "utf8")) : {};
const rows = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".yml"))) {
  const slug = f.replace(/\.yml$/, "");
  const d = yaml.load(fs.readFileSync(path.join(dir, f), "utf8"));
  d.slug = d.slug || slug;
  const over = batch[slug];
  if (over?.capabilities) d.capabilities = { ...(d.capabilities || {}), ...over.capabilities };
  if (!cap(d, "kyb_registry") && !over) continue;
  const [ok, reason] = eligible(d);
  rows.push({ file: path.join(dir, f), text: fs.readFileSync(path.join(dir, f), "utf8"), slug, name: d.name, ok, reason, batched: !!over || !!cap(d, "kyb_markets"), ...(ok ? score(d) : {}) });
}
// Ties: unrounded score (to 3 decimals, so float noise cannot decide), then the ownership criterion, then the old order in rankings.yml.
const r3 = (x) => Math.round(x * 1000);
const oldOrder = (yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8")).kyb?.providers || []).map((r) => r.slug);
const oldPos = (r) => { const i = oldOrder.indexOf(r.slug); return i < 0 ? 999 : i; };
const ranked = rows.filter((r) => r.ok).sort((a, b) => r3(b.unrounded) - r3(a.unrounded)
  || b.breakdown[1].score - a.breakdown[1].score || oldPos(a) - oldPos(b));
const out = ranked.map((r, i) => [i + 1, r.slug, r.score, r.unrounded.toFixed(3), r.batched ? "data pass" : "old keys only", ...r.breakdown.map((b) => b.score)].join(","));
const head = ["rank", "slug", "kyb_score", "unrounded", "data", ...RUBRIC.map(([k]) => k)].join(",");
fs.mkdirSync(path.join(root, "reports"), { recursive: true });
fs.writeFileSync(path.join(root, "reports/rescore-kyb-1.0.csv"), [head, ...out].join("\n") + "\n");
console.log(head); out.forEach((l) => console.log(l));
Object.entries(PENDING).forEach(([k, v]) => console.log(`\nPending: ${k}: ${v}`));
console.log("\nNot eligible:");
rows.filter((r) => !r.ok).forEach((r) => console.log(`  ${r.slug}: ${r.reason}`));
if (args.includes("--why")) for (const r of ranked) { console.log(`\n${r.slug} ${r.score}`); r.breakdown.forEach((b) => console.log(`  ${b.name} ${b.score}: ${b.why}`)); }

if (args.includes("--write")) {
  const KEY = "kyb";
  const onlyWrite = args.filter((a) => !a.startsWith("--") && a !== batchPath); // slugs after the flags: write only these records
  const re = /\n# KYB score: generated by scripts\/rescore-kyb\.mjs[\s\S]*?# end KYB score\n/;
  const files = fs.readdirSync(dir).filter((x) => x.endsWith(".yml")).map((f) => path.join(dir, f));
  const byFile = new Map(ranked.map((r) => [r.file, r]));
  for (const file of files) {
    const orig = fs.readFileSync(file, "utf8");
    if (onlyWrite.length && !onlyWrite.includes(path.basename(file, ".yml"))) continue;
    // Keep a category_scores header that sits inside the generated block outside it, so other scores below it survive the removal.
    let t = orig.replace(/\n# KYB score: generated by scripts\/rescore-kyb\.mjs, do not edit\ncategory_scores:\n/, "\ncategory_scores:\n# KYB score: generated by scripts/rescore-kyb.mjs, do not edit\n").replace(re, "\n");
    if (/\ncategory_scores:\n(?![ #])/.test(t + "x")) t = t.replace(/\ncategory_scores:\n(?=[^ #]|$)/, "\n");
    const r = byFile.get(file);
    if (r) {
      const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
      if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
        throw new Error(`${r.slug}: category_scores is not the last key; move it to the end first`);
      const block = ["# KYB score: generated by scripts/rescore-kyb.mjs, do not edit", ...head, `  ${KEY}:`,
        `    score: ${r.score.toFixed(1)}`, `    unrounded: ${r.unrounded.toFixed(3)}`, `    grade: ${grade(r.score)}`, "    methodology: kyb-1.0", `    scored: '${TODAY}'`, "    breakdown:",
        ...r.breakdown.flatMap((b) => [`    - criterion: ${JSON.stringify(b.name)}`, `      weight: ${b.weight}`, `      score: ${b.score}`, `      note: ${JSON.stringify(b.why)}`]),
        "# end KYB score"].join("\n");
      t = t.replace(/\n*$/, "\n") + block + "\n";
      if (yaml.load(t).category_scores?.[KEY]?.score !== +r.score.toFixed(1)) throw new Error(`${r.slug}: block not readable`);
    }
    if (t !== orig) fs.writeFileSync(file, t);
  }
  console.log(`wrote category_scores.${KEY} for ${onlyWrite.length ? onlyWrite.join(", ") : ranked.length + " records"}`);
}
