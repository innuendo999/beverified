// Scores the eKYC ranking on eKYC 1.0 (docs/scoring-ekyc.md) from fields in the provider records.
// node scripts/rescore-ekyc.mjs             -> reports/rescore-ekyc-1.0.csv + summary (records unchanged)
// node scripts/rescore-ekyc.mjs sumsub ...  -> only these slugs, prints the breakdown
// node scripts/rescore-ekyc.mjs --write     -> adds a generated category_scores.e-kyc block to each ranked record
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { pricing, HOLD, grade } from "./rescore.mjs";
import { fraudIdv } from "./rescore-idv.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "e-kyc";
const TODAY = new Date(process.env.EKYC_TODAY || new Date().toISOString().slice(0, 10));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const half = (x) => Math.round(x * 2) / 2;
const clamp = (x) => Math.max(1, Math.min(5, x));
// yes and add_on earn points; partial, beta, planned, no and not_disclosed do not (docs/scoring-ekyc.md).
const counts = (c) => c && ["yes", "add_on"].includes(c.status);
const yes = (c) => c && c.status === "yes";
const cap = (d, k) => (d.capabilities || {})[k];
const confirmed = (d) => (d.certifications || []).filter((c) => c.status === "confirmed");
// Providers with the eKYC 1.0 data collected (scripts/ekyc-data/batch-1.json); others are listed as pending.
const DATA_KEYS = ["eid", "qes", "subprocessors", "biometric_engine", "status_page"];

export const RUBRIC = [
  ["routes", "Accepted routes", 25],
  ["assurance", "Assurance and oversight", 25],
  ["cdd", "CDD file and lifecycle", 20],
  ["fraud", "Fraud defense", 15],
  ["integration", "Integration and operations", 10],
  ["pricing", "Pricing transparency", 5],
];

function routes(d) {
  const eid = cap(d, "eid");
  const parts = [
    [counts(eid) ? 1.5 : 0, counts(eid) && `eID (${(eid.schemes || []).length || "schemes not listed"}${eid.schemes?.length ? " schemes" : ""})`],
    [counts(eid) && (["live", "pilot"].includes(eid.wallet) || (eid.schemes || []).length >= 3) ? 0.5 : 0,
      counts(eid) && (["live", "pilot"].includes(eid.wallet) ? `EUDI Wallet ${eid.wallet}` : (eid.schemes || []).length >= 3 ? "three or more eID schemes" : null)],
    [counts(cap(d, "nfc")) ? 1 : 0, counts(cap(d, "nfc")) && "NFC"],
    [counts(cap(d, "video_ident")) ? 0.5 : 0, counts(cap(d, "video_ident")) && "agent video"],
    [counts(cap(d, "qes")) ? 0.5 : 0, counts(cap(d, "qes")) && "QES"],
  ];
  const pts = parts.reduce((a, [p]) => a + p, 0);
  return [clamp(pts + 1), parts.map(([, l]) => l).filter(Boolean).join(", ") || "none found", "vendor"];
}

// Only certificates we opened (status confirmed). One point per scheme, matched on the certificate name.
const SCHEMES = [["QTSP on the EU Trusted List", /qualified trust service provider|QTSP/i], ["UK DVS", /DIATF|DVSTF|Digital Verification Serv|UK DVS/i],
  ["ANSSI PVID", /PVID/], ["ISO/IEC TS 29003", /29003/]];
function assurance(d) {
  const c = confirmed(d); let pts = 0; const why = [];
  if (c.some((x) => /119 ?461/.test(x.name))) { pts += 1.5; why.push("ETSI TS 119 461 confirmed"); }
  const sch = SCHEMES.filter(([, re]) => c.some((x) => re.test(x.name))).map(([l]) => l);
  if (sch.length) { pts += 1 + (sch.length > 1 ? 0.5 : 0); why.push(`on a register: ${sch.join(", ")}`); }
  if (c.some((x) => /27001|SOC 2 Type (2|II)/i.test(x.name))) { pts += 1; why.push("ISO 27001 or SOC 2 Type 2 confirmed"); }
  if (yes(cap(d, "subprocessors")) && yes(cap(d, "biometric_engine"))) { pts += 0.5; why.push("public subprocessor list and own or named face engine"); }
  if (yes(cap(d, "status_page"))) { pts += 0.5; why.push("public status page"); }
  const recent = INCIDENTS.filter((x) => x.slug === d.slug && x.counted !== false && (TODAY - new Date(x.date)) / 864e5 <= 730);
  pts -= recent.length; recent.forEach((x) => why.push(`incident ${x.date}`));
  return [clamp(half(pts + 1)), why.join(", ") || "no public evidence", c.length ? "independent" : "vendor"];
}

