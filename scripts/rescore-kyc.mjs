// Scores the KYC ranking on KYC 1.0 (docs/scoring-kyc.md) from fields in the provider records.
// node scripts/rescore-kyc.mjs             -> reports/rescore-kyc-1.0.csv + summary (records unchanged)
// node scripts/rescore-kyc.mjs sumsub ...  -> only these slugs, prints the breakdown
// node scripts/rescore-kyc.mjs --write     -> writes category_scores.kyc to each listed record
// Scored: every provider in rankings.yml `kyc` (all reviewed providers that sell KYC, owner, 17 Dec 2026).
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { grade } from "./rescore.mjs";
import { fraudIdv } from "./rescore-idv.mjs";
import { cheapest } from "./rescore-budget.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "kyc";
const TODAY = new Date(process.env.KYC_TODAY || new Date().toISOString().slice(0, 10));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const half = (x) => Math.round(x * 2) / 2;
const clamp = (x) => Math.max(1, Math.min(5, x));
const counts = (c) => c && ["yes", "add_on"].includes(c.status); // add-on = full points: same contract (section 5)
const cap = (d, k) => (d.capabilities || {})[k];
const EU = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE"];

// Weight rule (section 6.2): retry_flow documented (yes or add_on) at fewer than half of the listed providers
// moves 5 points from "Good customers get through" to "File and audit". main() checks it against the data.
export const RETRY_BELOW_HALF = true;
export const RUBRIC = [
  ["risk", "Risk decision", 25],
  ["customers", "Good customers get through", RETRY_BELOW_HALF ? 10 : 15],
  ["fraud", "Fraud and repeat accounts", 20],
  ["file", "File and audit", RETRY_BELOW_HALF ? 15 : 10],
  ["markets", "Market coverage", 10],
  ["cost", "Cost of a full KYC", 5],
  ["launch", "Launch and pilot", 5],
  ["assurance", "Vendor assurance", 10],
];

// items: [key or null, points, label, value]. With open = true an item without any data counts as met (upper bound).
function add(d, items, open) {
  let p = 0; const why = [], miss = [];
  for (const [key, w, label, ok] of items) {
    const unknown = key && !cap(d, key)?.status;
    if (ok ?? counts(cap(d, key))) { p += w; why.push(`${label} (+${w})`); }
    else if (unknown) { miss.push(key); if (open) p += w; }
  }
  return { score: clamp(1 + p), note: why.join(", ") || "none found", evidence: "vendor", miss };
}

const risk = (d, o) => add(d, [["list_coverage", 0.5, "sanctions lists named"], ["list_updates", 0.5, "list update time"], ["pep_tiers", 0.5, "PEP levels or relatives"],
  ["adverse_media", 0.5, "adverse media"], ["fuzzy_matching", 0.5, "match controls"], ["source_of_funds", 0.5, "source of funds"], ["cdd_questionnaire", 0.5, "customer questions"],
  ["proof_of_address", 0.5, "proof of address"], ["risk_scoring", 1, "risk rules that route"]], o);

function customers(d, o) {
  const m = cap(d, "manual_review");
  return add(d, [["retry_flow", 1.5, "retry in the same session"], ["fallback_route", 1.5, "second route in the same flow"], ["manual_review", 0.5, "human review"],
    [null, 0.5, "review hours published", counts(m) && !!m.hours]], o);
}

function fraud(d, o) {
  const [idv, why] = fraudIdv(d);
  const fs_ = cap(d, "face_search") || d.liveness?.face_search;
  const a = add(d, [[cap(d, "face_search") || !fs_ ? "face_search" : null, 2, "1:N face search", counts(fs_)], ["device_intelligence", 1, "device or IP linking"], ["doc_reuse", 1, "repeat document detection"]], o);
  const base = idv ?? 1;
  return { score: half(0.7 * base + 0.3 * a.score), note: `IDV fraud defense ${base} (${why || "no data"}); repeat accounts ${a.score} (${a.note})`, evidence: "mixed", miss: a.miss };
}

const file = (d, o) => add(d, [["refresh_expiry", 0.5, "new check when the document expires"], ["refresh_risk", 0.5, "new check by risk or time"], ["reverification", 0.5, "re-check of the person"],
  ["case_management", 0.5, "case management"], ["audit_trail", 1, "audit trail"], ["evidence_export", 1, "export of the full file"]], o);

