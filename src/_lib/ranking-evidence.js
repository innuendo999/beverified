// Evidence shown on ranking layout v2 (owner, 2026-11-17): the top 3 table and the chips on each list row.
// Read from the provider record only. Green ("ok") is used only for a confirmed independent check
// (owner rule, 2026-11-16); vendor claims and gaps are plain.

import { wordmarkBox } from "./wordmark.js";
import { trLinks, trNetworkLine, walletProofs } from "./ranking-tr.js";

const has = (c) => c && ["yes", "add_on", "partial"].includes(c.status);
const certs = (q) => q?.certifications || [];
const FRAMEWORKS = [["UK DIATF", /DIATF|DVSTF|Digital Verification Serv|UK DVS/i], ["ISO/IEC TS 29003", /29003/], ["ETSI TS 119 461", /119 ?461/], ["Kantara IAL2", /800-63|IAL ?2/i]];

// Highest iBeta ISO/IEC 30107-3 level we confirmed, or 0.
export function padLevel(q) {
  const lv = certs(q).filter((c) => /30107/.test(c.name) && c.status === "confirmed")
    .map((c) => +(((c.name + " " + (c.what || "")).match(/Level\s*(\d)/i) || [])[1] || 1));
  return lv.length ? Math.max(...lv) : 0;
}

// The same, iBeta letters only (IDnow's confirmed PAD letter is from LSTI and has no iBeta level).
export function ibetaLevel(q) {
  return Math.max(0, ...certs(q).filter((c) => /iBeta/.test(c.name) && /30107/.test(c.name) && c.status === "confirmed")
    .map((c) => Math.max(1, ...[...(c.name + " " + (c.what || "")).matchAll(/Level\s*(\d)/gi)].map((m) => +m[1]))));
}

// Trust frameworks confirmed on a public register, by name.
export function frameworks(q) {
  return [...new Set(certs(q).filter((c) => c.status === "confirmed").map((c) => FRAMEWORKS.find(([, re]) => re.test(c.name))?.[0]).filter(Boolean))];
}

export function rivrMet(q) {
  return (q?.independent_tests?.rivr || []).some((r) => r.goals_met === "all" && r.alias && r.source);
}

// Short labels for the top 3 table.
export function top3Facts(q) {
  const lv = padLevel(q);
  const vendorPad = certs(q).some((c) => /30107/.test(c.name) && c.status === "vendor_stated");
  const fw = frameworks(q);
  return {
    pad: lv ? `Level ${lv}` : vendorPad ? "Vendor-stated only" : "No letter found",
    padOk: lv > 0,
    framework: fw.length ? fw.join(", ") : "None confirmed",
    frameworkOk: fw.length > 0,
  };
}

// Chips for one list row: at most five, confirmed checks first.
export function evidenceChips(q) {
  if (!q) return [];
  const out = [];
  const lv = padLevel(q);
  if (lv) out.push({ label: `iBeta Level ${lv} liveness`, ok: true });
  else if (certs(q).some((c) => /30107/.test(c.name) && c.status === "vendor_stated")) out.push({ label: "Liveness test vendor-stated", ok: false });
  else out.push({ label: "No iBeta letter found", ok: false });
  if (rivrMet(q)) out.push({ label: "DHS RIVR goals met", ok: true });
  for (const f of frameworks(q)) out.push({ label: f, ok: true });
  const nfc = q.capabilities?.nfc;
  if (nfc?.status === "yes") out.push({ label: "NFC chip reading", ok: false });
  else if (nfc?.status === "add_on") out.push({ label: "NFC as an add-on", ok: false });
  const mr = q.capabilities?.manual_review;
  if (has(mr) && mr.hours) out.push({ label: `Human review ${mr.hours.replace(/^24\/7, typically within about/, "24/7, about")}`, ok: false });
  return out.slice(0, 5);
}

// ---- Travel Rule (owner, 2026-11-17, canvas "BeVerified: Travel Rule ranking page, redesign proposal") ----
// Green only where someone other than the vendor confirms it: a network that lists the provider
// (networks[].evidence: independent) or an ISO/IEC 27001 certificate we opened (status confirmed).
const NET_SHOWN = { built_in: "", live: "", own: "", bridge: " via bridge", outdated: " (old version)" };
const netName = (n) => (/^own network$/i.test(n.name) ? "Own network" : n.name);
const netList = (q) => (q?.networks || []).filter((n) => n.name && !/^other networks$/i.test(n.name));
const confirmedNets = (q) => netList(q).filter((n) => n.evidence === "independent" && n.status in NET_SHOWN && n.status !== "outdated").map(netName);
const vendorNets = (q) => netList(q).filter((n) => n.evidence !== "independent" && n.status in NET_SHOWN).map((n) => netName(n) + NET_SHOWN[n.status]);
const iso27001 = (q) => certs(q).some((c) => /27001/.test(c.name) && c.status === "confirmed");
const deployShort = (q, fit) => fit?.deploy?.[q.slug]?.short || null;