function cdd(d) {
  const items = [[["sanctions_pep"], "sanctions and PEP screening"], [["risk_scoring"], "customer risk scoring"], [["proof_of_address"], "proof of address"],
    [["ongoing_monitoring", "reverification"], "ongoing monitoring or re-KYC"], [["audit_trail"], "exportable audit trail"]];
  if (!items.some(([ks]) => ks.some((k) => cap(d, k)))) return [null, "no CDD data"];
  const got = items.filter(([ks]) => ks.some((k) => counts(cap(d, k)))).map(([, l]) => l);
  return [clamp(got.length + 1), got.join(", ") || "none of the five", "vendor"];
}

function fraud(d) {
  let [s, why, ev] = fraudIdv(d);
  if (s == null) return [null, why];
  if (counts(cap(d, "doc_forensics"))) { s += 0.5; why += ", document fraud checks"; }
  return [clamp(s), why, ev];
}

function integration(d) {
  const i = d.integration;
  if (!i) return [null, "integration missing"];
  const sdks = ["sdk_web", "sdk_ios", "sdk_android"].filter((k) => yes(i[k])).length;
  const mr = cap(d, "manual_review"); const human = counts(mr) && mr.hours;
  const dep = cap(d, "deployment")?.status;
  const res = yes(cap(d, "data_residency")) || ["on_prem", "cloud_and_on_prem"].includes(dep);
  const pts = (yes(i.sandbox) ? 1.5 : 0) + (yes(i.docs_public) ? 1 : 0) + (sdks === 3 ? 1 : sdks ? 0.5 : 0) + (human ? 1 : 0) + (res ? 1 : 0);
  const got = [yes(i.sandbox) && "self-serve sandbox or trial", yes(i.docs_public) && "public API docs", sdks === 3 ? "web, iOS and Android SDKs" : sdks ? `${sdks} of 3 SDKs` : null,
    human && `human review (${mr.hours})`, res && "data residency or on-premises"].filter(Boolean);
  return [clamp(pts + 1), got.join(", ") || "none found", "vendor"];
}

const FN = { routes, assurance, cdd, fraud, integration, pricing: (d) => pricing(d) };

export function eligibility(d) {
  const why = [];
  if (d.status && d.status !== "published") why.push("no published review");
  if (d.methodology !== "v3.1" || HOLD[d.slug]) why.push("not scored on v3.1");
  if (!counts(cap(d, "identity_verification"))) why.push("no remote identity verification");
  if (!["eid", "nfc", "video_ident"].some((k) => counts(cap(d, k)))) why.push("no route beyond document and selfie (eID, NFC or agent video)");
  return { ok: !why.length, why };
}