function markets(d, o) {
  const db = cap(d, "db_verification"), m = counts(db) ? (db.markets || []).filter((x) => x.data_source).map((x) => x.market) : [];
  const r = add(d, [["document_list", 1, "documents listed by country"], [null, 1, "UK data source", m.some((x) => ["GB", "UK"].includes(x))], [null, 1, "US data source", m.includes("US")],
    [null, 0.5, "EU data source", m.some((x) => EU.includes(x))], ["nfc", 0.5, "NFC chip reading"]], o);
  if (!db?.status) { r.miss.push("db_verification"); if (o) r.score = clamp(r.score + 2.5); }
  return r;
}

// Full KYC = document, liveness, face match and one sanctions and PEP screen at 1,000 checks a month, minimums included.
// Two vendors publish both prices but sit outside the Budget KYC data: read on their price pages, dates in the record.
const PRICED = {
  ondato: [3, "published range without volumes: €0.50 to €1.40 a check, screening €0.04 to €0.45"],
  blockpass: [3.5, "$1.50 at 1,000 (Corporate: $1.00 check, $0.50 screening, $999 minimum)"],
};
const band = (p) => (p <= 0.75 ? 5 : p <= 1.15 ? 4 : p <= 1.65 ? 3.5 : 3);
function cost(d) {
  if (PRICED[d.slug]) return { score: PRICED[d.slug][0], note: PRICED[d.slug][1], evidence: "vendor", miss: [] };
  const b = d.budget, full = b?.options?.length ? cheapest(d, b, 1000, true) : null;
  if (full) return { score: band(full.usd / 1000), note: `$${(full.usd / 1000).toFixed(2)} a check with screening at 1,000 (${full.plan})`, evidence: "vendor", miss: [] };
  const own = ["core", "partial"].includes(d.pricing?.model?.published) || b?.options?.length;
  return { score: own ? 2.5 : 2, note: own ? "incomplete official price" : "no published price", evidence: "vendor", miss: [] };
}

function launch(d) {
  const i = d.integration || {}, v = (x) => x?.status === "yes";
  const r = add(d, [[null, 1.5, "sandbox or trial", v(i.sandbox)], [null, 1, "public API docs", v(i.docs_public)], [null, 1, "hosted or no-code flow", v(i.no_code)],
    [null, 0.5, "web, iOS and Android SDKs", v(i.sdk_web) && v(i.sdk_ios) && v(i.sdk_android)]]);
  if (!d.integration) r.miss.push("integration");
  return r;
}

const SCHEME = [["UK DVS", /DIATF|DVSTF|Digital Verification Serv|UK DVS/i], ["ETSI TS 119 461", /119 ?461/], ["Kantara IAL2", /800-63|IAL ?2/i]];
function assurance(d, o) {
  const ok = (c) => ["confirmed", "seen_under_nda"].includes(c.status), cs = d.certifications || [], sec = /27001|SOC ?2.*Type ?(2|II)\b/i;
  const sch = SCHEME.filter(([, re]) => cs.some((c) => ok(c) && re.test(c.name))).map(([l]) => l);
  const conf = cs.some((c) => ok(c) && sec.test(c.name)), said = cs.some((c) => sec.test(c.name));
  const r = add(d, [[null, 1.5, `public identity scheme: ${sch.join(", ")}`, sch.length > 0], [null, conf ? 1 : 0.5, conf ? "ISO 27001 or SOC 2 confirmed" : "ISO 27001 or SOC 2 stated", conf || said],
    ["subprocessors", 0.5, "public sub-processor list"], ["retention_controls", 0.5, "retention controls"], ["exit_terms", 0.5, "public exit terms"]], o);
  const inc = INCIDENTS.filter((x) => x.slug === d.slug && x.counted !== false && (TODAY - new Date(x.date)) / 864e5 <= 730);
  if (inc.length) { r.score = clamp(r.score - inc.length); r.note += `; ${inc.map((x) => `incident ${x.date} (-1)`).join(", ")}`; }
  r.evidence = sch.length || conf ? "independent" : "vendor";
  return r;
}

