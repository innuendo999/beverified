// Glossary helpers shared by the term pages, the hub, category matrices and llms.txt.
// Terms: src/_data/glossary/<slug>.yml (spec docs/glossary-spec.md).
import markdownIt from "markdown-it";
import { CAP_LABELS, CAP_STATUS, CERT_KEYS, certCell } from "./capabilities.js";

export const CLUSTERS = [
  { key: "identity", label: "Identity verification" },
  { key: "aml", label: "AML and due diligence" },
  { key: "kyb", label: "Business verification (KYB)" },
  { key: "crypto", label: "Crypto and the Travel Rule" },
  { key: "age", label: "Age assurance" },
  { key: "fraud", label: "Fraud prevention" },
  { key: "standards", label: "Laws, standards and certifications" },
];

const slugify = (t) => String(t).toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const md = markdownIt({ html: false, linkify: false, typographer: false });
md.core.ruler.push("heading_ids", (state) => {
  const t = state.tokens;
  for (let i = 0; i < t.length; i++)
    if (t[i].type === "heading_open" && ["h2", "h3"].includes(t[i].tag) && !t[i].attrGet("id")) t[i].attrSet("id", slugify(t[i + 1].content));
});
export const renderMd = (s) => md.render(String(s || ""));

// Capability key -> term URL, for links from matrix headers. When several terms declare the same key
// (sanctions_pep: Sanctions screening and Politically exposed person), the term whose slug starts with
// the key's first word wins, so "Sanctions & PEP" links to sanctions screening; otherwise the first term.
export const termForCapability = (terms) => {
  const out = {};
  for (const t of terms || []) {
    if (!t.capability) continue;
    const lead = t.capability.split("_")[0];
    const slug = String(t.url || "").split("/").filter(Boolean).pop() || "";
    if (!out[t.capability] || (slug.startsWith(lead) && !out[t.capability].lead)) out[t.capability] = { url: t.url, lead: slug.startsWith(lead) };
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.url]));
};

// Providers whose record shows the capability (core, add-on, partial; for certificates: confirmed or vendor-stated).
// Order: core or confirmed first, then score. Only providers with a recorded value are listed.
const ORDER = { yes: 0, confirmed: 0, seen_under_nda: 0, add_on: 1, partial: 1, vendor_stated: 1, in_progress: 2 };
export const providersFor = (key, allProviders) => {
  if (!key || !CAP_LABELS[key]) return null;
  const rows = [];
  let recorded = 0, checked = null;
  for (const p of Object.values(allProviders || {})) {
    if (p.status && p.status !== "published") continue;
    const v = CERT_KEYS.includes(key) ? certCell(key, p.certifications) : p.capabilities?.[key];
    if (!v || !v.status || v.status === "not_disclosed") continue;
    recorded++;
    if (!(v.status in ORDER)) continue;
    const st = CAP_STATUS[v.status] || CAP_STATUS.not_disclosed;
    let label = st[1], note = v.note || v.names || null;
    if (key === "liveness_pad" && v.level) label = v.status === "confirmed" ? `Level ${v.level}` : `Level ${v.level}, vendor-stated`;
    // Prefer the date this key was checked; fall back to the record-level date.
    const c = (v.checked ? String(v.checked).slice(0, 7) : null) || p.capabilities?.checked || p.last_verified?.slice(0, 7);
    if (c && (!checked || c > checked)) checked = c;
    rows.push({ slug: p.slug, name: p.name, score: p.score, status: v.status, sym: st[0], label, note: note ? note.charAt(0).toUpperCase() + note.slice(1) : null });
  }
  rows.sort((a, b) => ORDER[a.status] - ORDER[b.status] || (b.score ?? 0) - (a.score ?? 0) || a.name.localeCompare(b.name));
  if (!rows.length) return null;
  const cert = CERT_KEYS.includes(key);
  return { key, label: CAP_LABELS[key], rows, recorded, checked, cert, summary: offerSummary(rows, recorded, CAP_LABELS[key], cert) };
};

// The sentence above the "Providers that offer it" table. Counts come from the rows, so "All N offer it"
// is said only when every recorded answer is core or add-on; partial and "no" answers are counted out loud.
const FULL = new Set(["yes", "add_on", "confirmed", "seen_under_nda"]);
const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
export const offerSummary = (rows, recorded, label, cert) => {
  if (cert) return `${n(rows.length, "reviewed provider has", "reviewed providers have")} a result on record for ${label}.`;
  const full = rows.filter((r) => FULL.has(r.status)).length, part = rows.length - full, none = recorded - rows.length;
  const answer = `reviewed providers with a recorded answer for "${label}"`;
  if (!part && !none) return `${recorded === 2 ? "Both" : `All ${recorded}`} ${answer} offer it, in the core product or as an add-on.`;
  const bits = [];
  if (full) bits.push(`${n(full, "offers", "offer")} it in the core product or as an add-on`);
  if (part) bits.push(`${n(part, "covers", "cover")} it only in part`);
  if (none) bits.push(`${n(none, "does", "do")} not offer it`);
  const list = bits.length > 1 ? `${bits.slice(0, -1).join(", ")} and ${bits.at(-1)}` : bits[0];
  return `Of the ${recorded} ${answer}, ${list}.`;
};
