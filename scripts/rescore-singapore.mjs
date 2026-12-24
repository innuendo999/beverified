// Scores the Singapore ranking on Singapore 1.0 (docs/scoring-singapore.md).
// Inputs: the record's singapore{} block (route, corporate, sg_entity, sg_hosting, mas_client) plus
// certifications[], capabilities{}, integration{} and pricing.items already in the record.
// node scripts/rescore-singapore.mjs          -> reports/rescore-singapore-1.0.csv + summary (records unchanged)
// node scripts/rescore-singapore.mjs sumsub   -> breakdown for these slugs
// node scripts/rescore-singapore.mjs --write  -> adds a generated category_scores.singapore block to each scored record
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { grade } from "./rescore.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith("--"));
const WRITE = args.includes("--write");
const KEY = "singapore";
const clamp = (x) => Math.max(0, Math.min(5, x));
const counts = (c) => c && ["yes", "add_on"].includes(c.status);
const yes = (c) => c && c.status === "yes";
const cap = (d, k) => (d.capabilities || {})[k];
const confirmed = (d) => (d.certifications || []).filter((c) => c.status === "confirmed");

export const RUBRIC = [
  ["route", "Singpass and Myinfo route", 35],
  ["fallback", "Fallback for non-Myinfo customers", 20],
  ["corporate", "Corporate customers", 10],
  ["outsourcing", "Outsourcing and technology risk fit", 15],
  ["mas", "Proof at MAS-supervised firms", 10],
  ["cdd", "Ongoing CDD", 5],
  ["pricing", "Pricing and integration", 5],
];

const ROUTE = { 5: "in developer docs or API reference as a live check", 4: "dated release saying it is live, approval explained",
  3: "approval stated, early access or by request", 2: "marketing pages only" };

function route(d, s) {
  const r = s.route || {};
  const pts = (r.level || 0) + (r.myinfo_business ? 0.5 : 0);
  return [clamp(pts), [ROUTE[r.level] || "none", r.myinfo_business && "Myinfo business"].filter(Boolean).join(", "), r.level >= 4 ? "vendor-docs" : "vendor"];
}

function fallback(d) {
  const ibeta = confirmed(d).filter((c) => /30107-3/.test(c.name) && /iBeta/i.test(c.name + (c.issuer || "")));
  const lvl = Math.max(0, ...ibeta.map((c) => +(c.name.match(/Level (\d)/)?.[1] || 0)));
  const why = []; let pts = 0;
  if (lvl >= 3) { pts += 2.5; why.push("iBeta Level 3 confirmed"); } else if (lvl >= 2) { pts += 2; why.push("iBeta Level 2 confirmed"); }
  if (counts(cap(d, "nfc"))) { pts += 1.5; why.push("NFC chip reading"); }
  if (counts(cap(d, "doc_forensics"))) { pts += 1; why.push("document authenticity checks"); }
  return [clamp(pts), why.join(", ") || "none found", lvl ? "independent" : "vendor"];
}

function corporate(d, s) {
  const c = s.corporate || {};
  return [clamp(c.level || 0), c.note || "none found", "vendor"];
}

function outsourcing(d, s) {
  const why = []; let pts = 0;
  if (yes(s.sg_entity)) { pts += 1; why.push("Singapore entity or office"); }
  if (yes(s.sg_hosting)) { pts += 1.5; why.push("Singapore data hosting"); }
  if (yes(cap(d, "subprocessors"))) { pts += 1; why.push("public sub-processor list"); }
  if (confirmed(d).some((x) => /27001|SOC 2 Type (2|II)/i.test(x.name))) { pts += 1; why.push("ISO 27001 or SOC 2 confirmed"); }
  if (yes(cap(d, "status_page"))) { pts += 0.5; why.push("public status page"); }
  return [clamp(pts), why.join(", ") || "none found", "vendor"];
}

function mas(d, s) {
  const m = s.mas_client || {};
  return [clamp(m.level || 0), m.note || "none named", m.level ? "independent" : "vendor"];
}

function cdd(d) {
  const why = []; let pts = 0;
  if (yes(cap(d, "risk_scoring"))) { pts += 2; why.push("customer risk scoring"); }
  if (counts(cap(d, "ongoing_monitoring"))) { pts += 2; why.push("ongoing screening"); }
  if (counts(cap(d, "reverification"))) { pts += 1; why.push("re-verification"); }
  return [clamp(pts), why.join(", ") || "none found", "vendor"];
}