const FNS = { risk, customers, fraud, file, markets, cost, launch, assurance };
export function scoreKyc(d, open = false) {
  const rows = RUBRIC.map(([key, criterion, weight]) => ({ key, criterion, weight, ...FNS[key](d, open) }));
  const raw = rows.reduce((a, r) => a + r.score * r.weight, 0) / 100;
  return { rows, raw, total: Math.round(raw * 10) / 10, miss: rows.flatMap((r) => r.miss) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const list = yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8"))[KEY].providers.map((p) => p.slug);
  const all = list.map((slug, i) => {
    const f = path.join(dir, `${slug}.yml`), text = fs.readFileSync(f, "utf8"), d = yaml.load(text);
    const prev = d.category_scores?.[KEY] ? "" : d.score;
    return { d, f, text, r: scoreKyc(d), hi: scoreKyc(d, true).raw, old: 0, prev };
  });
  const retry = all.filter((x) => counts(cap(x.d, "retry_flow"))).length, unknown = all.filter((x) => !cap(x.d, "retry_flow")?.status).length;
  if (retry < all.length / 2 !== RETRY_BELOW_HALF) throw new Error(`weight rule: retry_flow documented at ${retry} of ${all.length}; change RETRY_BELOW_HALF`);
  // old = place on the overall score, which ordered this page before KYC 1.0.
  [...all].sort((a, b) => b.d.score - a.d.score).forEach((x, n) => { x.old = n + 1; });
  // Ties: unrounded score, then Risk decision, then the old order.
  const ranked = [...all].sort((a, b) => Math.round((b.r.raw - a.r.raw) * 1e4) || b.r.rows[0].score - a.r.rows[0].score || a.old - b.old);
  ranked.forEach((x, i) => { x.rank = i + 1; });
  for (const x of ranked) x.best = 1 + all.filter((y) => y !== x && y.r.raw > x.hi).length;
  if (only.length) {
    for (const x of ranked.filter((y) => only.includes(y.d.slug))) {
      console.log(`\n${x.d.name}: #${x.rank}, KYC ${x.r.raw.toFixed(3)}, open: ${x.r.miss.join(", ") || "none"}`);
      for (const r of x.r.rows) console.log(`  ${r.criterion.padEnd(28)} ${String(r.weight).padStart(3)}%  ${r.score}  ${r.note}`);
    }
  } else {
    const q = (c) => (/[",\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c);
    const out = [["slug", "name", "rank", "old_rank", "overall_score", "kyc_score", "unrounded", "best_rank_if_open_cells_met", "open_cells", ...RUBRIC.map((r) => r[0]), "notes"]];
    for (const x of ranked) out.push([x.d.slug, x.d.name, x.rank, x.old, x.d.score, x.r.total.toFixed(1), x.r.raw.toFixed(3), x.best, x.r.miss.join(" "), ...x.r.rows.map((r) => r.score), x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")]);
    fs.writeFileSync(path.join(root, "reports/rescore-kyc-1.0.csv"), out.map((r) => r.map(q).join(",")).join("\n") + "\n");
    console.log(`retry_flow documented at ${retry} of ${all.length}, ${unknown} open\nrank name                kyc   overall was  best open  ${RUBRIC.map(([k]) => k).join(" ")}`);
    for (const x of ranked) console.log(`${String(x.rank).padStart(3)}  ${x.d.name.padEnd(20).slice(0, 20)} ${x.r.raw.toFixed(3)} ${String(x.d.score).padStart(4)}  #${String(x.old).padEnd(3)} #${String(x.best).padEnd(3)} ${String(x.r.miss.length).padStart(2)}   ${x.r.rows.map((r) => String(r.score).padEnd(4)).join("")}`);
  }
  if (process.argv.includes("--write") && !only.length) {
    for (const x of ranked) {
      let t = hoistHeader(x.text).replace(/\n# KYC score: generated by scripts\/rescore-kyc\.mjs[\s\S]*?# end KYC score\n/, "\n");
      const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
      if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l))) throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
      t = t.replace(/\n*$/, "\n") + [`# KYC score: generated by scripts/rescore-kyc.mjs, do not edit`, ...head, `  ${KEY}:`, `    score: ${x.r.total.toFixed(1)}`, `    unrounded: ${x.r.raw.toFixed(3)}`, `    grade: ${grade(x.r.total)}`,
        `    methodology: kyc-1.0`, `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    breakdown:`,
        ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score}`, `      note: ${JSON.stringify(r.note)}`, `      evidence: ${r.evidence}`]), `# end KYC score`].join("\n") + "\n";
      if (yaml.load(t).category_scores?.[KEY]?.score !== +x.r.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      writeRecord(x.f, x.text, t, KEY);
    }
    console.log(`wrote category_scores.${KEY}`);
  }
}
