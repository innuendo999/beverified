// Scores the Age Verification ranking on Age Verification 1.0 (docs/scoring-age-verification.md, v3 weights) from the provider records.
// node scripts/rescore-age.mjs             -> reports/rescore-age-1.0.csv + summary (records unchanged)
// node scripts/rescore-age.mjs yoti ...    -> only these slugs, prints the breakdown
// node scripts/rescore-age.mjs --write     -> adds a generated category_scores.age-verification block to each ranked record
// Rules that differ from Crypto KYC 1.0: a feature we can't find earns no points and its weight is NOT shared out
// (an unknown criterion scores the base 1); `partial` earns nothing; sub-scores never fall below 1.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { pricing, grade } from "./rescore.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "age-verification";
const TODAY = new Date(process.env.AGE_TODAY || new Date().toISOString().slice(0, 10));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const half = (x) => Math.round(x * 2) / 2;
const clamp = (x) => Math.max(1, Math.min(5, x));
const cap = (d, k) => (d.capabilities || {})[k];
const yes = (c) => c && c.status === "yes";
const certs = (d) => d.certifications || [];
const confirmed = (c) => c.status === "confirmed" || !!c.seen_under_nda;

export const METHODS = [
  ["age_facial_estimation", "facial estimation"], ["age_document", "photo ID"], ["age_open_banking", "open banking"],
  ["age_mobile_operator", "mobile operator"], ["age_credit_card", "credit card"], ["age_digital_id", "digital ID"],
  ["age_email_estimation", "email estimation"], ["age_database", "database or transactional data"],
];
// Providers with the Age Verification 1.0 data collected (scripts/age-data/batch-1.json); others are not scored.
const DATA_KEYS = ["age_step_up", "age_liveness", "age_challenge_age", "age_signal_only"];

export const RUBRIC = [
  ["methods", "Accepted methods and fallback", 20],
  ["robustness", "Robustness against circumvention", 25],
  ["assurance", "Independent assurance", 25],
  ["privacy", "Privacy and data minimisation", 15],
  ["pricing", "Pricing at volume", 5],
  ["integration", "Integration, appeals and audit evidence", 10],
];

const sum = (list) => {
  const got = list.filter(([ok]) => ok);
  const p = got.reduce((a, [, w]) => a + w, 0);
  return [p, got.map(([, w, l]) => `${l} (+${w})`).join(", ") || "none found"];
};

const own = (c) => yes(c) && (!c.run_by || c.run_by === "own");
const partnerOrAddOn = (c) => c && (c.status === "add_on" || (c.status === "yes" && c.run_by && c.run_by !== "own"));

function methods(d) {
  const m = METHODS.map(([k, l]) => [own(cap(d, k)) ? 0.75 : partnerOrAddOn(cap(d, k)) ? 0.35 : 0, l]).filter(([w]) => w);
  const mp = Math.min(3, m.reduce((a, [w]) => a + w, 0));
  const [p, why] = sum([[yes(cap(d, "age_step_up")), 1, "automatic step-up"], [yes(cap(d, "age_reusable")), 0.5, "reusable result"]]);
  return [clamp(1 + mp + p), `${m.length} methods (${m.map(([w, l]) => `${l} +${w}`).join(", ") || "none"}; capped at 3); ${why}`, "vendor"];
}

function robustness(d) {
  const pad = certs(d).some((c) => confirmed(c) && /30107|PAD|iBeta|BixeLab/i.test(c.name) && /age estimation/i.test(c.what || ""));
  const [p, why] = sum([
    [yes(cap(d, "age_liveness")), 1, "liveness in age estimation"],
    [yes(cap(d, "age_liveness")) && pad, 0.5, "PAD letter naming the age SDK"],
    [yes(cap(d, "injection_detection")), 1, "injection or virtual camera detection"],
    [yes(cap(d, "age_challenge_age")), 1.5, "challenge age or buffer"],
    [yes(cap(d, "age_document")) && yes(cap(d, "doc_forensics")), 0.5, "document forensics"],
  ]);
  return [clamp(1 + p), why, "vendor"];
}

function incidentHit(d) {
  const since = new Date(TODAY); since.setDate(since.getDate() - 730);
  // Spec 5: only incidents that exposed age-check or ID data (ID images, selfies, biometrics, dates of birth) count here.
  const idData = (i) => (i.data || []).some((x) => /\bID\b|document|biometric|selfie|face|date of birth|age/i.test(String(x)));
  return INCIDENTS.some((i) => i.slug === d.slug && i.counted !== false && /breach|security|exposure/.test(i.type || "") && idData(i) && new Date(i.date) >= since);
}