export function scoreEkyc(d) {
  const rows = RUBRIC.map(([key, name, weight]) => {
    const [s, note, evidence] = FN[key](d);
    return { key, criterion: name, weight, score: s == null ? null : half(s), note, evidence: s == null ? null : evidence };
  });
  const scored = rows.filter((r) => r.score != null);
  const w = scored.reduce((a, r) => a + r.weight, 0);
  const total = w ? Math.round((scored.reduce((a, r) => a + r.weight * r.score, 0) / w) * 10) / 10 : null;
  return { rows, total, coverage: w };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const rank = (yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8"))[KEY]?.providers || []).map((p) => p.slug);
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".yml"))) {
    const file = path.join(dir, f);
    const text = fs.readFileSync(file, "utf8");
    const d = yaml.load(text);
    if (only.length && !only.includes(d.slug)) continue;
    const complete = DATA_KEYS.every((k) => cap(d, k));
    if (!complete && !rank.includes(d.slug)) continue;
    const el = eligibility(d);
    const r = scoreEkyc(d);
    rows.push({ d, file, text, el, r, complete, oldRank: rank.indexOf(d.slug) + 1 || "" });
    if (only.length) {
      console.log(`\n${d.name}: overall ${d.score}, eKYC ${r.total} (scored weight ${r.coverage}%)${el.ok ? "" : ` NOT ELIGIBLE: ${el.why.join("; ")}`}`);
      for (const x of r.rows) console.log(`  ${x.criterion.padEnd(28)} ${String(x.weight).padStart(3)}%  ${x.score ?? "n/d"}  ${x.note}`);
    }
  }
  const ranked = rows.filter((x) => x.el.ok && x.complete && x.r.total != null)
    .sort((a, b) => b.r.total - a.r.total || (a.oldRank || 99) - (b.oldRank || 99) || a.d.name.localeCompare(b.d.name));
  ranked.forEach((x, i) => (x.newRank = i + 1));
  const head = ["slug", "name", "eligible", "data_complete", "old_rank", "new_rank", "overall_score", "ekyc_score", "ekyc_grade", "weight_scored", ...RUBRIC.map((r) => r[0]), "not_eligible_because", "notes"];
  const out = [head];
  for (const x of [...ranked, ...rows.filter((x) => !ranked.includes(x))]) {
    const by = Object.fromEntries(x.r.rows.map((r) => [r.key, r]));
    out.push([x.d.slug, x.d.name, x.el.ok ? "yes" : "no", x.complete ? "yes" : "no", x.oldRank, x.newRank || "", x.d.score, x.r.total ?? "", x.r.total != null ? grade(x.r.total) : "", x.r.coverage,
      ...RUBRIC.map(([k]) => by[k].score ?? ""), x.el.why.join("; "), x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")]);
  }
  if (!only.length) {
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-ekyc-1.0.csv"), csv);
    console.log("rank  provider            overall  eKYC  was  " + RUBRIC.map(([k]) => k).join(" "));
    for (const x of ranked) console.log(`${String(x.newRank).padStart(4)}  ${x.d.name.padEnd(18)} ${String(x.d.score).padStart(7)}  ${x.r.total.toFixed(1)}  #${x.oldRank || "-"}  ${x.r.rows.map((r) => r.score ?? "-").join(" ")}`);
    const out2 = rows.filter((x) => !ranked.includes(x)).map((x) => `${x.d.slug} (${x.complete ? x.el.why.join("; ") : "eKYC data missing"})`);
    console.log(`\nnot ranked (${out2.length}): ${out2.join(", ")}`);
    console.log("report: reports/rescore-ekyc-1.0.csv");
  }
  if (process.argv.includes("--write")) {
    for (const x of rows) {
      let t = hoistHeader(x.text).replace(/\n# eKYC score: generated by scripts\/rescore-ekyc\.mjs[\s\S]*?# end eKYC score\n/, "\n");
      // Keep the shared category_scores header outside the IDV writer's markers, so a later IDV --write
      // (which deletes everything between its markers) cannot take the header and orphan this block.
      t = t.replace(/\n(# IDV score: generated by scripts\/rescore-idv\.mjs, do not edit)\ncategory_scores:\n/, "\ncategory_scores:\n$1\n");
      if (ranked.includes(x)) {
        const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
        if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
          throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
        const block = [`# eKYC score: generated by scripts/rescore-ekyc.mjs, do not edit`, ...head, `  ${KEY}:`,
          `    score: ${x.r.total.toFixed(1)}`, `    grade: ${grade(x.r.total)}`, `    methodology: ekyc-1.0`, `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    breakdown:`,
          ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score ?? "null"}`,
            `      note: ${JSON.stringify(r.note)}`, `      evidence: ${r.evidence ?? "null"}`]), `# end eKYC score`].join("\n");
        t = t.replace(/\n*$/, "\n") + block + "\n";
        if (yaml.load(t).category_scores?.[KEY]?.score !== +x.r.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      }
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log("wrote category_scores." + KEY);
  }
}
