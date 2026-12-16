// Scores the Crypto KYC ranking on Crypto KYC 1.0 (docs/scoring-crypto-kyc.md) from fields in the provider records.
// node scripts/rescore-crypto.mjs             -> reports/rescore-crypto-1.0.csv + summary (records unchanged)
// node scripts/rescore-crypto.mjs sumsub ...  -> only these slugs, prints the breakdown
// node scripts/rescore-crypto.mjs --write     -> adds a generated category_scores.crypto block to each ranked record
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { pricing, grade } from "./rescore.mjs";
import { fraudIdv } from "./rescore-idv.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "crypto";
const TODAY = new Date(process.env.CRYPTO_TODAY || new Date().toISOString().slice(0, 10));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const half = (x) => Math.round(x * 2) / 2;
const clamp = (x) => Math.max(1, Math.min(5, x));
// yes and add_on earn points (docs/scoring-crypto-kyc.md); partial counts only where the spec says so.
const counts = (c) => c && ["yes", "add_on"].includes(c.status);
const known = (c) => c && c.status && c.status !== "not_disclosed";
const cap = (d, k) => (d.capabilities || {})[k];
const named = (c) => c && c.data_source && c.data_source !== "not_named";
// Providers with the Crypto KYC 1.0 data collected (scripts/crypto-data/batch-1.json); others are not scored.
const DATA_KEYS = ["wallet_screening", "kyt", "wallet_ownership", "travel_rule"];
const PARA83 = ["signed_message", "test_transfer", "attended", "unattended"];

export const RUBRIC = [
  ["fraud", "Fraud defence against account abuse", 30],
  ["location", "Location and sanctions controls", 15],
  ["crypto", "Crypto modules", 15],
  ["data", "Data protection", 10],
  ["risk", "Risk, EDD and lifecycle", 10],
  ["pricing", "Pricing at volume", 10],
  ["kyb", "KYB for institutional clients", 5],
  ["integration", "Integration and review", 5],
];

function points(d, list) {
  const got = list.filter(([ok]) => ok);
  const anyKnown = list.some(([, , k]) => k);
  if (!anyKnown) return [null, "no data"];
  const p = got.reduce((a, [, w]) => a + w, 0);
  return [clamp(1 + p), got.map(([, w, , l]) => `${l} (+${w})`).join(", ") || "none found", "vendor"];
}

function fraud(d) {
  const [idv, why] = fraudIdv(d);
  const fs = cap(d, "face_search") || d.liveness?.face_search; // Liveness 1.1 data keeps it under liveness{}
  const [abuse, abuseWhy] = points(d, [
    [counts(fs), 2, known(fs), "1:N face search"],
    [counts(cap(d, "device_intelligence")), 1, known(cap(d, "device_intelligence")), "device or IP linking"],
    [counts(cap(d, "doc_reuse")), 1, known(cap(d, "doc_reuse")), "repeat document detection"],
  ]);
  if (idv == null) return [null, "IDV fraud defense not scored"];
  const a = abuse ?? 1;
  return [half(0.7 * idv + 0.3 * a), `IDV fraud defense ${idv} (${why}); account abuse ${a} (${abuseWhy})`, "mixed"];
}

function location(d) {
  return points(d, [
    [counts(cap(d, "sanctions_pep")) && counts(cap(d, "ongoing_monitoring")), 1, known(cap(d, "sanctions_pep")), "sanctions and PEP with re-screening"],
    [counts(cap(d, "geo_ip")), 1, known(cap(d, "geo_ip")), "IP geolocation"],
    [counts(cap(d, "vpn_detection")), 1, known(cap(d, "vpn_detection")), "VPN, proxy or Tor detection"],
    [counts(cap(d, "location_mismatch")), 1, known(cap(d, "location_mismatch")), "document, residence and IP country check"],
  ]);
}