export function travelRuleTop3(q, fit) {
  const ok = confirmedNets(q), plain = vendorNets(q).slice(0, 2);
  return {
    cols: [
      { label: "Networks", ok: ok.join(", "), text: plain.join(", ") || (ok.length ? "" : "None confirmed") },
      { label: "Deployment", ok: "", text: deployShort(q, fit) || "Not stated" },
    ],
  };
}

export function travelRuleChips(q, fit) {
  if (!q) return [];
  const out = confirmedNets(q).map((n) => ({ label: `${n} link confirmed`, ok: true }));
  if (iso27001(q)) out.push({ label: "ISO/IEC 27001 certified", ok: true });
  for (const n of vendorNets(q)) out.push({ label: n, ok: false });
  const d = deployShort(q, fit);
  if (d) out.push({ label: d, ok: false });
  return out.slice(0, 5);
}

// Columns of the top 3 table and the list chips for one ranking (category file `evidence`).

// ---- AML (AML 1.0, proposal 2026-11-23, canvas "BeVerified: AML ranking page, redesign proposal").
// Green only for a check someone other than the vendor confirmed (an ISO/IEC 27001 certificate we opened).
const amlLists = (q) => ["ofac", "eu", "uk", "un"].filter((l) => (q?.capabilities?.list_coverage?.lists || []).includes(l));
const LIST_NAME = { ofac: "OFAC", eu: "EU", uk: "UK", un: "UN" };
const amlUpdates = (q) => {
  const h = q?.capabilities?.list_updates?.hours;
  return !h ? "No update time stated" : h <= 1 ? "Within 1 hour" : h <= 24 ? "Daily" : "Some sources monthly";
};
const amlMatch = (q) => ["fuzzy_matching", "transliteration", "secondary_identifiers", "whitelisting"].filter((k) => has(q?.capabilities?.[k])).length;
export function amlTop3(q) {
  const l = amlLists(q);
  return { cols: [
    { label: "Core sanctions lists", icon: "sanctions", ok: "", text: l.length ? l.map((x) => LIST_NAME[x]).join(", ") : "Not named" },
    { label: "List updates", icon: "clock", ok: "", text: amlUpdates(q) },
    { label: "Match controls", icon: "search", ok: "", text: `${amlMatch(q)} of 4` },
  ] };
}
export function amlChips(q) {
  if (!q) return [];
  const c = q.capabilities || {}, out = [];
  if (certs(q).some((x) => /27001/.test(x.name) && x.status === "confirmed")) out.push({ label: "ISO/IEC 27001 certified", ok: true, icon: "certificate" });
  const n = amlLists(q).length;
  out.push({ label: n === 4 ? "All 4 core lists named" : n === 3 ? "3 of 4 core lists named" : "Core lists not named", ok: false, icon: "sanctions" });
  const u = amlUpdates(q);
  out.push({ label: u === "Within 1 hour" ? "Lists updated within 1 hour" : u === "Daily" ? "Lists updated daily" : u, ok: false, icon: "clock" });
  if (has(c.transliteration)) out.push({ label: "Transliteration", ok: false, icon: "languages" });
  const t = c.ongoing_monitoring?.trigger;
  if (t) out.push({ label: t === "list_change" ? "Re-screens on list change" : "Re-screens daily", ok: false, icon: "refresh" });
  if (["yes", "add_on"].includes(c.transfer_screening?.status)) out.push({ label: "Payment screening", ok: false, icon: "transfer" });
  if (q.integration?.webhooks?.status === "yes") out.push({ label: "Webhooks", ok: false, icon: "integration" });
  return out.slice(0, 3);
}

// Fraud Prevention ranking (Fraud 1.0, docs/scoring-fraud.md): fraud types and signals from capabilities{}; only yes and add_on count.
const on = (v) => ["yes", "add_on"].includes(v?.status);
const FRAUD_TYPES = [["fraud_scam", "Scams"], ["fraud_ato", "Account takeover"], ["fraud_transaction", "Card and payment"], ["fraud_check", "Check"], ["fraud_onboarding", "Onboarding"], ["fraud_mule", "Mules"]];
const FRAUD_SIGNALS = [["behavioral_biometrics", "Behavioural"], ["device_intelligence", "Device"], ["graph_analytics", "Graph"], ["fraud_consortium", "Consortium"]];
const list = (q, keys) => keys.filter(([k]) => on(q?.capabilities?.[k])).map(([, l]) => l);
export function fraudTop3(q) {
  const t = list(q, FRAUD_TYPES), s = list(q, FRAUD_SIGNALS);
  return { cols: [
    { label: "Fraud types", icon: "fraud", ok: "", text: t.length ? `${t.length} of 6: ${t.join(", ")}` : "None described" },
    { label: "Signals", icon: "fingerprint", ok: "", text: s.length ? s.join(", ") : "None described" },
    { label: "Rule testing", icon: "lab", ok: "", text: on(q?.capabilities?.rule_testing) ? "Backtest or shadow mode" : "Not described" },
  ] };
}
export function fraudChips(q) {
  if (!q) return [];
  const c = q.capabilities || {}, out = [];
  if (certs(q).some((x) => /27001|SOC 2.*Type (2|II)\b/i.test(x.name) && x.status === "confirmed")) out.push({ label: "Security certificate confirmed", ok: true, icon: "certificate" });
  if (on(c.fraud_scam)) out.push({ label: "Scam detection", ok: false, icon: "fraud" });
  if (on(c.behavioral_biometrics)) out.push({ label: "Behavioural biometrics", ok: false, icon: "fingerprint" });
  if (on(c.rule_testing)) out.push({ label: "Rule testing before go-live", ok: false, icon: "lab" });
  if (on(c.instant_payments)) out.push({ label: "Instant payment rails", ok: false, icon: "transfer" });
  if (on(c.payment_interventions)) out.push({ label: "Hold, warn or step up", ok: false, icon: "shield-check" });
  if (on(c.transaction_monitoring)) out.push({ label: "Fraud and AML in one platform", ok: false, icon: "monitoring" });
  return out.slice(0, 3);
}

