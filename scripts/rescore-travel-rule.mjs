// Scores the Travel Rule ranking on Travel Rule 1.0 (docs/scoring-travel-rule.md, final 2026-12-07).
// Inputs: networks[] and certifications[] in each provider record, src/_data/travelRuleEvidence.yml, incidents.yml.
// node scripts/rescore-travel-rule.mjs              -> reports/rescore-travel-rule-1.0.csv + summary (records unchanged)
// node scripts/rescore-travel-rule.mjs notabene ... -> prints the breakdown for these slugs
// node scripts/rescore-travel-rule.mjs --write      -> adds a generated category_scores.travel-rule block to each eligible record
// node scripts/rescore-travel-rule.mjs sumsub --write -> writes only the named records
// --full                                            -> recomputes the criterion tops: only when every provider is re-scored
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { grade } from "./rescore.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "travel-rule";
const TODAY = new Date(process.env.TR_TODAY || new Date().toISOString().slice(0, 10));
const EV = yaml.load(fs.readFileSync(path.join(root, "src/_data/travelRuleEvidence.yml"), "utf8"));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const r2 = (x) => Math.round(x * 100) / 100;

export const RUBRIC = [
  ["reach", "Counterparty reach", 30, 4],
  ["identification", "Counterparty identification and due diligence", 15, 4],
  ["wallets", "Self-hosted wallet verification", 10, 4],
  ["rules", "Country rules, missing data and audit trail", 10, 4],
  ["data", "Data protection in transit and at rest", 10, 3.5],
  ["integration", "Integration and support", 10, 3.5],
  ["security", "Vendor security assurance", 5, 4],
  ["pricing", "Pricing transparency", 10, null],
];
// Older evidence keys differ from record slugs.
const evKey = (slug) => (EV[slug] ? slug : null);

// 4.1 Counterparty reach. Each network entry counts once; status and evidence come from the record,
// confirmations found later from reach_fix in the evidence file.
const OWN_LIST = 0.5, OWN_NO_LIST = 0.25; // owner, 2026-12-01 (were 1 and 0.5)
const STATED_CAP = 1.5; // owner, 2026-12-01: provider-stated connections and bridges add at most 1.5 points together
function reach(d, e) {
  const fix = e.reach_fix || {};
  let pts = 0, stated = 0, noTool = false; const why = []; const live = {};
  for (const n of d.networks || []) {
    const st = n.status, nm = n.name;
    const confirmed = n.evidence === "independent" || (fix[String(nm).toLowerCase()] === "confirmed");
    let p = 0, label = "";
    if ((fix.named_only || []).includes(nm)) { why.push(`${nm} 0 (named only, no statement that it is live)`); continue; }
    if ((fix.not_available || []).includes(nm)) { why.push(`${nm} 0 (not available yet, per the provider's own docs or the other side)`); continue; }
    if (["built_in", "live"].includes(st)) { p = confirmed ? 1 : 0.5; label = confirmed ? "confirmed" : "provider-stated"; }
    else if (st === "claimed") { p = 0.5; label = "provider-stated"; }
    else if (st === "bridge") { p = 0.5; label = "bridge"; }
    else if (["via_membership", "inbound"].includes(st)) { p = 0.25; label = st === "inbound" ? "inbound only" : "customer's own membership"; }
    else if (st === "own") { p = fix.own_list === "yes" ? OWN_LIST : OWN_NO_LIST; label = fix.own_list === "yes" ? "own network, public list" : "own network, no public list"; }
    else if (st === "fallback") { if (!noTool) { p = 0.5; noTool = true; label = "no-tool fallback"; } }
    live[String(nm).toLowerCase()] = p;
    if (p && /provider-stated|bridge/.test(label)) { const q = Math.min(p, Math.max(0, STATED_CAP - stated)); stated += p; if (q < p) label += ", over the 1.5 cap"; p = q; }
    if (p || /over the 1.5 cap/.test(label)) { pts += p; why.push(`${nm} ${p} (${label})`); }
  }
  if (fix.no_tool === "yes" && !noTool) { pts += 0.5; noTool = true; why.push("no-tool reach 0.5"); }
  return [Math.min(4, pts), why.join("; ") || "no live connection found", live];
}

