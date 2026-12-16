// Evidence shown on ranking layout v2 (owner, 2026-11-17): the top 3 table and the chips on each list row.
// Read from the provider record only. Green ("ok") is used only for a confirmed independent check
// (owner rule, 2026-11-16); vendor claims and gaps are plain.

const has = (c) => c && ["yes", "add_on", "partial"].includes(c.status);
const certs = (q) => q?.certifications || [];
const FRAMEWORKS = [["UK DIATF", /DIATF|DVSTF|Digital Verification Serv|UK DVS/i], ["ISO/IEC TS 29003", /29003/], ["ETSI TS 119 461", /119 ?461/], ["Kantara IAL2", /800-63|IAL ?2/i]];

// Highest iBeta ISO/IEC 30107-3 level we confirmed, or 0.
export function padLevel(q) {
  const lv = certs(q).filter((c) => /30107/.test(c.name) && c.status === "confirmed")
    .map((c) => +(((c.name + " " + (c.what || "")).match(/Level\s*(\d)/i) || [])[1] || 1));
  return lv.length ? Math.max(...lv) : 0;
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
// for an age assurance certificate or KJM assessment we opened. Fit flags for the fit filter; no shortlist yet.
const AGE_METHODS = [["age_facial_estimation", "Face estimation"], ["age_document", "Photo ID"], ["age_open_banking", "Open banking"],
  ["age_mobile_operator", "Mobile operator"], ["age_credit_card", "Credit card"], ["age_digital_id", "Digital ID"], ["age_email_estimation", "Email estimation"]];
const AGE_NO_FACE = ["age_open_banking", "age_mobile_operator", "age_credit_card", "age_email_estimation"];
const AGE_CERT = /27566|ACCS|PAS ?1296/;
const ageMethods = (q) => AGE_METHODS.filter(([k]) => q?.capabilities?.[k]?.status === "yes").map(([, l]) => l);
const ageCert = (q) => {
  const c = certs(q).filter((x) => AGE_CERT.test(x.name));
  return c.find((x) => x.status === "confirmed") ? "confirmed" : c.length ? "vendor" : "";
};
export function ageTop3(q) {
  const m = ageMethods(q), cert = ageCert(q);
  return { cols: [
    { label: "Age checks offered", icon: "id-card", ok: "", text: m.length ? `${m.length} of 7: ${m.join(", ")}` : "None stated" },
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
export function ageTools(q) {
  const c = q?.capabilities || {}, yes = (k) => c[k]?.status === "yes";
  // Device and over/under filters wait for age_on_device and age_signal_only (Age Verification 1.0 data pass).
  return { fit: { noface: AGE_NO_FACE.some((k) => yes(k)), reuse: yes("age_reusable") } };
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

export function v2Evidence(c, q, fit) {
  if (c.evidence === "igaming") return { ...igamingTop3(q), chips: igamingChips(q) };
  if (c.evidence === "age") return { ...ageTop3(q), chips: ageChips(q), tools: ageTools(q) };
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