// eKYC ranking (eKYC 1.0, docs/scoring-ekyc.md). Green only for a register entry or certificate we opened
// (status confirmed); routes are the vendor's own pages and stay plain. Only yes and add_on count.
const EKYC_REGISTERS = [["ETSI TS 119 461", /119 ?461/], ["EU trusted list", /qualified trust service provider|QTSP/i], ["ANSSI PVID", /PVID/],
  ["UK DVS register", /DIATF|DVSTF|Digital Verification Serv|UK DVS/i], ["ISO/IEC TS 29003", /29003/]];
const ekycRegisters = (q) => EKYC_REGISTERS.filter(([, re]) => certs(q).some((c) => c.status === "confirmed" && re.test(c.name))).map(([l]) => l);
function ekycRoutes(q) {
  const c = q?.capabilities || {}, out = [];
  if (on(c.eid)) out.push("eID");
  if (on(c.nfc)) out.push(c.nfc.status === "add_on" ? "NFC (add-on)" : "NFC");
  if (on(c.video_ident)) out.push(c.video_ident.status === "add_on" ? "Agent video (add-on)" : "Agent video");
  if (on(c.qes)) out.push("QES");
  return out;
}
export function ekycTop3(q) {
  const r = ekycRoutes(q), reg = ekycRegisters(q);
  return { cols: [
    { label: "Accepted routes", icon: "id-card", ok: "", text: r.length ? r.join(", ") : "Document and selfie only" },
    { label: "Confirmed on a register", icon: "certificate", ok: reg.join(", "), text: reg.length ? "" : "None confirmed" },
  ] };
}
export function ekycChips(q) {
  if (!q) return [];
  const c = q.capabilities || {}, out = ekycRegisters(q).map((l) => ({ label: l, ok: true, icon: "certificate" }));
  if (on(c.eid)) out.push({ label: ["live", "pilot"].includes(c.eid.wallet) ? `National eID, EUDI Wallet ${c.eid.wallet}` : "National eID", ok: false, icon: "id-card" });
  if (on(c.nfc)) out.push({ label: c.nfc.status === "add_on" ? "NFC as an add-on" : "NFC chip reading", ok: false, icon: "nfc" });
  if (on(c.video_ident)) out.push({ label: c.video_ident.status === "add_on" ? "Agent video as an add-on" : "Agent video ident", ok: false, icon: "video-ident" });
  if (on(c.qes)) out.push({ label: "Qualified e-signature", ok: false, icon: "document-check" });
  return out.slice(0, 5);
}