function crypto(d) {
  const ws = cap(d, "wallet_screening"), kyt = cap(d, "kyt"), own = cap(d, "wallet_ownership"), tr = cap(d, "travel_rule");
  const on = (c) => c && ["yes", "add_on", "partial"].includes(c.status);
  const trNamed = tr && tr.route && tr.route !== "not_named";
  return points(d, [
    [on(ws), on(ws) && named(ws) && ws.status !== "partial" ? 1.5 : 0.5, known(ws), `wallet screening (${named(ws) ? ws.data_source : "source not named"})`],
    [counts(own) && (own.methods || []).some((m) => PARA83.includes(m)), 1, known(own), "wallet ownership check by an EBA para 83 method"],
    [on(kyt), on(kyt) && named(kyt) && kyt.status !== "partial" ? 1 : 0.5, known(kyt), `KYT (${named(kyt) ? kyt.data_source : "source not named"})`],
    [on(tr), on(tr) && trNamed && tr.status !== "partial" ? 1 : 0.5, known(tr), `Travel Rule (${trNamed ? tr.route : "route not named"})`],
  ]);
}

function breachWithin24m(d) {
  return INCIDENTS.filter((i) => i.slug === d.slug && i.counted !== false && /breach|security/i.test(i.type || "") &&
    (TODAY - new Date(i.date)) / 864e5 <= 730);
}

function data(d) {
  const certs = (d.certifications || []).filter((c) => c.status === "confirmed" && /27001|SOC ?2/i.test(c.name || ""));
  const [s, why, ev] = points(d, [
    [certs.length > 0, 1.5, (d.certifications || []).length > 0, "ISO/IEC 27001 or SOC 2 confirmed"],
    [counts(cap(d, "retention_controls")), 1, known(cap(d, "retention_controls")), "client-set retention and deletion"],
    [counts(cap(d, "data_residency")), 0.5, known(cap(d, "data_residency")), "data region choice"],
    [counts(cap(d, "subprocessors")), 0.5, known(cap(d, "subprocessors")), "public subprocessor list"],
    [counts(cap(d, "trust_page")), 0.5, known(cap(d, "trust_page")), "public security or trust page"],
  ]);
  if (s == null) return [s, why];
  const b = breachWithin24m(d);
  return b.length ? [clamp(s - 1), `${why}; -1 data breach in the last 24 months`, ev] : [s, why, ev];
}

function risk(d) {
  return points(d, ["risk_scoring", "source_of_funds", "reverification", "case_management", "audit_trail"].map((k) =>
    [counts(cap(d, k)), 1, known(cap(d, k)), k.replace(/_/g, " ")]));
}

// Pricing at volume: cheapest published option at 1,000 and 10,000 full checks a month (Budget KYC 1.0 method).
function item(d, ref) {
  const r = typeof ref === "string" ? { label: ref } : ref;
  const it = (d.pricing?.items || []).find((x) => x.label === r.label);
  if (!it) return null;
  const amounts = [...String(it.value).matchAll(/[$€£]\s?([\d,]+(?:\.\d+)?)/g)].map((m) => +m[1].replace(/,/g, ""));
  return amounts[r.pick ?? 0] ?? null;
}
function cheapest(d, b, n) {
  const toUsd = (v) => (b.currency === "USD" ? v : b.fx?.rate ? v * b.fx.rate : null);
  const xs = (b.options || []).map((opt) => {
    const parts = [...opt.check, ...(opt.per_user_monthly || [])].map((r) => item(d, r));
    if (parts.some((x) => x == null)) return null;
    const per = parts.reduce((a, x) => a + x, 0);
    const min = opt.minimum ? item(d, opt.minimum.item) ?? 0 : 0;
    const fee = opt.fee_on_top ? item(d, opt.fee_on_top) ?? 0 : 0;
    const usd = toUsd(Math.max(n * per, min) + fee);
    return usd == null ? null : { usd, plan: opt.plan };
  }).filter(Boolean);
  return xs.length ? xs.reduce((a, x) => (x.usd < a.usd ? x : a)) : null;
}
const band = (p) => (p <= 0.5 ? 5 : p <= 0.9 ? 4 : p <= 1.4 ? 3 : p <= 2.0 ? 2 : 1);
function price(d) {
  const b = d.budget;
  if (b?.options?.length) {
    const m = cheapest(d, b, 1000), l = cheapest(d, b, 10000);
    if (m && l) {
      const pm = m.usd / 1000, pl = l.usd / 10000;
      return [half((band(pm) + band(pl)) / 2), `$${pm.toFixed(2)} a check at 1,000 (${m.plan}), $${pl.toFixed(2)} at 10,000 (${l.plan})`, "vendor"];
    }
  }
  const [s, why, ev] = pricing(d);
  return s == null ? [2, "price on request"] : [Math.min(s, 2), `no published full-check price in budget data; ${why}`, ev];
}

