// Scores the iGaming KYC ranking on iGaming KYC 1.0 (docs/scoring-igaming-kyc.md) from the provider records.
// node scripts/rescore-igaming.mjs             -> reports/rescore-igaming-1.0.csv + summary (records unchanged)
// node scripts/rescore-igaming.mjs veriff ...  -> only these slugs, prints the breakdown
// node scripts/rescore-igaming.mjs --write     -> adds a generated category_scores.igaming-kyc block to each ranked record
// Rules (spec 5): a feature we can't find earns no points and its weight is not shared out; `partial` earns nothing;
// `add_on` counts half; sub-scores are 1 + points, capped at 5, never below 1; ties go to the unrounded score,
// then the bonus abuse criterion, then the old order.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { pricing, grade } from "./rescore.mjs";
import { calcProvider } from "../src/_lib/budget.js";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "igaming-kyc";
const TODAY = new Date(process.env.IGAMING_TODAY || new Date().toISOString().slice(0, 10));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const half = (x) => Math.round(x * 2) / 2;
const clamp = (x) => Math.max(1, Math.min(5, x));
const cap = (d, k) => (d.capabilities || {})[k];
const val = (c) => (!c ? 0 : c.status === "yes" ? 1 : c.status === "add_on" ? 0.5 : 0);
const certs = (d) => d.certifications || [];
const confirmed = (c) => c.status === "confirmed" || !!c.seen_under_nda;

export const MARKETS = ["GB", "US", "DE", "NL", "CA", "BR"];
export const REGISTERS = ["gamstop", "oasis", "cruks", "betguard", "br_central", "nj_list"];
// Keys batch 3 writes for every eligible provider; a provider without them is not scored yet.
const DATA_KEYS = ["gambling_offer", "db_verification", "face_search", "device_intelligence", "self_exclusion", "financial_risk"];

export const RUBRIC = [
  ["routes", "Player verification routes", 25],
  ["abuse", "Bonus abuse and multi-accounting", 20],
  ["aml", "AML, source of funds and step-up", 20],
  ["self_exclusion", "Self-exclusion connectors", 5],
  ["integration", "Integration and operations", 10],
  ["pricing", "Pricing at volume", 10],
  ["data_protection", "Data protection", 10],
];

// list of [points, label]; points already scaled by val()
const sum = (list) => {
  const got = list.filter(([w]) => w > 0);
  const p = got.reduce((a, [w]) => a + w, 0);
  return [p, got.map(([w, l]) => `${l} (+${w})`).join(", ") || "none found"];
};

export const markets = (d) => {
  const dv = cap(d, "db_verification");
  if (!dv || dv.status !== "yes") return [];
  return [...new Set((dv.markets || []).filter((m) => MARKETS.includes(m.market) && m.data_source).map((m) => m.market))];
};

export function padLevel(d) {
  return Math.max(0, ...certs(d).filter((c) => confirmed(c) && /30107/.test(c.name))
    .map((c) => +(((c.name + " " + (c.what || "")).match(/Level\s*(\d)/i) || [])[1] || 1)));
}

function routes(d) {
  const m = markets(d);
  const lvl = padLevel(d);
  const [p, why] = sum([
    [Math.min(2.5, 0.5 * m.length), `database routes in ${m.length} tracked markets: ${m.join(", ") || "none"}`],
    [lvl >= 2 ? 1 : 0.5, lvl >= 2 ? `document and liveness, PAD letter Level ${lvl}` : "document and liveness, no confirmed PAD letter at Level 2"],
    [Math.max(val(cap(d, "nfc")), val(cap(d, "eid"))) * 0.5, "NFC or eID route"],
    [val(cap(d, "db_first_fallback")) * 0.5, "database first, document on a miss"],
  ]);
  return [clamp(1 + p), why, lvl >= 2 ? "mixed" : "vendor"];
}

function abuse(d) {
  const [p, why] = sum([
    [val(cap(d, "face_search")) * 1.5, "1:N face search"],
    [val(cap(d, "device_intelligence")), "device fingerprinting"],
    [val(cap(d, "doc_reuse")) * 0.5, "document reuse check"],
    [val(cap(d, "vpn_detection")) * 0.5, "VPN and proxy detection"],
    [val(cap(d, "digital_footprint")) * 0.5, "email and phone risk"],
  ]);
  return [clamp(1 + p), why, "vendor"];
}

function aml(d) {
  const sof = cap(d, "source_of_funds");
  const sofPlus = val(sof) && /pars|open banking|statement/i.test(sof?.note || "");
  const [p, why] = sum([
    [val(cap(d, "sanctions_pep")), "sanctions and PEP screening"],
    [val(cap(d, "ongoing_monitoring")) * 0.5, "ongoing monitoring"],
    [val(sof), "source of funds collection"],
    [sofPlus ? val(sof) * 0.5 : 0, "document parsing or open banking statements"],
    [Math.max(val(cap(d, "risk_scoring")), val(cap(d, "reverification"))), "risk-based step-up"],
    [val(cap(d, "audit_trail")) * 0.5, "exportable audit trail"],
    [val(cap(d, "financial_risk")), "financial risk data from a named source"],
  ]);
  return [clamp(1 + p), why, "vendor"];
}