// Liveness ranking (Liveness 1.1, docs/scoring-liveness.md). Read from the record's liveness{} block and certifications[].
// Green only for a lab letter, FIDO Face certificate, DHS RIVR result or injection letter we opened; vendor statements plain.
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthYear = (iso) => (iso ? `${MON[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}` : "");
export function livenessPad(q) {
  const p = q?.liveness?.pad;
  return p?.level ? `${p.lab} PAD Level ${p.level}${p.tested ? `, ${monthYear(p.tested)}` : ""}` : "";
}
const lvFido = (q) => certs(q).find((c) => c.program === "fido_face" && c.status === "confirmed");
const lvRivr = (q) => [q?.liveness?.rivr_pad_passive, q?.liveness?.rivr_pad_active].filter((r) => r && (r.apcer_met || r.bpcer_met));
export function livenessIad(q) {
  const s = q?.liveness?.iad?.step ?? 1.5;
  if (s >= 4) return { label: "Injection: lab letter", short: "Lab letter", ok: true };
  if (s >= 3) return { label: "Injection: result announced, letter not public", short: "Announced, letter not public", ok: false };
  if (s >= 2.5) return { label: "Injection: vendor-stated controls", short: "Vendor-stated controls", ok: false };
  return { label: "No injection defence documented", short: "None documented", ok: false };
}
export function livenessTop3(q) {
  const pad = livenessPad(q), iad = livenessIad(q);
  return { cols: [
    { label: "Best PAD lab result", icon: "lab", ok: pad, text: pad ? "" : "No letter found" },
    { label: "Injection defence", icon: "deepfake", ok: iad.ok ? iad.short : "", text: iad.ok ? "" : iad.short },
  ] };
}
export function livenessChips(q) {
  if (!q) return [];
  const out = [];
  const pad = livenessPad(q);
  if (pad) out.push({ label: pad, ok: true, icon: "lab" });
  const f = lvFido(q);
  if (f) out.push({ label: `FIDO Face Level ${f.level || 1}`, ok: true, icon: "certificate" });
  for (const r of lvRivr(q)) out.push({ label: `DHS RIVR ${r.alias}`, ok: true, icon: "shield-check" });
  const iad = livenessIad(q);
  out.push({ label: iad.label, ok: iad.ok, icon: "deepfake" });
  // capabilities.liveness_mode: the "Passive check only" filter hides too few to show, so the card names an active-only check.
  if (q.capabilities?.liveness_mode?.status === "active") out.push({ label: "Active check only", ok: false });
  const dep = q.capabilities?.deployment?.status;
  if (["on_prem", "cloud_and_on_prem"].includes(dep)) out.push({ label: "On-premises option", ok: false, icon: "server" });
  return out.slice(0, 5);
}
// Ranking tools on the liveness page (owner approved the canvas "BeVerified Liveness: evidence coverage and buyer fit
// filter (mockup)", 2026-12-01): evidence share and rank range from the scorer's block, fit flags and comparison facts.
export function livenessTools(c, q) {
  const cs = q?.category_scores?.[c.slug];
  if (!cs) return null;
  const it = q.integration || {}, dep = q.capabilities?.deployment?.status;
  const sh = cs.evidence_share || {};
  const [lo, hi] = cs.rank_range || [];
  return {
    share: { i: sh.independent ?? 0, v: sh.vendor ?? 0, b: sh.base ?? 0 },
    range: lo != null ? { lo, hi } : null,
    breakdown: (cs.breakdown || []).map((r) => ({ criterion: r.criterion, weight: r.weight, score: r.score, note: r.note })),
    fit: { web: it.sdk_web?.status === "yes", mob: it.sdk_ios?.status === "yes" && it.sdk_android?.status === "yes", op: ["on_prem", "cloud_and_on_prem"].includes(dep),
      // capabilities.liveness_mode / liveness_offer (added 2026-12-01). Passive: the buyer can run a check with no user
      // action, so mode "both" fits. SDK: the label says "not a KYC platform", so only offer "sdk" fits, not "both".
      passive: ["passive", "both"].includes(q.capabilities?.liveness_mode?.status), sdk: q.capabilities?.liveness_offer?.status === "sdk" },
    mode: q.capabilities?.liveness_mode?.status || "not_disclosed", offer: q.capabilities?.liveness_offer?.status || "not_disclosed",
    pad: livenessPad(q), iad: livenessIad(q), fido: lvFido(q) ? `FIDO Face Level ${lvFido(q).level || 1}` : "",
    rivr: lvRivr(q).map((r) => `DHS RIVR ${r.alias}`).join(", "),
  };
}

// Age verification ranking (proposal 2026-12-10, docs/scoring-age-verification.md). Methods from the age_* keys, green only
// for an age assurance certificate or KJM assessment we opened. The fit filter went with the full list (16 Dec 2026).
const AGE_METHODS = [["age_facial_estimation", "Face estimation"], ["age_document", "Photo ID"], ["age_open_banking", "Open banking"],
  ["age_mobile_operator", "Mobile operator"], ["age_credit_card", "Credit card"], ["age_digital_id", "Digital ID"], ["age_email_estimation", "Email estimation"], ["age_database", "Database check"]];
const AGE_NO_FACE = ["age_open_banking", "age_mobile_operator", "age_credit_card", "age_email_estimation", "age_database"];
const AGE_CERT = /27566|ACCS|PAS ?1296/;
const ageMethods = (q) => AGE_METHODS.filter(([k]) => q?.capabilities?.[k]?.status === "yes").map(([, l]) => l);
const ageCert = (q) => {
  const c = certs(q).filter((x) => AGE_CERT.test(x.name));
  return c.find((x) => x.status === "confirmed") ? "confirmed" : c.length ? "vendor" : "";
};
export function ageTop3(q) {
  const m = ageMethods(q), cert = ageCert(q);
  return { cols: [
    { label: "Age checks offered", icon: "id-card", ok: "", text: m.length ? `${m.length} of 8: ${m.join(", ")}` : "None stated" },
    { label: "Age assurance certificate", icon: "certificate", ok: cert === "confirmed" ? "Confirmed" : "", text: cert === "vendor" ? "Vendor-stated only" : cert ? "" : "None found" },
  ] };
}
export function ageChips(q) {
  if (!q) return [];
  const out = [], cert = ageCert(q);
  if (cert) out.push({ label: cert === "confirmed" ? "Age assurance certificate" : "Age certificate (vendor-stated)", ok: cert === "confirmed", icon: "certificate" });
  const kjmOk = certs(q).some((c) => /KJM/.test(c.name) && c.status === "confirmed");
  if (certs(q).some((c) => /KJM/.test(c.name))) out.push({ label: kjmOk ? "KJM approval (Germany)" : "KJM approval (vendor-stated)", ok: kjmOk, icon: "shield-check" });
  for (const l of ageMethods(q)) out.push({ label: l, ok: false });
  return out.slice(0, 5);
}

