// View for /publications/kyc-automation-for-banks/ (owner asked for the refresh on 2026-12-10).
// 1. Stack map: which KYC steps each reviewed provider says it covers, read from capabilities{} in the
//    provider records (the same keys the AML, KYB and IDV matrices use). No value is retyped here.
// 2. Enforcement examples: findings picked by id and pin from src/_data/enforcement.yml (AML Fines Tracker).
import fs from "node:fs";
import yaml from "js-yaml";
import { CAP_LABELS, CAP_STATUS } from "../_lib/capabilities.js";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthLabel = (s) => { const [y, m] = String(s).split("-").map(Number); return m ? `${LONG[m - 1]} ${y}` : String(y); };
const day = (iso) => { const [y, m, d] = String(iso).split("-"); return `${Number(d)} ${MON[Number(m) - 1]} ${y}`; };
const SYM = { USD: "$", GBP: "£", EUR: "€" };
const money = (a) => (SYM[a.currency] || "") + Number(a.value).toLocaleString("en-US") + (SYM[a.currency] ? "" : " " + a.currency);

// The KYC steps a bank automates, in process order, mapped to one capabilities{} key each.
const STEPS = [
  { key: "identity_verification", short: "Identity checks", label: CAP_LABELS.identity_verification },
  { key: "kyb_registry", short: "Company data", label: CAP_LABELS.kyb_registry },
  { key: "sanctions_pep", short: "Sanctions & PEP", label: CAP_LABELS.sanctions_pep },
  { key: "risk_scoring", short: "Risk scoring", label: "Customer risk scoring" },
  { key: "case_management", short: "Case management", label: CAP_LABELS.case_management },
  { key: "ongoing_monitoring", short: "Ongoing monitoring", label: "Ongoing customer monitoring" },
  { key: "transaction_monitoring", short: "Transaction monitoring", label: CAP_LABELS.transaction_monitoring },
];

// Cell words. A key missing from a record means we have not checked it for that provider:
// it is shown apart from "Not disclosed" (checked, nothing published).
const cellFor = (cap) => {
  if (!cap) return { s: "unchecked", text: "Not checked" };
  const s = typeof cap === "object" ? cap.status : cap;
  if (s === "yes") return { s: "yes", text: "Yes" };
  if (s === "add_on") return { s: "add_on", text: "Add-on", note: cap.note || "" };
  if (s === "partial" || s === "beta") return { s: "partial", text: CAP_STATUS[s][1], note: cap.note || "" };
  if (s === "no") return { s: "no", text: "No" };
  return { s: "nd", text: "Not disclosed" };
};

const TABLE_SOURCES = [
  { key: "aml/banks", take: null, label: "AML for Banks" },
  { key: "e-kyc", take: 3, label: "eKYC" },
];

const ENFORCEMENT_PICKS = [
  // [enforcement item id, finding pin, the step the finding is about, optional text match when a pin holds several findings]
  ["fca-final-notice-730427", "¶2.5, p. 2", "Onboarding data"],
  ["cssf-alipay-europe-2025-05", "pp. 2-3", "Remote onboarding"],
  ["nydfs-2026-10-15-seb", "¶ 58", "Screening system outage"],
  ["fincen-2026-02", "p. 17", "Gaps in automated monitoring"],
  ["occ-aa-enf-2025-21", "Art. II, pp. 2-4", "Alerts closed automatically", "closed automatically"],
];

