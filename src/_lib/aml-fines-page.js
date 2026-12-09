// /aml-fines/ page view (owner approved the design canvas "BeVerified: AML Fines Tracker page,
// design proposal", 26 Nov 2026). Everything here is derived from src/_data/enforcement.yml,
// regulators.yml and enforcementDocs.json: no figure is typed.
import { FAILURES, NON_BANK, rankingKeys, toUsd, caseTotals } from "./enforcement.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MON = MONTHS.map((m) => m.slice(0, 3));
const day = (iso) => { const [y, m, d] = String(iso).split("-"); return `${Number(d)} ${MON[Number(m) - 1]} ${y}`; };
const dayShort = (iso) => { const [, m, d] = String(iso).split("-"); return `${Number(d)} ${MON[Number(m) - 1]}`; };
const usdFull = (n) => "$" + Number(n).toLocaleString("en-US");
export const usdShort = (n) => n >= 1e9 ? "$" + (n / 1e9).toFixed(2).replace(/\.?0+$/, "") + "bn"
  : n >= 1e6 ? "$" + (n / 1e6).toFixed(1).replace(/\.0$/, "") + "m" : usdFull(n);
const SYM = { USD: "$", GBP: "£", EUR: "€" };
const moneyFull = (n, cur) => (SYM[cur] || "") + Number(n).toLocaleString("en-US") + (SYM[cur] ? "" : " " + cur);
const moneyShort = (n, cur) => cur === "USD" ? usdShort(n) : (SYM[cur] || "") + (n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "m" : Number(n).toLocaleString("en-US")) + (SYM[cur] ? "" : " " + cur);

const TYPE = { bank: "Bank", broker: "Broker-dealer", msb: "Money services", emi: "E-money", payment: "Payments", neobank: "Neobank", vasp: "Crypto", card: "Cards", casino: "Casino", individual: "Individual", other: "Other" };
const ACTION = { penalty: "Penalty", settlement: "Settlement", restriction: "Restriction", licence_revoked: "Licence revoked", cease_and_desist: "Cease and desist", order_no_penalty: "Order, no penalty", formal_agreement: "Formal agreement" };
const POSITION = { admitted: "Admitted the violations", neither_admit_nor_deny: "Neither admits nor denies", contested: "Contested", not_stated: "No admission stated" };
const LEVEL = { order: "From the order", press_notice: "From the regulator's notice", media: "From media" };

// Columns shown on the page: groups of taxonomy keys, each linked to the ranking that compares vendors for it.
export const CONTROLS = [
  { key: "program", label: "AML program", full: "AML program and governance", keys: ["aml_programme", "risk_assessment", "remediation"], href: "/providers/aml/", link: "AML providers" },
  { key: "cdd", label: "CDD and KYC", full: "Customer due diligence and KYC", keys: ["cdd", "edd", "kyb_ubo"], href: "/providers/kyc/", link: "KYC providers" },
  { key: "monitoring", label: "Monitoring", full: "Transaction monitoring", keys: ["monitoring"], href: "/providers/aml/", link: "AML providers" },
  { key: "sar", label: "SAR", full: "Suspicious activity reporting", keys: ["sar"], href: "/providers/aml/", link: "AML providers" },
  { key: "sanctions", label: "Sanctions", full: "Sanctions screening", keys: ["sanctions"], href: "/providers/aml/", link: "AML providers" },
  { key: "correspondent", label: "Correspondent", full: "Correspondent account due diligence", keys: ["correspondent_cdd"], href: "/providers/aml/banks/", link: "AML for banks" },
  { key: "crypto", label: "Crypto", full: "Crypto-specific controls", keys: ["crypto_controls"], href: "/providers/crypto/", link: "Crypto KYC providers" },
  { key: "other", label: "Other", full: "Registration, records and the wire Travel Rule", keys: ["registration", "records", "travel_rule"], href: null, link: "No ranking yet" },
];
const hits = (it, c) => c.keys.some((k) => (it.failures || []).includes(k));
const isNonBank = (it) => NON_BANK.has(it.firm_type);
const year = (it) => String(it.date).slice(0, 4);