function assurance(d) {
  const cs = certs(d);
  const ageCert = cs.filter((c) => /ACCS 1|27566|PAS ?1296/i.test(c.name));
  const kjm = cs.filter((c) => /KJM/i.test(c.name));
  const [p, why] = sum([
    [ageCert.some(confirmed), 2, "age assurance certificate confirmed"],
    [!ageCert.some(confirmed) && ageCert.length > 0, 1, "age assurance certificate, vendor-stated"],
    [cs.some((c) => /NIST FATE/i.test(c.name) && confirmed(c)), 1.5, "NIST FATE AEV results under its name"],
    [cs.some((c) => /Arcom/i.test(c.name) && confirmed(c)), 1, "Arcom standard audit"],
    [kjm.some(confirmed), 0.5, "KJM approval confirmed"],
    [!kjm.some(confirmed) && kjm.length > 0, 0.25, "KJM approval, vendor-stated"],
    [cs.some((c) => /AATT|Age Assurance Technology Trial/i.test(c.name) && confirmed(c)), 0.5, "Australian trial assessment"],
    [yes(cap(d, "age_digital_id")) && cs.some((c) => /DVS|DIATF/i.test(c.name) && confirmed(c)), 0.5, "UK DVS register entry"],
  ]);
  const hit = incidentHit(d);
  return [clamp(1 + Math.min(4, p) - (hit ? 1 : 0)), why + (hit ? "; security incident in 24 months (-1)" : ""), "mixed"];
}

function privacy(d) {
  const iso = certs(d).some((c) => confirmed(c) && /27001|SOC ?2/i.test(c.name));
  const [p, why] = sum([
    [yes(cap(d, "age_signal_only")), 1, "over or under result only"],
    [yes(cap(d, "age_image_retention")) || yes(cap(d, "retention_controls")), 1, "deletion or retention stated"],
    [yes(cap(d, "age_on_device")), 1, "estimation on the device"],
    [yes(cap(d, "age_double_blind")), 0.5, "double-blind or zero-knowledge route"],
    [iso, 0.5, "ISO/IEC 27001 or SOC 2 confirmed"],
  ]);
  return [clamp(1 + p), why, "mixed"];
}

function price(d) {
  const ap = cap(d, "age_price");
  if (yes(ap) && ap.per_check != null) {
    const usd = ap.currency === "USD" ? ap.per_check : null; // other currencies: add a dated rate before scoring
    if (usd != null) {
      const s = usd <= 0.1 ? 5 : usd <= 0.25 ? 4 : usd <= 0.5 ? 3 : usd <= 1 ? 2 : 1;
      return [s, `published age price ${ap.currency} ${ap.per_check} per check (${ap.volume || "volume not stated"})`, "vendor"];
    }
  }
  const [v, why] = pricing(d);
  const published = (d.pricing?.items || []).length > 0;
  if (!published) return [1, "no published price", "vendor"];
  return [Math.min(3, v ?? 1), `no published age price; KYC pricing ${v} capped at 3 (${why || ""})`, "vendor"];
}

function integration(d) {
  const i = d.integration || {};
  const v = (x) => x && (x === true || x.status === "yes" || x.value === true);
  const [p, why] = sum([
    [v(i.sandbox), 1, "sandbox or free trial"],
    [v(i.no_code), 1, "no-code or hosted page"],
    [v(i.sdk_web) && v(i.sdk_ios) && v(i.sdk_android), 0.5, "web, iOS and Android SDKs"],
    [yes(cap(d, "age_appeal")) || yes(cap(d, "manual_review")), 1, "appeal or human review"],
    [yes(cap(d, "audit_trail")), 0.5, "exportable audit trail"],
  ]);
  return [clamp(1 + p), why, "vendor"];
}

const FNS = { methods, robustness, assurance, privacy, pricing: price, integration };

export function eligibility(d) {
  const why = [];
  if (!d.score) why.push("no published review score");
  // docs/scoring-v3.1.md rule 4: Quantexa, Verified, VerifyMy and Paravision kept v3.0 until their category had its own
  // methodology. Age Verification 1.0 is that methodology, so a v3.0 specialist is ranked here once its facts are
  // re-checked (last_verified within 90 days); its overall review score is not changed.
  const SPECIALISTS = ["verifymy", "paravision", "verified", "quantexa"];
  const fresh = d.last_verified && (TODAY - new Date(d.last_verified)) / 864e5 <= 90;
  if (d.methodology && d.methodology !== "v3.1" && !(SPECIALISTS.includes(d.slug) && fresh)) why.push(`review on ${d.methodology}, needs a re-check`);
  // Spec section 4, rule 3 (22 Dec 2026): a named partner in the same contract (`status: yes`, `run_by: <name>`) counts for
  // entry; an add-on does not. Points stay 0.75 own, 0.35 partner.
  const entryMethods = METHODS.filter(([k]) => yes(cap(d, k))).length;
  if (entryMethods < 2) why.push(`${entryMethods} accepted method(s) run by the vendor or a named partner in the same contract, needs 2`);
  return { ok: !why.length, why };
}