// iGaming KYC ranking (docs/scoring-igaming-kyc.md). Database routes count only markets with a named source that holds
// person data (db_verification.markets[]); green only for a PAD letter we opened. No fit filter yet.
const IG_MARKETS = { GB: "GB", US: "US", DE: "DE", NL: "NL", CA: "Canada", BR: "BR" };
const igMarkets = (q) => {
  const dv = q?.capabilities?.db_verification;
  if (dv?.status !== "yes") return [];
  return [...new Set((dv.markets || []).filter((m) => IG_MARKETS[m.market] && m.data_source).map((m) => m.market))];
};
const IG_ABUSE = [["face_search", "Face search 1:N"], ["device_intelligence", "Device linking"], ["doc_reuse", "Document reuse check"], ["vpn_detection", "VPN detection"], ["digital_footprint", "Email and phone risk"]];
const igAbuse = (q) => IG_ABUSE.filter(([k]) => q?.capabilities?.[k]?.status === "yes").map(([, l]) => l);
export function igamingTop3(q) {
  const m = igMarkets(q), a = igAbuse(q);
  return { cols: [
    { label: "Database checks in our markets", icon: "location", ok: "", text: m.length ? `${m.length} of 6: ${m.map((x) => IG_MARKETS[x]).join(", ")}` : "None with a named source" },
    { label: "Bonus abuse controls", icon: "fraud", ok: "", text: a.length ? a.join(", ") : "None found" },
  ] };
}
export function igamingChips(q) {
  if (!q) return [];
  const out = [];
  const lvl = Math.max(0, ...certs(q).filter((c) => c.status === "confirmed" && /30107/.test(c.name)).map((c) => +(((c.name + " " + (c.what || "")).match(/Level\s*(\d)/i) || [])[1] || 1)));
  if (lvl >= 2) out.push({ label: `iBeta liveness Level ${lvl}`, ok: true, icon: "lab" });
  const m = igMarkets(q);
  if (m.length) out.push({ label: `Database checks: ${m.map((x) => IG_MARKETS[x]).join(", ")}`, ok: false, icon: "location" });
  for (const l of igAbuse(q)) out.push({ label: l, ok: false });
  return out.slice(0, 5);
}

// KYB ranking (KYB 1.0, docs/scoring-kyb.md). Registries count only where the vendor names them (kyb_markets[]).
const kybEu = (q) => Math.max(0, ...(q?.capabilities?.kyb_markets?.markets || []).map((m) => +((/^EU-(\d+)$/.exec(m.market) || [])[1] || 0)));
const kybMarket = (q, m) => (q?.capabilities?.kyb_markets?.markets || []).some((x) => x.market === m && x.via === "direct"); // a partner's registry (Socure) gets no mark
const kybMarkets = (q) => [kybMarket(q, "US") && "US", kybMarket(q, "GB") && "UK", kybEu(q) && (kybEu(q) === 27 ? "all 27 EU countries" : `${kybEu(q)} EU countries`)].filter(Boolean);
// Registries named, owner change alerts and the published KYB price, for the rows of the full list.
export function kybFacts(q) {
  const c = q?.capabilities || {}, p = c.kyb_pricing, o = c.kyb_ownership_monitoring?.status;
  const amount = p?.status === "yes" && (String(p.note).match(/[$€£][\d.,]*\d/) || [])[0];
  return {
    us: kybMarket(q, "US"), uk: kybMarket(q, "GB"), eu: kybEu(q),
    registries: kybMarkets(q).join(", ") || "None named in the US, UK or EU",
    alerts: o === "yes" ? "Yes" : o === "partial" ? "Partly" : "None found",
    price: amount ? `From ${amount} a check` : p?.status === "partial" ? "Partly published" : "Not published",
  };
}