// 4.2 to 4.6 read the dry-run points of each evidence field (`pts`), by criterion. Uptime is no longer scored.
const FIELDS = {
  identification: ["discovery", "vasp_dd", "network_dd", "sunrise", "directory_freshness"],
  wallets: ["shw_methods", "shw_detection", "shw_proof_stored"],
  rules: ["country_rules", "missing_data_detect", "missing_data_actions", "audit_export"],
  data: ["e2e_or_no_transit", "data_location_choice", "retention_controls", "dpa_public"],
  integration: ["api_docs_public", "sandbox", "chains_listed", "critical_response_hours"],
};
// 4.2 network row: only for a live connection (0.5 points or more in 4.1, before the cap) or the provider's own network.
function fieldPts(e, key, live = {}) {
  let pts = 0; const why = [];
  for (const f of FIELDS[key]) {
    let p = Number(e[f]?.pts || 0);
    if (f === "network_dd" && p) {
      const nets = [].concat(e[f].value || []);
      const ok = nets.some((n) => /^own$/i.test(n) || (live[String(n).toLowerCase()] || 0) >= 0.5);
      if (!ok) { why.push(`network_dd 0 (${nets.join(", ")} not live)`); continue; }
    }
    if (f === "shw_methods") p = Math.min(3, p);
    if (p) { pts += p; why.push(`${f} ${p}`); }
  }
  return [pts, why.join("; ") || "no public evidence"];
}

// 4.7 Vendor security assurance, from certifications[] (status confirmed = opened by us) and the security page.
const SEC = /27001|SOC 2 Type (2|II)/i;
function security(d, e) {
  const certs = (d.certifications || []).filter((c) => !/in progress/i.test(c.name));
  const conf = certs.filter((c) => c.status === "confirmed" && SEC.test(c.name));
  let pts = 0; const why = [];
  if (conf.length) { pts += 2; why.push(`${conf[0].name} confirmed`); }
  if (conf.length > 1) { pts += 1; why.push(`${conf[1].name} confirmed`); }
  if (e.security_page?.value === "yes") { pts += 1; why.push("public security page"); }
  const stated = certs.filter((c) => c.status !== "confirmed");
  if (stated.length) { pts += 0.5; why.push(`vendor-stated: ${stated.map((c) => c.name).join(", ")}`); }
  return [pts, why.join("; ") || "no public evidence"];
}

export function eligibility(d) {
  const e = EV[evKey(d.slug)];
  const why = [];
  if (d.status && d.status !== "published") why.push("no published review");
  if (!e) why.push("no Travel Rule 1.0 evidence (not generally available or not collected)");
  else if (e.eligible?.value === false) why.push(e.eligible.note);
  return { ok: !why.length, why };
}

function points(d) {
  const e = EV[evKey(d.slug)];
  const p = { reach: reach(d, e), security: security(d, e) };
  for (const k of Object.keys(FIELDS)) p[k] = fieldPts(e, k, p.reach[2]);
  return { p, pricing: e.pricing_level };
}

// Tops in force since the last full re-score. A provider that joins later is scored against these and never moves the
// others (spec section 4; owner, 2026-12-22). After a --full re-score copy the printed tops here.
const TOPS = { reach: 4, identification: 3.5, wallets: 3.5, rules: 3, data: 3.5, integration: 3.5, security: 3 };

// Calibration (owner, 2026-12-01): top of each criterion = best eligible result, not below 3, not above the maximum.
export function tops(all) {
  return Object.fromEntries(RUBRIC.filter(([, , , max]) => max).map(([k, , , max]) =>
    [k, Math.max(3, Math.min(max, Math.max(...all.map((x) => x.p[k][0]))))]));
}