export function scoreAge(d) {
  const rows = RUBRIC.map(([key, criterion, weight]) => {
    const [score, note, evidence] = FNS[key](d);
    return { key, criterion, weight, score: half(score), note: note || "", evidence: evidence ?? null };
  });
  const raw = rows.reduce((a, r) => a + r.score * r.weight, 0) / 100;
  return { rows, raw, total: Math.round(raw * 10) / 10 };
}

const robOf = (x) => x.r.rows.find((r) => r.key === "robustness").score;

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
    const r = scoreAge(d);
    rows.push({ d, file, text, el, r, complete, oldRank: rank.indexOf(d.slug) + 1 || "" });
    if (only.length) {
      console.log(`\n${d.name}: overall ${d.score}, Age ${r.total}${el.ok ? "" : ` NOT ELIGIBLE: ${el.why.join("; ")}`}`);
      for (const x of r.rows) console.log(`  ${x.criterion.padEnd(42)} ${String(x.weight).padStart(3)}%  ${x.score}  ${x.note}`);
    }
  }
  const ranked = rows.filter((x) => x.el.ok && x.complete)
    .sort((a, b) => b.r.raw - a.r.raw || robOf(b) - robOf(a) || (a.oldRank || 99) - (b.oldRank || 99) || a.d.name.localeCompare(b.d.name)); // every eligible provider, not only the top 10 (full-list page, owner, 16 Dec 2026)
  ranked.forEach((x, i) => (x.newRank = i + 1));
  const head = ["slug", "name", "eligible", "data_complete", "old_rank", "new_rank", "overall_score", "age_score", "age_unrounded", "age_grade", ...RUBRIC.map((r) => r[0]), "not_eligible_because", "notes"];
  const out = [head];
  for (const x of [...ranked, ...rows.filter((x) => !ranked.includes(x))]) {
    const by = Object.fromEntries(x.r.rows.map((r) => [r.key, r]));
    out.push([x.d.slug, x.d.name, x.el.ok ? "yes" : "no", x.complete ? "yes" : "no", x.oldRank, x.newRank || "", x.d.score, x.r.total, x.r.raw.toFixed(3), grade(x.r.total),
      ...RUBRIC.map(([k]) => by[k].score), x.el.why.join("; "), x.r.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")]);
  }
  if (!only.length) {
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-age-1.0.csv"), csv);
    console.log("rank  provider            overall  age          was  " + RUBRIC.map(([k]) => k).join(" "));
    for (const x of ranked) console.log(`${String(x.newRank).padStart(4)}  ${x.d.name.padEnd(18)} ${String(x.d.score).padStart(7)}  ${x.r.total.toFixed(1)} (${x.r.raw.toFixed(3)})  #${x.oldRank || "-"}  ${x.r.rows.map((r) => r.score).join(" ")}`);
    const rest = rows.filter((x) => !ranked.includes(x)).map((x) => `${x.d.slug} (${x.complete ? x.el.why.join("; ") || "not eligible" : "age data missing"})`);
    console.log(`\nnot ranked (${rest.length}): ${rest.join(", ")}`);
    console.log("report: reports/rescore-age-1.0.csv");
  }
  if (process.argv.includes("--write")) {
    for (const x of rows) {
      let t = hoistHeader(x.text).replace(/\n# Age verification score: generated by scripts\/rescore-age\.mjs[\s\S]*?# end Age verification score\n/, "\n");
      if (ranked.includes(x)) {
        const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
        if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
          throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
        const block = [`# Age verification score: generated by scripts/rescore-age.mjs, do not edit`, ...head, `  ${KEY}:`,
          `    score: ${x.r.total.toFixed(1)}`, `    unrounded: ${x.r.raw.toFixed(3)}`, `    grade: ${grade(x.r.total)}`, `    methodology: age-verification-1.0`, `    scored: '${TODAY.toISOString().slice(0, 10)}'`, `    breakdown:`,
          ...x.r.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score}`,
            `      note: ${JSON.stringify(r.note)}`, `      evidence: ${r.evidence ?? "null"}`]), `# end Age verification score`].join("\n");
        t = t.replace(/\n*$/, "\n") + block + "\n";
        if (yaml.load(t).category_scores?.[KEY]?.score !== +x.r.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      }
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log("wrote category_scores." + KEY);
  }
}