// ---- Full list (layout: full). What each category shows beside the score: up to three narrow columns (a mark or a
// count) and the facts of the top 3 board. Every value comes from the record; a mark means the vendor describes it on its
// own pages, or for a certificate that we confirmed it. The sentence above the list explains the columns.
const mark = (label, on, yes = "Yes", no = "Not found") => ({ label, kind: "mark", on: !!on, aria: on ? yes : no });
const count = (label, n, of) => ({ label, kind: "count", on: n > 0, value: n, aria: n ? `${n} of ${of}` : "None found" });
const fact = (col) => ({ label: col.label, value: [col.ok, col.text].filter(Boolean).join(", ") });
const named = (f) => (f?.value && f.value !== "not stated" && f.url ? f.value : null);
const FULL = {
  kyb: {
    lede: "A dot means the vendor names the registry it checks in that market; for the EU we show how many of the 27 countries.",
    facts: (q) => {
      const k = kybFacts(q), reg = (label, on) => mark(label, on, "Registry named", "None named");
      return { ...k, cols: [reg("US", k.us), reg("UK", k.uk), { label: "EU", kind: "count", on: !!k.eu, value: k.eu, aria: k.eu ? `${k.eu} of 27 countries` : "None named" }],
        top: [{ label: "Registries named", value: k.registries, shared: true }, { label: "Owner alerts", value: k.alerts }, { label: "KYB price", value: k.price, shared: true }] };
    },
  },
  fraud: {
    lede: "Types shows how many of six kinds of fraud the vendor covers: scams, account takeover, card and payment, check, onboarding and mules. A dot means it describes scam detection, or fraud checks on instant payments.",
    facts: (q) => ({ cols: [count("Types", list(q, FRAUD_TYPES).length, 6), mark("Scams", on(q?.capabilities?.fraud_scam), "Described", "Not described"), mark("Instant", on(q?.capabilities?.instant_payments), "Described", "Not described")],
      top: [{ label: "Fraud types", value: `${list(q, FRAUD_TYPES).length} of 6` }] }),
  },
  age: {
    lede: "Checks shows how many of eight age check methods the vendor offers. The other columns show an age assurance certificate we confirmed, and a check that needs no face scan or ID photo.",
    facts: (q) => ({ cols: [count("Checks", ageMethods(q).length, 8), mark("Certificate", ageCert(q) === "confirmed", "Confirmed", "None confirmed"), mark("No face", AGE_NO_FACE.some((k) => q?.capabilities?.[k]?.status === "yes"), "Offered", "Not found")],
      top: [{ label: "Age checks", value: `${ageMethods(q).length} of 8` }, { label: "Certificate", value: { confirmed: "Confirmed", vendor: "Vendor-stated only" }[ageCert(q)] || "None found" }] }),
  },
  igaming: {
    lede: "Markets shows how many of six gambling markets have a database check with a named source: Great Britain, the US, Germany, the Netherlands, Ontario and Brazil. A dot means the vendor searches each new face against earlier players, or links accounts by device.",
    facts: (q) => ({ cols: [count("Markets", igMarkets(q).length, 6), mark("Face", q?.capabilities?.face_search?.status === "yes", "Face search offered"), mark("Device", q?.capabilities?.device_intelligence?.status === "yes", "Device linking offered")],
      top: [{ label: "Data checks", value: `${igMarkets(q).length} of 6 markets` }, { label: "Bonus abuse", value: `${igAbuse(q).length} of ${IG_ABUSE.length} controls` }] }),
  },
  // KYC 1.0: a liveness letter we opened, review by the vendor's own people, and KYB registries.
  kyc: {
    lede: "Every provider here sells ID checks and sanctions screening. A dot means we opened a lab letter for its liveness check, its own staff review unclear cases, or it checks companies in official registries. A dash means we have not found it.",
    facts: (q) => {
      const c = q?.capabilities || {}, pad = livenessPad(q) || (padLevel(q) ? `iBeta PAD Level ${padLevel(q)}` : "");
      return { cols: [mark("Lab test", pad, "Letter opened", "No letter found"), mark("Staff review", on(c.manual_review), "Staff review offered", "Not found"), mark("KYB", on(c.kyb_registry), "Registry checks offered", c.kyb_registry?.status === "partial" ? "Partly described" : "Not found")],
        top: [{ label: "Lab test", value: pad || "No letter found" }] };
    },
  },
  // Identity Verification (IDV 1.0): iBeta level from a letter we confirmed, a public identity scheme entry, chip reading.
  idv: {
    lede: "iBeta shows the highest liveness test level we confirmed in a lab letter, from 1 to 3. A dot means an identity scheme entry or certificate we confirmed, such as the UK DVS register, or chip reading from passports and ID cards. A dash means we have not found it.",
    facts: (q) => {
      const lv = ibetaLevel(q), fw = frameworks(q);
      return { cols: [{ label: "iBeta", kind: "count", on: lv > 0, value: lv, aria: lv ? `Level ${lv}` : "None confirmed" }, mark("Scheme", fw.length, fw.join(", "), "None confirmed"), mark("NFC", on(q?.capabilities?.nfc), "Offered", "Not found")],
        top: [{ label: "Lab test", value: livenessPad(q) || "No letter found" }, { label: "ID scheme", value: fw.join(", ") || "None confirmed" }] };
    },
  },
  // Budget KYC: costs written by scripts/rescore-budget.mjs, never typed.
  budget: {
    lede: "Cost of one full check (ID document, liveness and face match) at 100 and 1,000 checks a month, with monthly minimums counted. AML is what one sanctions and PEP screen adds at 1,000 a month. Prices in euros are converted to US dollars.",
    facts: (q) => {
      const b = q?.category_scores?.["cheap-kyc"] || {}, usd = (x) => `$${Number(x).toFixed(2)}`;
      const aml = b.cost_aml == null ? "Not published" : Number(b.cost_aml) === 0 ? "Included" : `${usd(b.cost_aml)} a check`;
      const cell = (label, v, aria) => ({ label, kind: "count", on: v != null, value: v, aria });
      return { cols: [cell("At 100", usd(b.cost_s), "a check at 100 a month"), cell("At 1,000", usd(b.cost_m), "a check at 1,000 a month"), cell("AML", b.cost_aml == null ? null : Number(b.cost_aml) === 0 ? "Incl." : usd(b.cost_aml), b.cost_aml == null ? "Price not published" : Number(b.cost_aml) === 0 ? "Included" : "a check")],
        top: [{ label: "100 a month", value: `${usd(b.cost_s)} a check` }, { label: "1,000 a month", value: `${usd(b.cost_m)} a check` }, { label: "AML", value: aml }] };
    },
  },
  // Travel Rule 1.0: links from networks[], wallet proofs from travelRuleEvidence.yml.
  "travel-rule": {
    lede: "Confirmed counts the links that the network or the other vendor also names; the rest are the provider's own statement. A dot means a link to the TRP protocol, not in the old 1.0 version. Wallet checks counts three ways to prove who controls a self-hosted wallet: a signed message, a test transfer, and a photo or video.",
    facts: (q, { fit, ev } = {}) => {
      const links = trLinks(q, fit), ok = links.filter((x) => x.confirmed).length, line = trNetworkLine(links) || "None found";
      return { cols: [{ label: "Confirmed", kind: "count", on: ok > 0, value: ok, aria: ok ? `${ok} confirmed` : "None confirmed" }, mark("TRP", links.some((x) => x.key === "trp" && !x.tag.startsWith("version")), "Linked", "Not found"), count("Wallet checks", walletProofs(ev), 3)],
        top: [{ label: "Networks", value: trNetworkLine(links, { own: false }) || "None found" }], lines: [{ label: "Networks", value: line }] };
    },
  },
  crypto: {
    lede: "A dot means the vendor names the data behind its wallet screening, has its own Travel Rule product, or detects VPN, proxy or Tor use.",
    facts: (q) => {
      const c = q?.capabilities || {}, src = c.wallet_screening?.status === "yes" && c.wallet_screening.data_source;
      const data = src && src !== "not_named" ? src.replace(/ \(.*\)$/, "") : "";
      return { cols: [mark("Wallet data", data, "Source named", "Source not named"), mark("Travel Rule", c.travel_rule?.status === "yes", "Own product", "None found"), mark("VPN", c.vpn_detection?.status === "yes", "Detected", "Not found")],
        top: [{ label: "Wallet data", value: src === "own (government sanctioned-address lists)" ? "Sanctions lists only" : !data ? "Source not named" : data.includes(",") ? `${data.split(",").length} named providers` : data }] };
    },
  },
  // Transaction Monitoring 1.0: facts and the share of open documentation come from the scorer's block (scripts/rescore-tm.mjs).
  tm: {
    lede: "Docs is the share of our evidence that comes from documentation anyone can open; the rest is the vendor's marketing pages. A dot means the vendor says you can test a rule on past or live transactions before it acts, or that it files suspicious activity reports directly with an authority.",
    facts: (q) => {
      const b = q?.category_scores?.["transaction-monitoring"] || {}, f = b.facts || {}, full = (k) => f[k] === "yes", share = b.docs_share ?? 0;
      return { cols: [{ label: "Docs", kind: "count", on: true, value: `${share}%`, aria: `${share}% of the evidence from open documentation` }, mark("Rule test", full("rule_testing"), "Described", f.rule_testing === "partial" ? "Partly described" : "Not found"), mark("Files reports", full("filing"), "Files directly", f.filing === "partial" ? "Prepares the report only" : "Not found")],
        top: [{ label: "Open docs", value: `${share}% of the evidence` }, { label: "Reports", value: full("filing") ? "Files directly with an authority" : "Prepares the file, you submit it" }] };
    },
  },
  "aml-banks": {
    lede: "A dot means the vendor names the core banking systems it connects to, says where it files suspicious activity reports (SARs), or offers on-premises deployment.",
    facts: (q, ev) => {
      const f = ev?.fit || {}, cores = named(f.core_systems), files = named(f.filing_channel), runs = f.deployment?.value && f.deployment.value !== "not stated" ? f.deployment.value : null;
      const txt = (v) => (Array.isArray(v) ? v.join(", ") : String(v).replace(/ \(.*\)$/, "")), up = (s) => s[0].toUpperCase() + s.slice(1);
      return { cols: [mark("Cores", cores, "Core systems named", "Not stated"), mark("SARs", files, "Filing route named", "Not stated"), mark("On-prem", /on-prem/i.test(txt(runs || "")), "Offered", "Not stated")],
        top: [{ label: "Core systems", value: cores ? txt(cores) : "Not stated" }] };
    },
  },
};
export function fullFacts(c, q, ctx) {
  const e = FULL[c.evidence];
  if (!e) throw new Error(`${c.slug}: layout full needs facts for evidence "${c.evidence}" in src/_lib/ranking-evidence.js`);
  return e.facts(q, ctx);
}
// "By requirement" (KYC, owner approved 2026-12-17): who meets one buyer requirement, names only, read from the records.
// Scheme rows need a register entry or certificate we confirmed; "partial" never counts.
const held = (re) => (q) => certs(q).some((x) => x.status === "confirmed" && re.test(x.name));
const NFC_NARROW = ["hyperverge", "yoti"]; // chip reading for one country's card, or only inside the vendor's own app
const REQUIREMENTS = {
  kyc: [
    { label: "UK DVS register entry", test: held(/DIATF|DVSTF|UK DVS/), note: "Entries we confirmed. Check which service and role each one covers." },
    { label: "EU certificate for remote ID checks (ETSI TS 119 461)", test: held(/119 ?461/) },
    { label: "US identity proofing approval (NIST IAL2)", test: held(/IAL2/), note: "On the Kantara Initiative list in good standing." },
    { label: "More than one data region", test: (q) => on(q.capabilities?.data_residency), note: "At some vendors the choice needs an enterprise plan or a contract term." },
    { label: "NFC chip reading with iOS and Android SDKs", test: (q) => on(q.capabilities?.nfc) && q.integration?.sdk_ios?.status === "yes" && q.integration?.sdk_android?.status === "yes" && !NFC_NARROW.includes(q.slug), note: "Often a paid extra or switched on by request." },
    { label: "Data check in Brazil with a named source", test: (q) => on(q.capabilities?.db_verification) && (q.capabilities.db_verification.markets || []).some((m) => m.market === "BR" && m.data_source), note: "Mostly the CPF taxpayer registry." },
  ],
};
// Transaction Monitoring reads the facts in the scorer's block; "partial" never counts.
const tmHas = (k) => (q) => q.category_scores?.["transaction-monitoring"]?.facts?.[k] === "yes";
REQUIREMENTS["transaction-monitoring"] = [
  { label: "Files suspicious activity reports directly with an authority", test: tmHas("filing"), note: "Check that your authority is covered: most name FinCEN." },
  { label: "Published price per transaction", test: tmHas("price") },
  { label: "Upload of past transactions", test: tmHas("history_import") },
  { label: "A second person has to approve before a case closes", test: tmHas("four_eyes") },
  { label: "Full case export for an auditor or a partner bank", test: tmHas("case_export") },
  { label: "Different rules or thresholds by customer segment", test: tmHas("segment_rules") },
];
export const requirementRows = (c, list) => (REQUIREMENTS[c.slug] || [])
  .map((r) => ({ label: r.label, note: r.note, list: list.filter((q) => q && r.test(q)) })).filter((r) => r.list.length > 1);