export function scoreTR(d, pt, top) {
  const rows = RUBRIC.map(([key, name, weight]) => {
    if (key === "pricing") return { key, criterion: name, weight, points: null, score: pt.pricing.value, note: pt.pricing.note };
    const [pts, note] = pt.p[key];
    return { key, criterion: name, weight, points: pts, score: 1 + (4 * Math.min(pts, top[key])) / top[key], note };
  });
  const raw = rows.reduce((a, r) => a + (r.weight * r.score) / 100, 0);
  const recent = INCIDENTS.filter((x) => x.slug === d.slug && x.counted !== false && (TODAY - new Date(x.date)) / 864e5 <= 730);
  const total = Math.max(1, Math.round(raw * 10) / 10 - 0.3 * recent.length);
  return { rows, raw, total: Math.round(total * 10) / 10, incidents: recent.map((x) => x.date) };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const rank = (yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8"))[KEY]?.providers || []).map((p) => p.slug);
  const recs = rank.map((slug) => {
    const file = path.join(dir, `${slug}.yml`);
    const text = fs.readFileSync(file, "utf8");
    return { file, text, d: yaml.load(text), oldRank: rank.indexOf(slug) + 1 };
  });
  for (const x of recs) { x.el = eligibility(x.d); if (x.el.ok) x.pt = points(x.d); }
  const el = recs.filter((x) => x.el.ok);
  const top = process.argv.includes("--full") ? tops(el.map((x) => x.pt)) : TOPS;
  for (const x of el) x.r = scoreTR(x.d, x.pt, top);
  // Ties: unrounded score, then the reach score (the heaviest criterion), then name (spec 4, owner 2026-12-01).
  const reachOf = (x) => x.r.rows[0].score;
  // Incidents count in the order too: the shown total is the raw score minus 0.3 per counted incident.
  const net = (x) => x.r.raw - 0.3 * x.r.incidents.length;
  el.sort((a, b) => (Math.abs(net(b) - net(a)) > 1e-9 ? net(b) - net(a) : 0) || reachOf(b) - reachOf(a) || a.d.name.localeCompare(b.d.name));
  el.forEach((x, i) => (x.newRank = i + 1));
  if (only.length) {
    for (const x of recs.filter((y) => only.includes(y.d.slug))) {
      if (!x.el.ok) { console.log(`\n${x.d.name}: NOT ELIGIBLE: ${x.el.why.join("; ")}`); continue; }
      console.log(`\n${x.d.name}: v3.0 ${x.d.score}, Travel Rule 1.0 ${x.r.total} (unrounded ${r2(x.r.raw)}), #${x.newRank} (was #${x.oldRank})`);
      for (const r of x.r.rows) console.log(`  ${r.criterion.padEnd(46)} ${String(r.weight).padStart(3)}%  ${r2(r.score).toFixed(2)}  ${r.points ?? ""}  ${r.note}`);
    }
  } else {
    const head = ["slug", "name", "eligible", "old_rank", "new_rank", "v3_0_score", "tr_score", "tr_unrounded", "tr_grade", ...RUBRIC.map((r) => r[0]), "not_eligible_because", "notes"];
    const out = [head];
    for (const x of [...el, ...recs.filter((y) => !y.el.ok)]) {
      const by = x.r ? Object.fromEntries(x.r.rows.map((r) => [r.key, r])) : {};
      out.push([x.d.slug, x.d.name, x.el.ok ? "yes" : "no", x.oldRank, x.newRank || "", x.d.score, x.r?.total ?? "", x.r ? r2(x.r.raw) : "", x.r ? grade(x.r.total) : "",
        ...RUBRIC.map(([k]) => (by[k] ? r2(by[k].score) : "")), x.el.why.join("; "), x.r ? x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ") : ""]);
    }
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-travel-rule-1.0.csv"), csv);
    console.log("tops (points for a 5):", JSON.stringify(top));
    console.log("rank  provider            v3.0   TR1.0  (raw)   was  " + RUBRIC.map(([k]) => k.slice(0, 5)).join("  "));
    for (const x of el) console.log(`${String(x.newRank).padStart(4)}  ${x.d.name.padEnd(18)} ${String(x.d.score).padStart(4)}   ${x.r.total.toFixed(1)}  (${r2(x.r.raw).toFixed(2)})  #${x.oldRank}  ${x.r.rows.map((r) => r2(r.score).toFixed(2)).join("  ")}`);
    console.log(`\nnot eligible: ${recs.filter((y) => !y.el.ok).map((y) => `${y.d.slug} (${y.el.why.join("; ")})`).join(", ")}`);
    console.log("report: reports/rescore-travel-rule-1.0.csv");
  }
  if (process.argv.includes("--write")) {
    for (const x of recs.filter((y) => !only.length || only.includes(y.d.slug))) {
      let t = hoistHeader(x.text).replace(/\n# Travel Rule score: generated by scripts\/rescore-travel-rule\.mjs[\s\S]*?# end Travel Rule score\n/, "\n");
      if (x.r) {
        const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
        if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
          throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
        const block = [`# Travel Rule score: generated by scripts/rescore-travel-rule.mjs, do not edit`, ...head, `  ${KEY}:`,
          `    score: ${x.r.total.toFixed(1)}`, `    unrounded: ${r2(x.r.raw)}`, ...(x.r.incidents.length ? [`    deduction: ${r2(0.3 * x.r.incidents.length)}`, `    net: ${r2(net(x))}`] : []), `    grade: ${grade(x.r.total)}`, `    methodology: travel-rule-1.0`,
          `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    breakdown:`,
          ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r2(r.score)}`,
            `      note: ${JSON.stringify(r.note)}`]), `# end Travel Rule score`].join("\n");
        t = t.replace(/\n*$/, "\n") + block + "\n";
        if (yaml.load(t).category_scores?.[KEY]?.score !== +x.r.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      }
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log("wrote category_scores." + KEY);
  }
}