function mrz(parts, len = 44) {
  return (parts.join("<").toUpperCase().replace(/[^A-Z0-9<]+/g, "<") + "<".repeat(len)).slice(0, len);
}

export function entries(d) {
  const items = [...(d.enforcement?.items || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const regs = d.regulators?.items || {};
  const docs = d.enforcementDocs?.docs || {};
  const fx = d.enforcementDocs?.fx || {};
  const rankings = d.rankings || {};
  return items.map((it) => {
    const reg = regs[it.regulator] || { short: it.regulator, name: it.regulator };
    const doc = docs[it.id] || {};
    const usd = it.monetary ? toUsd(it.amount, String(it.date), fx) : null;
    const controls = CONTROLS.filter((c) => hits(it, c));
    const ledger = [];
    if (it.monetary) {
      ledger.push({ k: ACTION[it.action], v: moneyFull(it.amount.value, it.amount.currency), strong: true });
      if (it.amount.currency !== "USD" && usd != null) ledger.push({ k: "In US dollars", v: `about ${usdFull(usd)} (ECB rate, ${day(fx[String(it.date)]?.date || it.date)})` });
      for (const c of it.credits || []) ledger.push({ k: `Credited for ${c.regulator}`, v: usdFull(c.value) });
      if (it.amount_payable) ledger.push({ k: `Payable to ${reg.short}`, v: usdFull(it.amount_payable.value), strong: true });
    } else {
      ledger.push({ k: ACTION[it.action], v: "No penalty; the order sets requirements" });
    }
    const trail = [];
    for (const e of it.earlier || []) {
      if (typeof e === "string") trail.push({ kind: "earlier", text: `Earlier: ${e}` });
      else trail.push({ kind: "earlier", text: `Earlier: ${e.regulator}, ${e.date}: ${e.title}` });
    }
    trail.push({ kind: "this", text: `${reg.short}, ${day(it.date)}: this ${it.document.type === "formal_agreement" ? "agreement" : "order"}` });
    for (const p of it.parallel || []) trail.push({ kind: "parallel", text: `Parallel: ${p.regulator}${p.value ? " " + usdFull(p.value) : ""}` });
    if (it.parallel_note) trail.push({ kind: "parallel", text: it.parallel_note });
    if (it.status_note) trail.push({ kind: "parallel", text: it.status_note });
    const docLine = [it.document.number ? `No. ${it.document.number}` : null, `${it.date_basis === "signed" ? "Signed" : "Published"} ${day(it.date)}`, doc.pages ? `${doc.pages} pages` : null].filter(Boolean).join(" · ");
    const rankLinks = rankingKeys(it).map((k) => ({ href: `/providers/${k}/`, label: rankings[k]?.title || rankings[k]?.name || k }));
    return {
      id: it.id, iso: String(it.date), month: String(it.date).slice(0, 7), year: year(it),
      firm: it.firm, firmType: TYPE[it.firm_type] || it.firm_type, firmDesc: it.firm_desc || "", nonBank: isNonBank(it),
      reg: reg.short, regFull: reg.name, action: ACTION[it.action], monetary: !!it.monetary,
      usd, amountShort: it.monetary ? moneyShort(it.amount.value, it.amount.currency) : "No penalty",
      day: day(it.date), dayShort: dayShort(it.date),
      controls: controls.map((c) => ({ label: c.full, short: c.label, href: c.href, link: c.link })),
      failText: controls.map((c) => c.label).slice(0, 3).join(", ") + (controls.length > 3 ? ` +${controls.length - 3}` : ""),
      repeat: !!it.repeat, position: POSITION[it.position] || "",
      docTitle: it.document.title, docLine, docUrl: it.document.url,
      ledger, payment_note: it.payment_note || "", position_note: it.position_note || "",
      findings: (it.findings || []).map((f) => ({ text: f.text, pin: f.pin, excerpt: f.excerpt || "", level: LEVEL[f.level] || "" })),
      requirements: it.requirements || [],
      trail, rankLinks,
      checked: it.verified, archiveUrl: doc.archive_url || "", archived: doc.archived ? day(doc.archived) : "",
      linkStatus: doc.link_status || "", sha: doc.sha256 || "",
      mrz1: mrz(["AMLF", reg.short, it.document.number || it.id.split("-").slice(-3).join(""), String(it.date).replace(/-/g, "")]),
      mrz2: mrz([it.firm, "", (doc.sha256 || "").slice(0, 12)]),
      search: `${it.firm} ${it.firm_group || ""} ${reg.short}`.toLowerCase(),
    };
  });
}

export function months(rows) {
  const out = [];
  for (const r of rows) {
    let m = out.find((x) => x.key === r.month);
    if (!m) { m = { key: r.month, label: `${MONTHS[Number(r.month.slice(5)) - 1]} ${r.month.slice(0, 4)}`, rows: [] }; out.push(m); }
    m.rows.push(r);
  }
  for (const m of out) {
    const names = [...new Set(m.rows.map((r) => r.firm.replace(/,? (N\.A\.|Inc\.|LLC|Ltd\.|AG)$/, "").replace(/ AB and its New York Branch$/, "")))];
    m.count = m.rows.length;
    m.firms = names.slice(0, 3).join(", ") + (names.length > 3 ? ` +${names.length - 3}` : "");
  }
  return out;
}

// Headline figures for one year: counts, case totals (credited penalties counted once), controls.
// Individuals are shown apart and never added to firm figures (owner, 26 Nov 2026).
export function yearStats(d, y) {
  const items = (d.enforcement?.items || []).filter((it) => year(it) === y && it.firm_type !== "individual");
  const fx = d.enforcementDocs?.fx || {};
  const totals = caseTotals(items, fx);
  const nb = items.filter(isNonBank);
  const nbTotals = caseTotals(nb, fx);
  const sum = (t) => Object.values(t).reduce((a, b) => a + b.usd, 0);
  const cases = Object.keys(totals).length;
  const byCase = Object.entries(totals).sort((a, b) => b[1].usd - a[1].usd);
  let largest = null;
  if (byCase.length) {
    const [caseId, t] = byCase[0];
    const rows = items.filter((it) => it.case_id === caseId);
    const regs = d.regulators?.items || {};
    const names = [...new Set(rows.map((r) => regs[r.regulator]?.short || r.regulator))];
    largest = { firm: rows[0].firm_group || rows[0].firm, usd: t.usd, usdText: usdShort(t.usd), regulators: names, regText: names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0], date: day(rows.map((r) => String(r.date)).sort().pop()) };
  }
  const count = (c) => items.filter((it) => hits(it, c)).length;
  const repeats = items.filter((it) => it.repeat).map((it) => it.firm);
  return {
    year: y, actions: items.length, cases, usd: sum(totals), usdText: usdFull(sum(totals)), usdShort: usdShort(sum(totals)),
    nonBankActions: nb.length, nonBankUsd: sum(nbTotals), nonBankShort: usdShort(sum(nbTotals)),
    controls: Object.fromEntries(CONTROLS.map((c) => [c.key, count(c)])), repeats, largest,
  };
}

export function controlsTable(d, years) {
  const stats = years.map((y) => yearStats(d, y));
  return CONTROLS.map((c) => ({
    full: c.full, href: c.href, link: c.link,
    years: stats.map((s) => { const pct = s.actions ? Math.round((s.controls[c.key] / s.actions) * 100) : 0; return { year: s.year, n: s.controls[c.key], of: s.actions, pct, w: Math.max(2, pct) }; }),
  }));
}

export function guillocheLines() {
  const out = [];
  for (let k = 0; k < 11; k++) {
    const pts = [];
    for (let x = 0; x <= 1280; x += 16) {
      const y = 230 + (70 + k * 8) * Math.sin(x / 150 + k * 0.5) * Math.cos(x / 430 - k * 0.28);
      pts.push(`${x} ${Math.round(y)}`);
    }
    out.push({ d: "M" + pts.join(" L"), strong: k === 3 || k === 7 });
  }
  return out;
}

const CSV_COLS = ["id", "case_id", "date", "date_basis", "regulator", "firm", "firm_type", "country", "action", "amount", "currency", "usd", "failures", "position", "repeat", "document_title", "document_number", "document_url", "archive_url", "sha256", "pages", "verified"];
export function exportRows(d) {
  const docs = d.enforcementDocs?.docs || {};
  const fx = d.enforcementDocs?.fx || {};
  return (d.enforcement?.items || []).map((it) => {
    const doc = docs[it.id] || {};
    return {
      id: it.id, case_id: it.case_id, date: String(it.date), date_basis: it.date_basis, regulator: it.regulator, firm: it.firm,
      firm_type: it.firm_type, country: it.country, action: it.action,
      amount: it.monetary ? it.amount.value : null, currency: it.monetary ? it.amount.currency : null,
      usd: it.monetary ? toUsd(it.amount, String(it.date), fx) : null,
      failures: it.failures, position: it.position, repeat: !!it.repeat,
      document_title: it.document.title, document_number: it.document.number || null, document_url: it.document.url,
      archive_url: doc.archive_url || null, sha256: doc.sha256 || null, pages: doc.pages || null, verified: it.verified,
      findings: (it.findings || []).map((f) => ({ text: f.text, pin: f.pin, excerpt: f.excerpt || null, level: f.level })),
      requirements: it.requirements || [],
    };
  });
}
export function toCsv(rows) {
  const esc = (v) => { const s = Array.isArray(v) ? v.join("; ") : v == null ? "" : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return [CSV_COLS.join(","), ...rows.map((r) => CSV_COLS.map((c) => esc(r[c])).join(","))].join("\n") + "\n";
}

// Yearly report /aml-fines/{year}/ (owner approved the canvas "BeVerified: AML Fines Tracker page,
// design proposal", page "2025 report", 9 Dec 2026). Every figure below is derived from the entries.
const SHORT_FAIL = { aml_programme: "AML program", risk_assessment: "risk assessment", cdd: "CDD", edd: "EDD", correspondent_cdd: "correspondent due diligence", kyb_ubo: "ownership", monitoring: "monitoring", sar: "SAR", sanctions: "sanctions", travel_rule: "Travel Rule", crypto_controls: "crypto controls", registration: "registration", records: "records", remediation: "remediation" };
const TYPES_PLURAL = { bank: "Banks", broker: "Broker-dealers", msb: "Money services", emi: "E-money", payment: "Payments", neobank: "Neobanks", vasp: "Crypto", card: "Cards", casino: "Casinos", other: "Other financial firms" };
const usdLong = (n) => n >= 1e9 ? "$" + (n / 1e9).toFixed(2).replace(/\.?0+$/, "") + " billion" : n >= 1e6 ? "$" + (n / 1e6).toFixed(1) + " million" : usdFull(n);
const usdM = (n) => n >= 1e6 ? "$" + (n / 1e6).toFixed(1) + "m" : n > 0 ? usdFull(n) : "No penalty";
const PHRASE = { program: "the AML program itself", cdd: "customer due diligence", monitoring: "transaction monitoring", sar: "suspicious activity reporting", sanctions: "sanctions screening", correspondent: "correspondent due diligence", crypto: "crypto-specific controls", other: "registration or record keeping" };
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const listText = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0] || "";
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function reportYears(d) {
  return (d.enforcement?.reports || []).map(String);
}

export function yearReport(d, y) {
  const all = (d.enforcement?.items || []).filter((it) => year(it) === y);
  const items = all.filter((it) => it.firm_type !== "individual");
  const people = all.filter((it) => it.firm_type === "individual");
  if (!items.length) return null; // also during Eleventy's dependency pass, which passes proxies
  const fx = d.enforcementDocs?.fx || {};
  const regs = d.regulators?.items || {};
  const usdOf = (it) => (it.monetary ? toUsd(it.amount, String(it.date), fx) : 0);
  const stats = yearStats(d, y);
  const totals = caseTotals(items, fx);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  // Money still waiting for an ECB rate.
  const pending = items.filter((it) => it.monetary && toUsd(it.amount, String(it.date), fx) == null);
  const pendingSum = pending.reduce((a, it) => a + it.amount.value, 0);
  const pendingCur = [...new Set(pending.map((it) => it.amount.currency))];
  const pendingText = pending.length
    ? `${["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][pending.length - 1] || pending.length} ${pendingCur.length === 1 && pendingCur[0] === "EUR" ? "euro " : ""}${pending.length === 1 ? "penalty" : "penalties"} (${pendingCur.length === 1 ? moneyFull(pendingSum, pendingCur[0]) : pending.map((it) => moneyFull(it.amount.value, it.amount.currency)).join(", ")}: ${listText(pending.map((it) => it.firm_group || it.firm))}) ${pending.length === 1 ? "waits" : "wait"} for an ECB rate and ${pending.length === 1 ? "is" : "are"} not yet in the dollar total.`
    : "";

  // Largest cases.
  const top = Object.entries(totals).sort((a, b) => b[1].usd - a[1].usd).slice(0, 10).map(([cid, t], i) => {
    const rows = items.filter((it) => it.case_id === cid).sort((a, b) => usdOf(b) - usdOf(a));
    const lead = rows[0];
    const foreign = rows.filter((r) => r.monetary && r.amount.currency !== "USD");
    return {
      rank: String(i + 1).padStart(2, "0"), id: lead.id, firm: rows.length > 1 ? (lead.firm_group || lead.firm) : lead.firm,
      reg: [...new Set(rows.map((r) => regs[r.regulator]?.short || r.regulator))].join(", "),
      type: TYPE[lead.firm_type] || lead.firm_type, date: day(rows.map((r) => String(r.date)).sort().pop()),
      fail: capital((lead.failures || []).slice(0, 2).map((f) => SHORT_FAIL[f] || f).join(", ")),
      usd: foreign.length ? usdM(t.usd) : usdFull(t.usd),
      orig: foreign.length === 1 && rows.length === 1 ? moneyFull(foreign[0].amount.value, foreign[0].amount.currency) : null,
    };
  });
  const topSum = Object.values(totals).sort((a, b) => b.usd - a.usd).slice(0, 10).reduce((a, t) => a + t.usd, 0);

  // Regulators, with credits inside a case taken off the crediting regulator.
  const byReg = {};
  for (const it of items) {
    const r = (byReg[it.regulator] ??= { key: it.regulator, n: 0, usd: 0 });
    r.n++;
    if (!it.monetary) continue;
    let net = toUsd(it.amount, String(it.date), fx) ?? 0;
    const inCase = new Set(items.filter((x) => x.case_id === it.case_id).map((x) => String(x.regulator).toLowerCase()));
    for (const c of it.credits || []) if (inCase.has(String(c.regulator).toLowerCase())) net -= toUsd(c, String(it.date), fx) ?? 0;
    r.usd += net;
  }
  const regRows = Object.values(byReg).map((r) => ({ ...r, short: regs[r.key]?.short || r.key, region: regs[r.key]?.region || "" }));
  const maxU = Math.max(1, ...regRows.map((r) => r.usd)), maxN = Math.max(1, ...regRows.map((r) => r.n));
  const regView = (r) => ({
    short: r.short, region: r.region, n: r.n, usd: r.usd,
    wUsd: r.usd > 0 ? Math.max(1, (r.usd / maxU) * 100).toFixed(1) : "0", wN: Math.max(1, (r.n / maxN) * 100).toFixed(1),
    usdText: usdM(r.usd), usdLong: usdLong(r.usd), nText: plural(r.n, "action"),
  });
  const regsByUsd = [...regRows].sort((a, b) => b.usd - a.usd || b.n - a.n).map(regView);
  const regsByN = [...regRows].sort((a, b) => b.n - a.n || b.usd - a.usd).map(regView);
  const regions = ["US", "UK", "EU"].map((g) => {
    const rs = regRows.filter((r) => r.region === g);
    return { region: g, n: rs.reduce((a, r) => a + r.n, 0), usd: rs.reduce((a, r) => a + r.usd, 0) };
  }).filter((g) => g.n);
  const liveKeys = Object.keys(regs).filter((k) => regs[k].live);
  const live = liveKeys.map((k) => regs[k]);
  const idle = liveKeys.filter((k) => !byReg[k]).map((k) => regs[k].short);
  const noPenalty = regRows.filter((r) => r.usd === 0).map((r) => r.short);
  const mostN = regsByN[0], mostUsd = regsByUsd[0];

  // Months: actions by date, money by the month of each case's latest order.
  const months = MON.map((mon) => ({ mon, n: 0, usd: 0 }));
  for (const it of items) months[Number(String(it.date).slice(5, 7)) - 1].n++;
  for (const [cid, t] of Object.entries(totals)) {
    const last = items.filter((it) => it.case_id === cid).map((it) => String(it.date)).sort().pop();
    months[Number(last.slice(5, 7)) - 1].usd += t.usd;
  }
  const maxMonth = Math.max(1, ...months.map((m) => m.usd));
  const monthsView = months.map((m, i) => ({ ...m, name: MONTHS[i], nText: plural(m.n, "action"), usdText: "$" + (m.usd / 1e6).toFixed(1) + "m", h: Math.max(2, Math.round((m.usd / maxMonth) * 190)) }));
  const busiest = months.reduce((a, m, i) => (m.n > months[a].n ? i : a), 0);
  const richest = months.reduce((a, m, i) => (m.usd > months[a].usd ? i : a), 0);

  // Controls.
  const controls = CONTROLS.map((c) => ({ ...c, n: items.filter((it) => hits(it, c)).length }))
    .map((c) => ({ ...c, w: ((c.n / Math.max(1, items.length)) * 100).toFixed(1) })).sort((a, b) => b.n - a.n);

  // Firm types and positions.
  const types = {};
  for (const it of items) {
    const t = (types[it.firm_type] ??= { key: it.firm_type, n: 0, usd: 0, pending: [] });
    t.n++;
    if (it.monetary) { const u = toUsd(it.amount, String(it.date), fx); if (u == null) t.pending.push(it); else t.usd += u; }
  }
  const typeRows = Object.values(types).sort((a, b) => b.usd - a.usd || b.n - a.n).map((t) => ({
    label: TYPES_PLURAL[t.key] || t.key, n: t.n,
    usd: t.usd > 0 ? usdM(t.usd) + (t.pending.length ? " + " + t.pending.map((p) => moneyFull(p.amount.value, p.amount.currency)).join(" + ") : "")
      : t.pending.length ? t.pending.map((p) => moneyFull(p.amount.value, p.amount.currency)).join(" + ") + ", rate pending" : "No penalty",
  }));
  const others = items.filter((it) => it.firm_type === "other").map((it) => it.firm_group || it.firm);
  const positions = ["neither_admit_nor_deny", "not_stated", "admitted", "contested"]
    .map((k) => ({ label: POSITION[k], n: items.filter((it) => it.position === k).length })).filter((p) => p.n);

  // Penalty sizes.
  const conv = items.filter((it) => it.monetary).map((it) => toUsd(it.amount, String(it.date), fx)).filter((x) => x != null).sort((a, b) => a - b);
  const median = conv.length ? (conv.length % 2 ? conv[(conv.length - 1) / 2] : Math.round((conv[conv.length / 2 - 1] + conv[conv.length / 2]) / 2)) : 0;
  const under1m = conv.filter((x) => x < 1e6).length;

  const nb = stats.nonBankUsd, banks = items.filter((it) => it.firm_type === "bank");
  const bankUsd = Object.values(caseTotals(banks, fx)).reduce((a, t) => a + t.usd, 0);
  const big = stats.largest;
  const bigShare = pct(big?.usd || 0, stats.usd);
  const topCtrl = controls[0], next = controls.filter((c) => c !== topCtrl && c.n === controls[1].n);

  const findings = [
    { big: pct(nb, stats.usd) + "%", text: `of the money came from actions against non-banks: ${usdLong(nb)} across ${stats.nonBankActions} actions. Banks drew ${banks.length} actions and ${usdLong(bankUsd)}.` },
    { big: bigShare + "%", text: `of the year was one case: ${big.regText} against ${big.firm}, ${usdLong(big.usd)}.` },
    { big: String(mostN.n), text: `of the ${stats.actions} actions came from ${mostN.short}, the most of any regulator, for ${usdLong(mostN.usd)}. ${mostUsd.short} took ${plural(mostUsd.n, "action")} and ${usdLong(mostUsd.usd)}.` },
    { big: String(topCtrl.n), text: `actions cited ${PHRASE[topCtrl.key]}. ${capital(listText(next.map((c) => PHRASE[c.key])))} followed with ${next[0]?.n}${next.length > 1 ? " each" : ""}.` },
    { big: usdFull(median), text: `was the median penalty. ${under1m} of the ${conv.length} penalties with a dollar figure were under $1 million.` },
  ].map((f, i) => ({ ...f, n: String(i + 1).padStart(2, "0") }));

  const answer = `Regulators took ${stats.actions} actions against financial firms in ${y} and imposed ${usdLong(stats.usd)} in penalties. Non-banks drew ${stats.nonBankActions} of the actions and ${usdLong(nb)}.`
    + (bigShare >= 20 ? ` One case, ${big.regText} against ${big.firm}, was ${bigShare}% of the year's total.` : ` The largest case was ${big.firm}: ${usdLong(big.usd)} from ${big.regText}.`);

  return {
    year: y, stats, answer, findings, pendingText, pending: pending.length,
    top, topSum: usdLong(topSum), topShare: pct(topSum, stats.usd), topForeign: top.some((t) => t.orig),
    regsByUsd, regsByN, regions, idle, idleText: listText(idle), noPenalty, mostN, mostUsd,
    regionsText: regions.map((g) => `${g.region} regulators ${g.region === regions[0].region ? "account for " : ""}${plural(g.n, "action")} and ${usdLong(g.usd)}`).join(", ").replace(/, ([^,]*)$/, " and $1"),
    months: monthsView, busiest: monthsView[busiest], richest: monthsView[richest],
    richestBig: !!big && big.date.split(" ")[1] === MON[richest] ? big.firm : null,
    controls, types: typeRows, others, positions,
    median: usdFull(median), medianShort: usdFull(median), under1m, converted: conv.length,
    tracked: live.length, acted: regRows.length, people: people.map((p) => ({ name: p.firm, desc: (p.firm_desc || "").replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase()), reg: regs[p.regulator]?.short || p.regulator,
      sanction: [p.monetary ? "fined " + moneyFull(p.amount.value, p.amount.currency) : "", ...(p.requirements || []).map((r) => r.text.charAt(0).toLowerCase() + r.text.slice(1).replace(/\.$/, ""))].filter(Boolean).join("; ") })),
    regList: listText(live.map((r) => r.short)),
  };
}

export function reportRows(d, y) {
  return exportRows(d).filter((r) => r.date.startsWith(y));
}