function pricing(d) {
  const why = []; let pts = 0; const i = d.integration || {};
  if ((d.pricing?.items || []).some((x) => /\$|€|£|\d/.test(String(x.value || x.price || "")))) { pts += 2; why.push("published entry price"); }
  if (yes(i.sandbox)) { pts += 1.5; why.push("self-serve trial or sandbox"); }
  if (yes(i.docs_public)) { pts += 1.5; why.push("public developer docs"); }
  return [clamp(pts), why.join(", ") || "none found", "vendor"];
}

const FN = { route, fallback, corporate, outsourcing, mas, cdd, pricing };

export function eligibility(d) {
  const why = [];
  if (d.status && d.status !== "published") why.push("no published review");
  if (d.methodology !== "v3.1") why.push("not scored on v3.1");
  if (!d.singapore || !((d.singapore.route?.level || 0) >= 2)) why.push("no Singpass or Myinfo route on the vendor's own site or docs");
  return { ok: !why.length, why };
}

export function scoreSingapore(d) {
  const s = d.singapore || {};
  const rows = RUBRIC.map(([key, name, weight]) => {
    const [score, note, evidence] = FN[key](d, s);
    return { key, criterion: name, weight, score: Math.round(score * 10) / 10, note, evidence };
  });
  const raw = rows.reduce((a, r) => a + r.weight * r.score, 0) / 100;
  return { rows, unrounded: Math.round(raw * 1000) / 1000, total: Math.round(raw * 10) / 10 };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".yml"))) {
    const file = path.join(dir, f), text = fs.readFileSync(file, "utf8"), d = yaml.load(text);
    if (!d.singapore) continue;
    if (only.length && !only.includes(d.slug)) continue;
    const el = eligibility(d), r = scoreSingapore(d);
    rows.push({ d, file, text, el, r });
    if (only.length) {
      console.log(`\n${d.name}: overall ${d.score}, Singapore ${r.total} (${r.unrounded})${el.ok ? "" : ` NOT ELIGIBLE: ${el.why.join("; ")}`}`);
      for (const x of r.rows) console.log(`  ${x.criterion.padEnd(38)} ${String(x.weight).padStart(3)}%  ${x.score}  ${x.note}`);
    }
  }
  // Ties on the shown score: the Singpass route first, then the unrounded score (docs/scoring-singapore.md).
  const ranked = rows.filter((x) => x.el.ok).sort((a, b) => b.r.total - a.r.total || b.r.rows[0].score - a.r.rows[0].score
    || b.r.unrounded - a.r.unrounded || a.d.name.localeCompare(b.d.name));
  ranked.forEach((x, i) => (x.rank = i + 1));
  if (!only.length) {
    const head = ["slug", "name", "eligible", "rank", "overall_score", "singapore_score", "unrounded", "grade", ...RUBRIC.map((r) => r[0]), "not_eligible_because", "notes"];
    const out = [head, ...[...ranked, ...rows.filter((x) => !ranked.includes(x))].map((x) => {
      const by = Object.fromEntries(x.r.rows.map((r) => [r.key, r.score]));
      return [x.d.slug, x.d.name, x.el.ok ? "yes" : "no", x.rank || "", x.d.score, x.r.total, x.r.unrounded, grade(x.r.total),
        ...RUBRIC.map(([k]) => by[k]), x.el.why.join("; "), x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")];
    })];
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-singapore-1.0.csv"), csv);
    console.log("rank  provider        overall  Singapore  " + RUBRIC.map(([k]) => k).join(" "));
    for (const x of ranked) console.log(`${String(x.rank).padStart(4)}  ${x.d.name.padEnd(14)} ${String(x.d.score).padStart(7)}  ${x.r.total.toFixed(1)} (${x.r.unrounded})  ${x.r.rows.map((r) => r.score).join(" ")}`);
  }
  if (WRITE) {
    for (const x of ranked) {
      let t = hoistHeader(x.text).replace(/\n# Singapore score: generated by scripts\/rescore-singapore\.mjs[\s\S]*?# end Singapore score\n/, "\n");
      const block = ["# Singapore score: generated by scripts/rescore-singapore.mjs, do not edit", `  ${KEY}:`, `    score: ${x.r.total.toFixed(1)}`,
        `    unrounded: ${x.r.unrounded}`, `    grade: ${grade(x.r.total)}`, "    methodology: singapore-1.0", "    breakdown:",
        ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score}`,
          `      note: ${JSON.stringify(r.note)}`, `      evidence: ${r.evidence}`]), "# end Singapore score"].join("\n");
      t = t.replace(/\n*$/, "\n") + block + "\n";
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log(`wrote category_scores.${KEY} to ${ranked.length} records`);
  }
}
