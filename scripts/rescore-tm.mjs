// Scores the Transaction Monitoring ranking, 1.0 (docs/scoring-transaction-monitoring.md).
// node scripts/rescore-tm.mjs          -> reports/rescore-tm-1.0.csv, records unchanged
// node scripts/rescore-tm.mjs --write  -> adds category_scores.transaction-monitoring to each ranked record
// node scripts/rescore-tm.mjs --open   -> also lists the fields nobody has looked up yet
// Order of sources per item: src/_data/tmEvidence.json, the provider record, amlBanksEvidence.yml.
// `score` counts fields not looked up as 0, `max` counts them in full; `docs` = share of evidence from open documentation.
import fs from "node:fs";
import yaml from "js-yaml";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";
const y = (p) => yaml.load(fs.readFileSync(p, "utf8"));
const EV = JSON.parse(fs.readFileSync("src/_data/tmEvidence.json"));
const bankFile = y("src/_data/amlBanksEvidence.yml"); const BANK = bankFile.providers || bankFile;
const INC = y("src/_data/incidents.yml").items || [];
const TODAY = new Date(process.env.TM_TODAY || "2026-12-22");
const REC = { risk_scoring: 1, graph_analytics: 1, rule_testing: 1, fraud_rules: 1, case_management: 1, alert_explanation: 1, alert_prioritisation: 1, audit_trail: 1, status_page: 1, exit_terms: 1 };
const INTEG = { docs_public: 1, sandbox: 1, webhooks: 1, support_hours: 1 };
const W = { rules: 20, alerts: 25, data: 15, detection: 15, audit: 15, pricing: 5, trust: 5 };
const TRUEISH = (v) => (v === true ? 1 : v === "partial" ? 0.5 : v === false ? 0 : null);
const bank = (s, k) => {
  const e = BANK[s]; if (!e) return null; const v = e[k]?.value;
  if (v === undefined) return null;
  return { typologies: { named: 1, count: 1 / 3, none: 0 }, alert_reason: { factors: 1, generic: 0.5 }, change_log: { with_approvals: 1, log_only: 0.5 }, filing: { named_channel: 1, claimed: 0.5 }, ingestion: { both: 1, one: 0 } }[k]?.[v] ?? (k === "channels" ? (v.length >= 3 ? 1 : 0) : TRUEISH(v));
};
const MISS = {};
// Strength of evidence: open docs count in full, marketing pages count three quarters. Facts checked directly are exempt.
const PAGE = 0.75;
const EXEMPT = new Set(["docs_public", "sandbox", "support_hours", "status_page", "exit_terms"]);
const DOCS = /^https?:\/\/(docs?|developers?|documentation|help|support|api)\.|\.help\.|\/docs?\/|\/api-docs\/|\/knowledge-base\//;
const srcUrl = (d, id) => (d.sources || []).find((x, i) => (x.id ?? i + 1) === id)?.url || "";
const factor = (d, k, b) => {
  if (EXEMPT.has(k)) return 1;
  const e = EV[d.slug]?.fields?.[k]; if (e) return e.basis === "docs" ? 1 : PAGE;
  const r = d.capabilities?.[k] ?? d.integration?.[k]; if (r && (REC[k] || INTEG[k] || k === "risk_scoring" || k === "graph_analytics")) return DOCS.test(srcUrl(d, r.source)) ? 1 : PAGE;
  return DOCS.test(BANK[d.slug]?.[b]?.url || "") ? 1 : PAGE;
};
const val = (d, k, b) => { let x = val0(d, k, b); if (x !== null) x *= factor(d, k, b); if (x === null) (MISS[d.slug] ||= new Set()).add(k); return x; };
const val0 = (d, k, b) => {
  const st = (x) => (x == null ? null : ({ yes: 1, add_on: 1, partial: 0.5, no: 0, not_disclosed: 0, not_offered: 0 })[typeof x === "object" ? x.status : x] ?? null);
  const e = st(EV[d.slug]?.fields?.[k]); if (e !== null) return k === "typologies" && e === 0.5 ? 1 / 3 : e;
  const r = REC[k] ? st(d.capabilities?.[k]) : INTEG[k] ? st(d.integration?.[k]) : null; if (r !== null) return r;
  return b ? bank(d.slug, b) : null;
};
const best = (...a) => { const b = a.filter((x) => x !== null); return b.length ? Math.max(...b) : null; };
const on = (x) => ["yes", "add_on"].includes(x?.status);
function parts(d) {
  const v = (k, b) => val(d, k, b);
  return {
    rules: [[v("fraud_rules", "self_service_rules"), 1], [v("rule_testing", "simulation"), 1.5], [v("segment_rules", "segmentation"), 0.5], [v("rule_library"), 0.5], [v("rule_change_log", "change_log"), 0.5]],
    alerts: [[v("case_management"), 1], [v("alert_explanation", "alert_reason"), 1], [v("alert_prioritisation", "alert_priority"), 0.5], [v("alert_grouping"), 0.5], [v("alert_ageing"), 0.5], [v("alert_context"), 0.5]],
    data: [[v("docs_public"), 0.5], [v("sandbox"), 0.5], [v("history_import"), 1], [v("batch_input", "ingestion"), 0.5], [v("data_checks"), 1], [v("webhooks"), 0.5]],
    detection: [[v("typologies", "typologies"), 1.5], [v("payment_types", "channels"), 1], [v("risk_scoring"), 1], [best(v("behaviour"), v("graph_analytics", "entity_links")), 0.5]],
    audit: [[v("audit_trail"), 1], [v("closing_reason"), 0.5], [v("four_eyes", "four_eyes"), 0.5], [v("filing", "filing"), 1], [v("case_export"), 1]],
  };
}
const cap = (x) => Math.max(1, Math.min(5, x));
function trust(d) {
  const cs = (d.certifications || []).filter((c) => /27001|SOC 2/.test(c.name || "") && !/in progress/i.test(c.name));
  const lv = (c) => String(c.evidence || c.status || c.level || "");
  let p = cs.some((c) => /^confirmed/.test(lv(c))) ? 2 : cs.length ? 1 : 0;
  p += 0.5 * (val(d, "support_hours") || 0) + 0.5 * (val(d, "status_page") || 0) + (val(d, "exit_terms") || 0);
  const inc = INC.filter((i) => i.slug === d.slug && i.counted !== false && (TODAY - new Date(i.date)) / 864e5 <= 730).length;
  return cap(1 + p - inc);
}
const PRICE = { yes: 5, plan: 4, partial: 3, no: 2 };
const rows = Object.entries(EV).filter(([, e]) => e.eligible).map(([slug, e]) => {
  const d = y(`src/_data/providers/${slug}.yml`); d.slug = slug;
  const P = parts(d), lo = {}, hi = {}; let unk = 0, tot = 0; const miss = [];
  for (const [k, it] of Object.entries(P)) {
    const s = it.reduce((a, [x, w]) => a + (x ?? 0) * w, 0), u = it.reduce((a, [x, w]) => a + (x === null ? w : 0), 0);
    lo[k] = 1 + s; hi[k] = 1 + s + u; unk += u; tot += 4;
  }
  lo.pricing = hi.pricing = PRICE[e.fields.price.status]; lo.trust = trust(d); hi.trust = cap(lo.trust + (val(d, "status_page") === null ? 0.5 : 0) + (val(d, "exit_terms") === null ? 1 : 0));
  const avg = (o) => Object.entries(W).reduce((a, [k, w]) => a + o[k] * w, 0) / 100;
  const F = Object.values(e.fields).filter((x) => ["yes", "partial"].includes(x.status)); const docs = Math.round(100 * F.filter((x) => x.basis === "docs").length / F.length);
  const word = (x) => (x === 1 ? "yes" : x === 0.5 ? "partial" : "no");
  const facts = Object.fromEntries(Object.entries({ rule_testing: "simulation", filing: "filing", history_import: null, four_eyes: "four_eyes", case_export: null, segment_rules: "segmentation" }).map(([k, b]) => [k, word(val0(d, k, b))]));
  facts.price = e.fields.price.status === "yes" ? "yes" : "no";
  return { slug, docs, facts, score: avg(lo), max: avg(hi), known: Math.round(100 * (1 - unk / tot)), ...lo };
}).sort((a, b) => b.score - a.score || b.rules - a.rules || a.slug.localeCompare(b.slug));
const f = (x) => x.toFixed(1), H = ["slug", "score", "max", "known", "docs", ...Object.keys(W)];
fs.writeFileSync("reports/rescore-tm-1.0.csv", [H.join(","), ...rows.map((r) => H.map((h) => (typeof r[h] === "number" && !["known", "docs"].includes(h) ? r[h].toFixed(2) : r[h])).join(","))].join("\n") + "\n");
rows.forEach((r, i) => console.log(String(i + 1).padStart(2), r.slug.padEnd(17), f(r.score), "max", f(r.max), "known", String(r.known).padStart(3) + "%", "docs", String(r.docs).padStart(3) + "%", Object.keys(W).map((k) => `${k} ${f(r[k])}`).join("  ")));
if (process.argv.includes("--open")) for (const r of rows) console.log(r.slug, [...(MISS[r.slug] || [])].join(" "));
if (process.argv.includes("--write")) {
  const KEY = "transaction-monitoring", NAME = Object.fromEntries(JSON.parse(fs.readFileSync("src/_data/site.json")).v3.rubricTm.map((x) => [x.key, x.name]));
  for (const x of rows) {
    const file = `src/_data/providers/${x.slug}.yml`, orig = fs.readFileSync(file, "utf8");
    const block = [`  ${KEY}:`, `    score: ${x.score.toFixed(1)}`, `    unrounded: ${x.score.toFixed(3)}`, "    methodology: tm-1.0", `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    docs_share: ${x.docs}`, `    facts: {${Object.entries(x.facts).map(([k, v]) => `${k}: '${v}'`).join(", ")}}`, "    breakdown:",
      ...Object.entries(W).map(([k, w]) => `    - {key: ${k}, criterion: ${NAME[k]}, weight: ${w}, score: ${+x[k].toFixed(2)}}`)].join("\n");
    let t = hoistHeader(orig).replace(new RegExp(`\\n  ${KEY}:\\n(    .*\\n)+`), "\n");
    if (/^category_scores:/m.test(t)) {
      if (t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l))) throw new Error(`${x.slug}: category_scores is not the last key`);
      t = t.replace(/\n*$/, "\n") + block + "\n";
    } else t = t.replace(/\n*$/, "\n") + "category_scores:\n" + block + "\n";
    if (yaml.load(t).category_scores?.[KEY]?.unrounded == null) throw new Error(`${x.slug}: block not readable`);
    writeRecord(file, orig, t, KEY);
  }
  console.log(`wrote category_scores.${KEY} to ${rows.length} records`);
}
