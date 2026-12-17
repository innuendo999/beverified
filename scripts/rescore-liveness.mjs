// Scores the liveness ranking on Liveness 1.1 (docs/scoring-liveness.md, section 4) from the provider records:
// liveness{} (lab letters, IAD step, DHS RIVR PAD aliases, retention, consent, WCAG, face search, own price),
// certifications[] (FIDO Face, trust frameworks, ISO/IEC 27001, SOC 2), capabilities, integration, pricing, incidents.
// node scripts/rescore-liveness.mjs             -> reports/rescore-liveness-1.1.csv + summary (records unchanged)
// node scripts/rescore-liveness.mjs facetec ... -> only these slugs, prints the breakdown
// node scripts/rescore-liveness.mjs --write     -> adds a generated category_scores.liveness-detection block to each scored record
// Each block also stores where the points come from (evidence_share) and the rank range when any one weight moves
// 5 points up or down (rank_range); the ranking page reads both from the record.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { grade } from "./rescore.mjs";
import { hoistHeader, writeRecord } from "./lib/score-blocks.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/_data/providers");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const KEY = "liveness-detection";
const TODAY = new Date(process.env.LIVENESS_TODAY || new Date().toISOString().slice(0, 10));
const INCIDENTS = yaml.load(fs.readFileSync(path.join(root, "src/_data/incidents.yml"), "utf8")).items || [];
const months = (d) => (TODAY - new Date(d)) / 864e5 / 30.44;
const st = (d, top, k) => ((d[top] || {})[k] || {}).status;
const yes = (o) => o && o.status === "yes";
const LV = (d) => d.liveness || {};
const confirmed = (d) => (d.certifications || []).filter((c) => c.status === "confirmed");
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthYear = (iso) => `${MON[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;
const cap1 = (s) => (/^[a-z][A-Z]/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1));

export const RUBRIC = [
  ["pad", "Presentation attack defence", 25],
  ["iad", "Injection and deepfake defence", 25],
  ["users", "Genuine users", 20],
  ["assurance", "Independent assurance", 10],
  ["data", "Biometric data and security", 10],
  ["integration", "Integration and reuse", 5],
  ["pricing", "Pricing transparency", 5],
];
const STEP = { 3: 5, 2: 4.5, 1: 3.5 };

// Every criterion returns [score, note, parts]; parts split the score into points backed by independent evidence
// (lab letters, DHS RIVR, FIDO, registers), the vendor's own pages, and base points given with no evidence.
function fit(score, ind, ven, base) {
  const t = ind + ven + base;
  const f = t ? score / t : 0;
  return { independent: ind * f, vendor: ven * f, base: base * f };
}
const fido = (d) => confirmed(d).find((c) => c.program === "fido_face");
const rivr = (d) => [LV(d).rivr_pad_passive, LV(d).rivr_pad_active].filter(Boolean);

function pad(d) {
  const why = [];
  let best = 1.5;
  const p = LV(d).pad;
  if (p && STEP[p.level]) {
    let s = STEP[p.level];
    const m = p.tested ? months(p.tested) : 0;
    if (m > 36) s -= 1; else if (m > 24) s -= 0.5;
    best = s;
    why.push(`${p.lab} Level ${p.level}${p.tested ? ` (${monthYear(p.tested)})` : ""}${m > 24 ? `, tested version ${Math.floor(m)} months old` : ""}`);
  }
  const f = fido(d);
  if (f && STEP[f.level || 1] > best) { best = STEP[f.level || 1]; why.push(`FIDO Face Level ${f.level || 1}`); }
  if (rivr(d).some((r) => r.apcer_met)) { best += 0.5; why.push(`DHS RIVR APCER threshold met (${rivr(d).filter((r) => r.apcer_met).map((r) => r.alias).join(", ")})`); }
  const s = Math.max(1.5, Math.min(5, best));
  return [s, why.join(", ") || "no lab letter that counts", s > 1.5 ? fit(s, s, 0, 0) : fit(s, 0, 0, s)];
}

function iad(d) {
  const i = LV(d).iad;
  const s = i?.step ?? 1.5;
  const ind = s >= 4, base = s <= 1.5;
  return [s, i?.note || "no injection defence documented", fit(s, ind ? s : 0, !ind && !base ? s : 0, base ? s : 0)];
}

function users(d) {
  const why = [];
  let ind = 0, ven = 0;
  const r = rivr(d);
  if (LV(d).pad?.bpcer_public || r.some((x) => x.bpcer_met)) { ind += 1; why.push("independent BPCER public"); }
  if (r.some((x) => x.bpcer_met)) { ind += 0.5; why.push("DHS RIVR BPCER threshold met"); }
  if (fido(d)) { ind += 1; why.push("FIDO Face false reject testing"); }
  if (st(d, "integration", "sdk_web") === "yes") { ven += 0.5; why.push("web capture"); }
  if (["yes", "add_on"].includes(st(d, "capabilities", "manual_review"))) { ven += 0.5; why.push("human review fallback"); }
  if (yes(LV(d).wcag)) { ven += 0.5; why.push("WCAG conformance stated"); }
  const s = Math.min(5, 2 + ind + ven);
  return [s, why.join(", ") || "no evidence on genuine users", fit(s, ind, ven, 2)];
}

const FRAMEWORKS = [["UK DIATF", /DIATF|DVSTF|Digital Verification Serv|UK DVS/], ["ETSI TS 119 461", /119 ?461/], ["Kantara IAL2", /Kantara|IAL ?2|800-63/]];
function assurance(d) {
  const fw = FRAMEWORKS.filter(([, re]) => confirmed(d).some((c) => re.test(c.name))).map(([l]) => l);
  const pts = fw.length ? 2 + (fw.length > 1 ? 1 : 0) : 0;
  const s = Math.min(5, 1.5 + pts);
  return [s, fw.length ? `confirmed on a register: ${fw.join(", ")}` : "no trust framework certification", fit(s, pts, 0, 1.5)];
}

function data(d) {
  const why = [];
  let ind = 0, ven = 0;
  if (yes(LV(d).retention)) { ven += 1.5; why.push("retention and deletion documented"); }
  const dep = st(d, "capabilities", "deployment");
  if (["yes", "partial"].includes(st(d, "capabilities", "data_residency")) || ["on_prem", "cloud_and_on_prem"].includes(dep)) { ven += 1; why.push("region choice or on-premises"); }
  if (yes(LV(d).consent)) { ven += 0.5; why.push("consent capture"); }
  const sec = (d.certifications || []).filter((c) => /27001|SOC 2/.test(c.name) && !/27001:2013/.test(c.name));
  if (sec.some((c) => c.status === "confirmed")) { ind += 1; why.push("ISO/IEC 27001 or SOC 2 confirmed"); }
  else if (sec.length) { ven += 0.5; why.push("ISO/IEC 27001 or SOC 2 vendor-stated"); }
  const inc = INCIDENTS.filter((x) => x.slug === d.slug && x.counted !== false && months(String(x.date)) <= 24);
  inc.forEach((x) => why.push(`incident ${x.date}`));
  const s = Math.max(1, Math.min(5, 1.5 + ind + ven - inc.length));
  return [s, why.join(", ") || "nothing documented", fit(s, ind, ven, 1.5)];
}

function integration(d) {
  const why = [];
  let pts = 0;
  const it = (k) => st(d, "integration", k);
  if (it("docs_public") === "yes") { pts += 1; why.push("public API docs"); }
  const sdks = ["sdk_web", "sdk_ios", "sdk_android"].filter((k) => it(k) === "yes").length;
  if (sdks === 3) { pts += 1; why.push("web, iOS and Android SDKs"); } else if (sdks === 2) { pts += 0.5; why.push("two of three SDKs"); }
  if (it("sandbox") === "yes") { pts += 1; why.push("self-serve sandbox"); } else if (it("sandbox") === "partial") { pts += 0.5; why.push("sandbox on request"); }
  if (st(d, "capabilities", "reverification") === "yes") { pts += 0.5; why.push("re-verification"); }
  if (yes(LV(d).face_search)) { pts += 0.5; why.push("1:N face search"); }
  const s = Math.min(5, 1 + pts);
  return [s, why.join(", ") || "nothing documented", fit(s, 0, pts, 1)];
}

function pricing(d) {
  if (yes(LV(d).priced_alone)) return [5, "liveness priced as its own item", fit(5, 0, 5, 0)];
  const m = (d.pricing?.model || {}).published;
  const s = { core: 4, partial: 3 }[m] || 2;
  return [s, { 4: "liveness priced inside a published bundle", 3: "some modules priced, liveness not" }[s] || "price on request", s > 2 ? fit(s, 0, s, 0) : fit(s, 0, 0, s)];
}

const FN = { pad, iad, users, assurance, data, integration, pricing };

export function eligibility(d) {
  const why = [];
  if (d.status && d.status !== "published") why.push("no published review");
  if (st(d, "capabilities", "liveness") !== "yes") why.push("does not sell liveness");
  return { ok: !why.length, why };
}

export function scoreLiveness(d, weights = Object.fromEntries(RUBRIC.map(([k, , w]) => [k, w]))) {
  const rows = RUBRIC.map(([key, name]) => {
    const [score, note, parts] = FN[key](d);
    return { key, criterion: name, weight: weights[key], score, note: cap1(note), parts };
  });
  const W = rows.reduce((a, r) => a + r.weight, 0);
  const raw = rows.reduce((a, r) => a + r.weight * r.score, 0) / W;
  const share = {};
  for (const b of ["independent", "vendor", "base"]) share[b] = rows.reduce((a, r) => a + r.weight * r.parts[b], 0) / W;
  return { rows, raw, total: Math.round((raw + 1e-9) * 10) / 10, share };
}

// Rank by the rounded score, then by the unrounded score (owner, 1 Dec 2026: Veridas above Persona at 3.2).
const order = (list) => [...list].sort((a, b) => b.total - a.total || b.raw - a.raw || a.d.name.localeCompare(b.d.name));

export function rankRanges(records) {
  const base = Object.fromEntries(RUBRIC.map(([k, , w]) => [k, w]));
  const ranges = Object.fromEntries(records.map((d) => [d.slug, [Infinity, -Infinity]]));
  const scenarios = [base];
  for (const [k] of RUBRIC) for (const dl of [-5, 5]) scenarios.push({ ...base, [k]: base[k] + dl });
  for (const w of scenarios) {
    order(records.map((d) => ({ d, ...scoreLiveness(d, w) }))).forEach((x, i) => {
      const r = ranges[x.d.slug];
      r[0] = Math.min(r[0], i + 1); r[1] = Math.max(r[1], i + 1);
    });
  }
  return ranges;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const rank = (yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8"))[KEY]?.providers || []).map((p) => p.slug);
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".yml")).sort()) {
    const file = path.join(dir, f);
    const text = fs.readFileSync(file, "utf8");
    const d = yaml.load(text);
    const el = eligibility(d);
    if (!el.ok) continue;
    rows.push({ d, file, text, el, oldRank: rank.indexOf(d.slug) + 1 || "", ...scoreLiveness(d) });
  }
  const ranked = order(rows);
  ranked.forEach((x, i) => (x.newRank = i + 1));
  const ranges = rankRanges(rows.map((x) => x.d));
  const pct = (x) => Object.fromEntries(Object.entries(x.share).map(([k, v]) => [k, Math.round((100 * v) / x.raw)]));
  for (const x of ranked) {
    x.pct = pct(x);
    x.pct.base = 100 - x.pct.independent - x.pct.vendor;
    x.range = ranges[x.d.slug];
  }
  if (only.length) {
    for (const x of ranked.filter((x) => only.includes(x.d.slug))) {
      console.log(`\n${x.d.name}: Liveness ${x.total} (#${x.newRank}, range #${x.range[0]} to #${x.range[1]}), lab or register ${x.pct.independent}%, vendor ${x.pct.vendor}%, base ${x.pct.base}%`);
      for (const r of x.rows) console.log(`  ${r.criterion.padEnd(32)} ${String(r.weight).padStart(3)}%  ${r.score}  ${r.note}`);
    }
  } else {
    const head = ["slug", "name", "old_rank", "new_rank", "liveness_score", "unrounded", "grade", ...RUBRIC.map((r) => r[0]), "from_lab_or_register_pct", "vendor_pct", "base_pct", "rank_low", "rank_high", "notes"];
    const out = [head, ...ranked.map((x) => [x.d.slug, x.d.name, x.oldRank, x.newRank, x.total.toFixed(1), x.raw.toFixed(3), grade(x.total), ...x.rows.map((r) => r.score),
      x.pct.independent, x.pct.vendor, x.pct.base, x.range[0], x.range[1], x.rows.map((r) => `${r.key}: ${r.note}`).join(" | ")])];
    const csv = out.map((r) => r.map((c) => (/[",;\n|]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";
    fs.writeFileSync(path.join(root, "reports/rescore-liveness-1.1.csv"), csv);
    console.log("rank  provider            Liveness  was  lab%  range    " + RUBRIC.map(([k]) => k).join(" "));
    for (const x of ranked) console.log(`${String(x.newRank).padStart(4)}  ${x.d.name.padEnd(18)} ${x.total.toFixed(1).padStart(6)}  ${String(x.oldRank ? "#" + x.oldRank : "-").padStart(4)}  ${String(x.pct.independent).padStart(3)}%  #${x.range[0]}-#${x.range[1]}  ${x.rows.map((r) => r.score).join(" ")}`);
    console.log("report: reports/rescore-liveness-1.1.csv");
  }
  if (process.argv.includes("--write")) {
    for (const x of rows) {
      let t = hoistHeader(x.text).replace(/\n# Liveness score: generated by scripts\/rescore-liveness\.mjs[\s\S]*?# end Liveness score\n/, "\n");
      // Keep the shared category_scores header outside other writers' markers, so their --write cannot take it.
      t = t.replace(/\n(# [A-Za-z]+ score: generated by scripts\/rescore-[a-z-]+\.mjs, do not edit)\ncategory_scores:\n/, "\ncategory_scores:\n$1\n");
      const head = /^category_scores:/m.test(t) ? [] : ["category_scores:"];
      if (!head.length && t.slice(t.search(/^category_scores:/m)).split("\n").slice(1).some((l) => /^[^\s#]/.test(l)))
        throw new Error(`${x.d.slug}: category_scores is not the last key; move it to the end first`);
      const r2 = (v) => Math.round(v * 100) / 100;
      const block = [`# Liveness score: generated by scripts/rescore-liveness.mjs, do not edit`, ...head, `  ${KEY}:`,
        `    score: ${x.total.toFixed(1)}`, `    grade: ${grade(x.total)}`, `    methodology: liveness-1.1`, `    scored: '${TODAY.toISOString().slice(0, 10)}'`,
        `    unrounded: ${x.raw.toFixed(3)}`,
        `    evidence_share: {independent: ${x.pct.independent}, vendor: ${x.pct.vendor}, base: ${x.pct.base}}`,
        `    rank_range: [${x.range[0]}, ${x.range[1]}]`, `    breakdown:`,
        ...x.rows.flatMap((r) => [`    - criterion: ${JSON.stringify(r.criterion)}`, `      weight: ${r.weight}`, `      score: ${r.score}`,
          `      note: ${JSON.stringify(r.note)}`, `      parts: {independent: ${r2(r.parts.independent)}, vendor: ${r2(r.parts.vendor)}, base: ${r2(r.parts.base)}}`]), `# end Liveness score`].join("\n");
      t = t.replace(/\n*$/, "\n") + block + "\n";
      if (yaml.load(t).category_scores?.[KEY]?.score !== +x.total.toFixed(1)) throw new Error(`${x.d.slug}: block not readable`);
      writeRecord(x.file, x.text, t, KEY);
    }
    console.log("wrote category_scores." + KEY);
  }
}