function selfExclusion(d) {
  const se = cap(d, "self_exclusion");
  const regs = se && ["yes", "add_on"].includes(se.status) ? (se.registers || []).filter((r) => REGISTERS.includes(r)) : [];
  const p = Math.min(3, regs.length * 0.75 * (se?.status === "add_on" ? 0.5 : 1));
  return [clamp(1 + p), regs.length ? `connectors: ${regs.join(", ")}` : "no documented register connector", "vendor"];
}

function integration(d) {
  const i = d.integration || {};
  const v = (x) => (x && (x === true || x.status === "yes" || x.value === true) ? 1 : x?.status === "add_on" ? 0.5 : 0);
  const pam = i.pam_connectors?.status === "yes" ? (i.pam_connectors.names || []).length : 0;
  const mr = cap(d, "manual_review");
  const [p, why] = sum([
    [Math.min(1.5, 0.5 * pam), `PAM connectors: ${(i.pam_connectors?.names || []).join(", ") || "none"}`],
    [v(i.sandbox), "self-serve sandbox"],
    [v(i.sdk_web) && v(i.sdk_ios) && v(i.sdk_android) ? 0.5 : 0, "web, iOS and Android SDKs"],
    [mr?.hours ? val(mr) : 0, `manual review with published hours (${mr?.hours || ""})`],
  ]);
  return [clamp(1 + p), why, "vendor"];
}

// Budget KYC cost bands (docs/scoring-budget-kyc.md) on the cheapest budget{} option at 1,000 and 10,000 checks a month.
const costBand = (p) => (p <= 0.5 ? 5 : p <= 0.9 ? 4 : p <= 1.4 ? 3 : p <= 2.0 ? 2 : 1);
const usd = (n) => `$${n.toFixed(2)}`;
function price(d) {
  const c = d.budget?.options?.length ? calcProvider(d, null, null) : null;
  if (c) {
    const at = (n) => Math.min(...c.opts.map((o) => (o.minOnTop ? n * o.per + o.min : Math.max(n * o.per, o.min)) / n));
    const a = at(1000), b = at(10000);
    return [(costBand(a) + costBand(b)) / 2, `${usd(a)} a check at 1,000 a month, ${usd(b)} at 10,000 (budget record checked ${d.budget.checked})`, "vendor"];
  }
  const [v, why] = pricing(d);
  return [Math.min(2, v ?? 1), `no budget record; KYC pricing ${v ?? "n/a"} capped at 2${why ? ` (${why})` : ""}`, "vendor"];
}

function incidentHit(d) {
  const since = new Date(TODAY); since.setDate(since.getDate() - 730);
  return INCIDENTS.some((i) => i.slug === d.slug && i.counted !== false && /breach|security|exposure/.test(i.type || "") && new Date(i.date) >= since);
}

function dataProtection(d) {
  const iso = certs(d).some((c) => confirmed(c) && /27001|SOC ?2 Type (2|II)/i.test(c.name));
  const [p, why] = sum([
    [iso ? 1.5 : 0, "ISO/IEC 27001 or SOC 2 Type 2 confirmed"],
    [val(cap(d, "retention_controls")), "retention controls"],
    [val(cap(d, "data_residency")) * 0.5, "data residency choice"],
    [val(cap(d, "subprocessors")) * 0.5, "public subprocessor list"],
  ]);
  const hit = incidentHit(d);
  return [clamp(1 + p - (hit ? 1 : 0)), why + (hit ? "; counted incident in 24 months (-1)" : ""), iso ? "mixed" : "vendor"];
}

const FNS = { routes, abuse, aml, self_exclusion: selfExclusion, integration, pricing: price, data_protection: dataProtection };

export function eligibility(d) {
  const why = [];
  if (!d.score) why.push("no published review score");
  if (d.methodology && d.methodology !== "v3.1") why.push(`review on ${d.methodology}, needs a re-check`);
  if (cap(d, "gambling_offer")?.status !== "yes") why.push(`rule 2: gambling offer ${cap(d, "gambling_offer")?.status || "not recorded"}`);
  if (!markets(d).length) why.push("rule 3: no database route with a named source in a tracked market");
  if (cap(d, "liveness")?.status !== "yes" && padLevel(d) === 0) why.push("rule 3: no liveness found");
  return { ok: !why.length, why };
}