// KYB requirements with the example company chart. Yes and add-on count, partial does not.
export function kybCover(list) {
  const has = (q, ...ks) => ks.every((k) => ["yes", "add_on"].includes(q.capabilities?.[k]?.status));
  const REQ = [
    { key: "docs", label: "Registry documents", ks: ["kyb_registry_docs"], text: "The vendor gets the extract or filing from the register, so your customer does not have to upload it." },
    { key: "layers", label: "Ownership in layers", ks: ["kyb_ubo_layers"], text: "It follows holding companies down to the people behind them.", note: "Signzy describes this for eight Asia-Pacific markets." },
    { key: "people", label: "KYC on owners", ks: ["kyb_ubo_kyc"], text: "Each owner is then checked as a person in the same case.", note: "Ask if that means an ID and a selfie or only a database match." },
    { key: "screen", label: "Sanctions and adverse media", ks: ["kyb_entity_screening", "adverse_media"], text: "The company and its owners are screened against lists and news.", note: "At some vendors screening costs extra." },
  ];
  const all = list.filter((q) => REQ.every((r) => has(q, ...r.ks)));
  return {
    rows: REQ.map((r) => {
      const l = list.filter((q) => has(q, ...r.ks)), out = list.filter((q) => !l.includes(q));
      return { ...r, list: l.map((q) => ({ slug: q.slug, name: q.name, all: all.includes(q) })), missing: out.length && out.length < 3 ? out.map((q) => q.name).join(" and ") : null };
    }),
    all: all.map((q) => ({ slug: q.slug, name: q.name, box: wordmarkBox(q.logo?.wordmark, { area: 2700, minH: 18, maxH: 30, maxW: 124 }), markets: [kybMarket(q, "US") && "US", kybMarket(q, "GB") && "UK", kybEu(q) === 27 && "all 27 EU countries"].filter(Boolean).join(", ") || "None named directly" })),
  };
}

export const fullLede = (c) => FULL[c.evidence]?.lede || "";

export function v2Evidence(c, q, fit) {
  if (c.evidence === "igaming") return { ...igamingTop3(q), chips: igamingChips(q) };
  if (c.evidence === "age") return { ...ageTop3(q), chips: ageChips(q) };
  if (c.evidence === "liveness") return { ...livenessTop3(q), chips: livenessChips(q), tools: livenessTools(c, q) };
  if (c.evidence === "aml") return { ...amlTop3(q), chips: amlChips(q) };
  if (c.evidence === "fraud") return { ...fraudTop3(q), chips: fraudChips(q) };
  if (c.evidence === "ekyc") return { ...ekycTop3(q), chips: ekycChips(q) };
  if (c.evidence === "travel-rule") return { ...travelRuleTop3(q, fit), chips: travelRuleChips(q, fit) };
  const f = top3Facts(q);
  return {
    cols: [
      { label: "Liveness test (iBeta)", ok: f.padOk ? f.pad : "", text: f.padOk ? "" : f.pad },
      { label: "Trust framework", ok: f.frameworkOk ? f.framework : "", text: f.frameworkOk ? "" : f.framework },
    ],
    chips: evidenceChips(q),
  };
}
