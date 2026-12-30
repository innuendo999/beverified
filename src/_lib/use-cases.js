// Use-case fit table on reviews ("{Provider} for KYC / KYB / AML / age verification / crypto").
// Fills the use_case_verdicts[] shape of docs/data-schema.md at build time; nothing is typed per provider.
// Read from: capabilities{} statuses, confirmed certifications[], networks[] and the rank order in
// src/_data/rankings.yml. A row with no data (not ranked, every key missing or not disclosed) is left out.

const LABEL = {
  identity_verification: "ID document check", liveness: "liveness", nfc: "NFC chip reading", video_ident: "video ident",
  doc_forensics: "document forensics", reusable_id: "reusable KYC",
  kyb_registry: "company registry checks", kyb_ubo: "UBO discovery", kyb_entity_screening: "business screening",
  kyb_monitoring: "business monitoring", kyb_documents: "company documents",
  sanctions_pep: "sanctions and PEP screening", transaction_monitoring: "transaction monitoring", adverse_media: "adverse media",
  ongoing_monitoring: "ongoing monitoring", case_management: "case management",
  age_document: "age from an ID", age_facial_estimation: "facial age estimation", age_email_estimation: "email age estimation",
  age_mobile_operator: "mobile operator check", age_credit_card: "credit card check", age_open_banking: "open banking",
  age_digital_id: "digital ID", age_reusable: "reusable age result",
};

// core = keys that decide the status; extra = keys that may only add to the reason.
// rankings = rankings.yml keys, first match wins for the "Ranked #n" link.
// certs = certification programs that count as independent evidence for that use case.
export const USE_CASES = [
  { id: "kyc", name: "KYC", rankings: ["kyc", "identity-verification"],
    core: ["identity_verification", "liveness"], extra: ["nfc", "video_ident", "doc_forensics", "reusable_id"],
    certs: ["ibeta_pad", "pad_other", "uk_dvs", "fido_face", "fido_docauth"] },
  { id: "kyb", name: "KYB", rankings: ["kyb"],
    core: ["kyb_registry", "kyb_ubo", "kyb_entity_screening"], extra: ["kyb_monitoring", "kyb_documents"], certs: [] },
  { id: "aml", name: "AML", rankings: ["aml", "aml/banks"],
    core: ["sanctions_pep", "transaction_monitoring"], extra: ["adverse_media", "ongoing_monitoring", "case_management"], certs: [] },
  { id: "age", name: "age verification", rankings: ["age-verification"],
    core: ["age_document", "age_facial_estimation", "age_email_estimation", "age_mobile_operator", "age_credit_card",
      "age_open_banking", "age_digital_id", "age_reusable"], extra: [], certs: ["accs"], certMatch: /\bage\b|1296|27566/i },
  // Crypto has no capability key of its own: the row shows only when the provider is ranked for crypto or
  // Travel Rule, or its record lists Travel Rule networks; the reason reuses the KYC and AML keys.
  { id: "crypto", name: "crypto", rankings: ["crypto", "travel-rule"], core: [],
    extra: ["identity_verification", "sanctions_pep", "transaction_monitoring"], certs: [], networks: true },
];

// Ranking names in the link text ("Ranked #3 of 11 in KYB").
const SHORT = { kyc: "KYC", "identity-verification": "Identity Verification", kyb: "KYB", aml: "AML", "aml/banks": "AML for banks",
  "age-verification": "Age Verification", crypto: "Crypto KYC", "travel-rule": "Travel Rule" };
const KIND = { yes: "yes", add_on: "add_on", partial: "partial", beta: "partial", no: "no" };
const ORDER = ["yes", "partial", "add_on", "no"];
const VERDICT = { ranked: "Ranked", yes: "Covered", partial: "Partly covered", add_on: "Add-on", no: "Not offered" };
const LIVE_NET = ["built_in", "own", "live"];

const kind = (p, k) => KIND[p.capabilities?.[k]?.status] || null;
const list = (xs, max = 3) => {
  const a = xs.slice(0, max);
  const s = a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "";
  if (xs.length <= max) return s;
  return `${a.join(", ")} and ${xs.length - max} more`;
};
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

function rankIn(p, uc, rankings, categories, skip) {
  for (const key of uc.rankings) {
    if ((SHORT[key] || key) === skip) continue;
    const r = rankings?.[key];
    const i = (r?.providers || []).findIndex((x) => x.slug === p.slug);
    if (i < 0) continue;
    const c = Object.values(categories || {}).find((x) => x.slug === key.replace("/", "-")) || Object.values(categories || {}).find((x) => x.slug === key) || {};
    return { pos: i + 1, of: r.providers.length, url: c.url || `/providers/${key}/`, short: SHORT[key] || key };
  }
  return null;
}

export function useCaseVerdicts(p, rankings, categories) {
  const out = [];
  for (const uc of USE_CASES) {
    const keys = [...uc.core, ...uc.extra.filter((k) => !uc.core.includes(k))];
    const by = { yes: [], partial: [], add_on: [], no: [] };
    for (const k of keys) { const s = kind(p, k); if (s) by[s].push(k); }
    const coreKinds = uc.core.map((k) => kind(p, k)).filter(Boolean);
    const nets = uc.networks ? (p.networks || []).filter((n) => LIVE_NET.includes(n.status)) : [];
    const rank = rankIn(p, uc, rankings, categories);

    let verdict = rank ? "ranked" : ORDER.find((s) => coreKinds.includes(s)) || null;
    // Liveness inside an age check is not KYC: a record that says identity verification is not offered reads "Not offered".
    const notForKyc = !rank && uc.id === "kyc" && kind(p, "identity_verification") === "no" && verdict && verdict !== "no";
    if (notForKyc) verdict = "no";
    if (!verdict && uc.networks && nets.length) verdict = by.yes.length ? "yes" : "partial";
    if (!verdict) continue;

    // Reason: what the record says the provider covers, plainly; for "Not offered", what it does not.
    const parts = [];
    if (notForKyc) parts.push("ID and selfie checks are not sold for KYC");
    else if (verdict === "no") parts.push(`${cap(list(by.no.map((k) => LABEL[k])))} not offered`);
    else {
      if (by.yes.length) parts.push(cap(list(by.yes.map((k) => LABEL[k]))));
      if (by.partial.length) parts.push(`partly ${list(by.partial.map((k) => LABEL[k]), 2)}`);
      if (by.add_on.length) parts.push(`${list(by.add_on.map((k) => LABEL[k]), 2)} as an add-on`);
      if (nets.length) parts.push(`Travel Rule via ${list(nets.map((n) => (/^own network$/i.test(n.name) ? "its own network" : n.name)), 3)}`);
    }
    const certs = (p.certifications || []).filter((c) => c.status === "confirmed" && uc.certs.includes(c.program)
      && (!uc.certMatch || uc.certMatch.test(`${c.name} ${c.what || ""}`)));
    const firstSrc = (by.yes[0] || by.partial[0] || by.add_on[0] || by.no[0]);
    out.push({
      use_case: uc.name,
      id: uc.id,
      verdict,
      label: rank ? `Ranked #${rank.pos} of ${rank.of}` : VERDICT[verdict],
      reason: parts.length ? cap(parts.join("; ")) : null,
      evidence: certs.length ? "independent" : "vendor",
      cert: certs[0]?.name || null,
      source: certs[0]?.source ?? (firstSrc ? p.capabilities[firstSrc].source ?? null : null),
      rank,
      also: uc.id === "crypto" && rank ? rankIn(p, uc, rankings, categories, rank.short) : null, // Crypto KYC and Travel Rule both rank it
    });
  }
  return out;
}