function kyb(d) {
  return points(d, [
    [counts(cap(d, "kyb_registry")), 1, known(cap(d, "kyb_registry")), "registry lookup"],
    [counts(cap(d, "kyb_ubo")), 1.5, known(cap(d, "kyb_ubo")), "UBO discovery"],
    [counts(cap(d, "kyb_documents")), 0.5, known(cap(d, "kyb_documents")), "company documents"],
    [counts(cap(d, "kyb_monitoring")), 1, known(cap(d, "kyb_monitoring")), "business monitoring"],
  ]);
}

function integration(d) {
  const i = d.integration || {};
  const v = (x) => x && (x === true || x.status === "yes" || x.value === true);
  return points(d, [
    [v(i.sandbox), 1.5, !!i.sandbox, "sandbox or free trial"],
    [v(i.docs_public), 1, !!i.docs_public, "public API docs"],
    [v(i.sdk_web) && v(i.sdk_ios) && v(i.sdk_android), 1, !!i.sdk_web, "web, iOS and Android SDKs"],
    [counts(cap(d, "manual_review")), 1, known(cap(d, "manual_review")), "human review"],
  ]);
}

const FNS = { fraud, location, crypto, data, risk, pricing: price, kyb, integration };

export function eligibility(d) {
  const why = [];
  if (!d.score) why.push("no published review score");
  if (!counts(cap(d, "identity_verification"))) why.push("does not sell customer identity verification itself");
  const crypto = DATA_KEYS.some((k) => ["yes", "add_on", "partial"].includes(cap(d, k)?.status));
  if (!crypto) why.push("no crypto control (wallet screening, wallet ownership, KYT or Travel Rule)");
  return { ok: !why.length, why };
}

export function scoreCrypto(d) {
  const rows = RUBRIC.map(([key, criterion, weight]) => {
    const [score, note, evidence] = FNS[key](d);
    return { key, criterion, weight, score: score == null ? null : half(score), note: note || "", evidence: evidence ?? null };
  });
  const scored = rows.filter((r) => r.score != null);
  const w = scored.reduce((a, r) => a + r.weight, 0);
  const total = w ? Math.round((scored.reduce((a, r) => a + r.score * r.weight, 0) / w) * 10) / 10 : null;
  const raw = w ? scored.reduce((a, r) => a + r.score * r.weight, 0) / w : null;
  return { rows, total, raw, coverage: w };
}

// Tie rule: same unrounded score -> higher Fraud defence against account abuse ranks first.
const fraudOf = (x) => x.r.rows.find((r) => r.key === "fraud")?.score ?? 0;