export function scoreIGaming(d) {
  const rows = RUBRIC.map(([key, criterion, weight]) => {
    const [score, note, evidence] = FNS[key](d);
    return { key, criterion, weight, score: half(score), note: note || "", evidence: evidence ?? null };
  });
  const raw = rows.reduce((a, r) => a + r.score * r.weight, 0) / 100;
  return { rows, raw, total: Math.round(raw * 10) / 10 };
}

const abuseOf = (x) => x.r.rows.find((r) => r.key === "abuse").score;

if (import.meta.url === `file://${process.argv[1]}`) {
  const rank = (yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8"))[KEY]?.providers || []).map((p) => p.slug);
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".yml"))) {
    const file = path.join(dir, f);
    const text = fs.readFileSync(file, "utf8");
    const d = yaml.load(text);
    if (only.length && !only.includes(d.slug)) continue;
    if (!cap(d, "gambling_offer") && !rank.includes(d.slug)) continue;
    const complete = DATA_KEYS.every((k) => cap(d, k));
    const el = eligibility(d);
    const r = scoreIGaming(d);
    rows.push({ d, file, text, el, r, complete, oldRank: rank.indexOf(d.slug) + 1 || "" });
    if (only.length) {
      console.log(`\n${d.name}: overall ${d.score}, iGaming ${r.total}${el.ok ? "" : ` NOT ELIGIBLE: ${el.why.join("; ")}`}`);
      for (const x of r.rows) console.log(`  ${x.criterion.padEnd(36)} ${String(x.weight).padStart(3)}%  ${x.score}  ${x.note}`);
    }
  }
  const ranked = rows.filter((x) => x.el.ok && x.complete)
    .sort((a, b) => b.r.raw - a.r.raw || abuseOf(b) - abuseOf(a) || (a.oldRank || 99) - (b.oldRank || 99) || a.d.name.localeCompare(b.d.name));
  ranked.forEach((x, i) => (x.newRank = i + 1));
  const head = ["slug", "name", "eligible", "data_complete", "old_rank", "new_rank", "overall_score", "igaming_score", "igaming_unrounded", "igaming_grade", ...RUBRIC.map((r) => r[0]), "not_eligible_because", "notes"];
  const out = [head];
  for (const x of [...ranked, ...rows.filter((x) => !ranked.includes(x))]) {
    const by = Object.fromEntries(x.r.rows.map((r) => [r.key, r]));
    out.push([x.d.slug, x.d.name, x.el.ok ? "yes" : "no", x.complete ? "yes" : "no", x.oldRank, x.newRank || "", x.d.score, x.r.total, x.r.raw.toFixed(3), grade(x.r.total),
      ...RUBRIC.map(([k]) => by[k].score), x.el.why.join("; "), x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")]);
  }
  if (!only.length) {
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-igaming-1.0.csv"), csv);
    console.log("rank  provider            overall  iGaming       " + RUBRIC.map(([k]) => k).join(" "));
    for (const x of ranked) console.log(`${String(x.newRank).padStart(4)}  ${x.d.name.padEnd(18)} ${String(x.d.score).padStart(7)}  ${x.r.total.toFixed(1)} (${x.r.raw.toFixed(3)})  ${x.r.rows.map((r) => r.score).join(" ")}`);
    const rest = rows.filter((x) => !ranked.includes(x)).map((x) => `${x.d.slug} (${x.el.why.join("; ") || "data missing"})`);
    console.log(`\nnot ranked (${rest.length}): ${rest.join(", ")}`);
    const p = ranked.map((x) => x.r.rows.find((r) => r.key === "pricing").score);
    console.log(`pricing spread: min ${Math.min(...p)}, max ${Math.max(...p)}`);
    console.log("report: reports/rescore-igaming-1.0.csv");
  }
  if (process.argv.includes("--write")) {
    for (const x of rows) {
      let t = hoistHeader(x.text).replace(/\n# iGaming KYC score: generated by scripts\/rescore-igaming\.mjs[\s\S]*?# end iGaming KYC score\n/, "\n");
      if (ranked.includes(x)) {
        const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
        if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
          throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
        const block = [`# iGaming KYC score: generated by scripts/rescore-igaming.mjs, do not edit`, ...head, `  ${KEY}:`,
          `    score: ${x.r.total.toFixed(1)}`, `    unrounded: ${x.r.raw.toFixed(3)}`, `    grade: ${grade(x.r.total)}`, `    methodology: igaming-kyc-1.0`, `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    breakdown:`,
          ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score}`,
            `      note: ${JSON.stringify(r.note)}`, `      evidence: ${r.evidence ?? "null"}`]), `# end iGaming KYC score`].join("\n");
        t = t.replace(/\n*$/, "\n") + block + "\n";
        if (yaml.load(t).category_scores?.[KEY]?.score !== +x.r.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      }
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log("wrote category_scores." + KEY);
  }
}