export default function () {
  const rankings = yaml.load(fs.readFileSync(new URL("./rankings.yml", import.meta.url), "utf8")) || {};
  const rankedIn = {};
  for (const [k, r] of Object.entries(rankings)) {
    const list = Array.isArray(r) ? r : r?.providers || [];
    list.forEach((p, i) => {
      const slug = typeof p === "string" ? p : p?.slug;
      if (slug) (rankedIn[slug] ||= []).push({ key: k, rank: i + 1, title: r?.title || r?.name || k });
    });
  }

  const dir = new URL("./providers/", import.meta.url);
  const rows = [];
  const months = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
    const p = yaml.load(fs.readFileSync(new URL(f, dir), "utf8"));
    if (!p || p.status !== "published" || !p.capabilities) continue;
    const c = p.capabilities;
    const cells = STEPS.map((st) => ({ key: st.key, ...cellFor(c[st.key]) }));
    if (!cells.some((x) => x.s === "yes" || x.s === "add_on" || x.s === "partial")) continue;
    const dep = typeof c.deployment === "object" ? c.deployment.status : c.deployment;
    if (c.checked) months.push(String(c.checked).slice(0, 7));
    rows.push({
      slug: p.slug, name: p.name, cells,
      yes: cells.filter((x) => x.s === "yes").map((x) => x.key),
      addon: cells.filter((x) => x.s === "add_on" || x.s === "partial").map((x) => x.key),
      onPrem: dep === "on_prem" || dep === "cloud_and_on_prem",
      checked: c.checked ? monthLabel(String(c.checked).slice(0, 7)) : "",
      checkedIso: c.checked ? String(c.checked).slice(0, 7) : "",
    });
  }
  rows.sort((a, b) => a.name.localeCompare(b.name));
  months.sort();
  const all = rows.filter((r) => r.yes.length === STEPS.length).length;
  const onPrem = rows.filter((r) => r.onPrem).length;
  const perStep = Object.fromEntries(STEPS.map((st) => [st.key, rows.filter((r) => r.yes.includes(st.key)).length]));

  // The table shows 10 providers picked by rule from our rankings (owner, 2026-12-10): every provider in the
  // AML software for banks ranking (screening and monitoring side) plus the top 3 eKYC providers (identity side),
  // in ranking order. The counts above stay over all reviewed providers.
  const bySlug = Object.fromEntries(rows.map((r) => [r.slug, r]));
  const listOf = (k) => { const r = rankings[k]; return (Array.isArray(r) ? r : r?.providers || []).map((p) => (typeof p === "string" ? p : p?.slug)); };
  const titleOf = (k) => rankings[k]?.title || rankings[k]?.name || k;
  const table = [];
  for (const { key, take, label } of TABLE_SOURCES) {
    listOf(key).slice(0, take ?? undefined).forEach((slug, i) => {
      if (!bySlug[slug] || table.some((t) => t.slug === slug)) return;
      table.push({ ...bySlug[slug], rankKey: key, rank: i + 1, rankLabel: label, rankUrl: `/providers/${key}/` });
    });
  }

  const tableMonths = table.map((r) => r.checkedIso).filter(Boolean).sort();

  const enf = yaml.load(fs.readFileSync(new URL("./enforcement.yml", import.meta.url), "utf8"));
  const regs = (yaml.load(fs.readFileSync(new URL("./regulators.yml", import.meta.url), "utf8")) || {}).items || {};
  const byId = Object.fromEntries((enf.items || []).map((it) => [it.id, it]));
  const cases = ENFORCEMENT_PICKS.map(([id, pin, step, match]) => {
    const it = byId[id];
    if (!it) throw new Error(`kycAutomationView: enforcement item ${id} not found`);
    const f = (it.findings || []).find((x) => x.pin === pin && (!match || x.text.includes(match)));
    if (!f) throw new Error(`kycAutomationView: finding ${pin} not found in ${id}`);
    const reg = regs[it.regulator] || { short: it.regulator };
    return {
      id, step, firm: it.firm, reg: reg.short, date: day(it.date), iso: String(it.date),
      amount: it.monetary && it.amount ? money(it.amount) : "No penalty; the order sets requirements",
      finding: f.text, pin, doc: it.document?.url, docTitle: it.document?.title,
    };
  }).sort((a, b) => b.iso.localeCompare(a.iso));

  return {
    steps: STEPS, rows: table, allCount: rows.length, sources: TABLE_SOURCES, rankedIn,
    stats: { providers: rows.length, all, onPrem, perStep },
    checkedFrom: tableMonths.length ? monthLabel(tableMonths[0]) : "",
    checkedTo: tableMonths.length ? monthLabel(tableMonths[tableMonths.length - 1]) : "",
    cases, enforcementChecked: enf.checked ? day(String(enf.checked)) : "",
  };
}