if (import.meta.url === `file://${process.argv[1]}`) {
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
    const r = scoreCrypto(d);
    rows.push({ d, file, text, el, r, complete, oldRank: rank.indexOf(d.slug) + 1 || "" });
    if (only.length) {
      console.log(`\n${d.name}: overall ${d.score}, Crypto KYC ${r.total} (scored weight ${r.coverage}%)${el.ok ? "" : ` NOT ELIGIBLE: ${el.why.join("; ")}`}`);
      for (const x of r.rows) console.log(`  ${x.criterion.padEnd(36)} ${String(x.weight).padStart(3)}%  ${x.score ?? "n/d"}  ${x.note}`);
    }
  }
  const ranked = rows.filter((x) => x.el.ok && x.complete && x.r.total != null)
    .sort((a, b) => b.r.raw - a.r.raw || fraudOf(b) - fraudOf(a) || (a.oldRank || 99) - (b.oldRank || 99) || a.d.name.localeCompare(b.d.name))
    .slice(0, 10);
  ranked.forEach((x, i) => (x.newRank = i + 1));
  const head = ["slug", "name", "eligible", "data_complete", "old_rank", "new_rank", "overall_score", "crypto_score", "crypto_unrounded", "crypto_grade", "weight_scored", ...RUBRIC.map((r) => r[0]), "not_eligible_because", "notes"];
  const out = [head];
  for (const x of [...ranked, ...rows.filter((x) => !ranked.includes(x))]) {
    const by = Object.fromEntries(x.r.rows.map((r) => [r.key, r]));
    out.push([x.d.slug, x.d.name, x.el.ok ? "yes" : "no", x.complete ? "yes" : "no", x.oldRank, x.newRank || "", x.d.score, x.r.total ?? "", x.r.raw?.toFixed(3) ?? "", x.r.total != null ? grade(x.r.total) : "", x.r.coverage,
      ...RUBRIC.map(([k]) => by[k].score ?? ""), x.el.why.join("; "), x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")]);
  }
  if (!only.length) {
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-crypto-1.0.csv"), csv);
    console.log("rank  provider            overall  crypto  was  " + RUBRIC.map(([k]) => k).join(" "));
    for (const x of ranked) console.log(`${String(x.newRank).padStart(4)}  ${x.d.name.padEnd(18)} ${String(x.d.score).padStart(7)}  ${x.r.total.toFixed(1)} (${x.r.raw.toFixed(2)})  #${x.oldRank || "-"}  ${x.r.rows.map((r) => r.score ?? "-").join(" ")}`);
    const rest = rows.filter((x) => !ranked.includes(x)).map((x) => `${x.d.slug} (${x.complete ? x.el.why.join("; ") || "below top 10" : "crypto data missing"})`);
    console.log(`\nnot ranked (${rest.length}): ${rest.join(", ")}`);
    console.log("report: reports/rescore-crypto-1.0.csv");
  }
  if (process.argv.includes("--write")) {
    for (const x of rows) {
      let t = hoistHeader(x.text).replace(/\n# Crypto KYC score: generated by scripts\/rescore-crypto\.mjs[\s\S]*?# end Crypto KYC score\n/, "\n");
      t = t.replace(/\n(# IDV score: generated by scripts\/rescore-idv\.mjs, do not edit)\ncategory_scores:\n/, "\ncategory_scores:\n$1\n");
      if (ranked.includes(x)) {
        const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
        if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
          throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
        const block = [`# Crypto KYC score: generated by scripts/rescore-crypto.mjs, do not edit`, ...head, `  ${KEY}:`,
          `    score: ${x.r.total.toFixed(1)}`, `    unrounded: ${x.r.raw.toFixed(3)}`, `    grade: ${grade(x.r.total)}`, `    methodology: crypto-kyc-1.0`, `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    breakdown:`,
          ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score ?? "null"}`,
            `      note: ${JSON.stringify(r.note)}`, `      evidence: ${r.evidence ?? "null"}`]), `# end Crypto KYC score`].join("\n");
        t = t.replace(/\n*$/, "\n") + block + "\n";
        if (yaml.load(t).category_scores?.[KEY]?.score !== +x.r.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      }
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log("wrote category_scores." + KEY);
  }
}
