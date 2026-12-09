// Guide "PEP, sanctions and adverse media screening": price table data.
// Rows come from src/_data/screening.yml; every price is read from the provider record's pricing.items
// by label, so the guide, the review and the KYC Pricing Index show the same figure. A label that is
// not in the record fails the build. Months are formatted for display; nothing is typed twice.
import fs from "node:fs";
import yaml from "js-yaml";

const cfg = yaml.load(fs.readFileSync(new URL("./screening.yml", import.meta.url), "utf8"));
const dir = new URL("./providers/", import.meta.url);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const month = (ym) => { const [y, m] = String(ym || "").split("-"); return y && m ? `${MONTHS[Number(m) - 1]} ${y}` : null; };
const LIST_KEYS = ["sanctions", "pep", "adverse"];
const LIST_STATES = ["stated", "separate", "enterprise", "none"];

function record(slug) {
  const f = new URL(`${slug}.yml`, dir);
  if (!fs.existsSync(f)) throw new Error(`screeningView: no provider record for "${slug}"`);
  return yaml.load(fs.readFileSync(f, "utf8"));
}

function item(rec, label) {
  const it = (rec.pricing?.items || []).find((i) => i.label === label);
  if (!it) throw new Error(`screeningView: ${rec.slug} has no pricing item "${label}"`);
  return { label: it.label, value: String(it.value), verified: it.verified || null, kind: it.kind };
}

export default function () {
  const rows = cfg.rows.map((r) => {
    const rec = record(r.slug);
    const prices = r.price.map((l) => item(rec, l));
    const monitoring = r.monitoring ? item(rec, r.monitoring) : null;
    const plan = (r.plan || []).map((l) => item(rec, l));
    const separate = r.separate ? item(rec, r.separate) : null;
    for (const k of LIST_KEYS) {
      if (!LIST_STATES.includes(r.lists?.[k])) throw new Error(`screeningView: ${r.slug} lists.${k} must be one of ${LIST_STATES.join(", ")}`);
    }
    if (Object.values(r.lists).includes("separate") && !separate) throw new Error(`screeningView: ${r.slug} marks a list as separate but names no separate item`);
    const used = [...prices, monitoring, ...plan, separate].filter(Boolean);
    const oldest = used.map((i) => i.verified).filter(Boolean).sort()[0] || null;
    return {
      slug: r.slug,
      name: rec.name,
      prices,
      monitoring,
      plan,
      separate,
      lists: r.lists,
      adverse: r.lists.adverse === "stated" || r.lists.adverse === "separate",
      note: r.note,
      listsUrl: r.lists_url,
      checked: month(oldest),
      checkedIso: oldest,
    };
  });
  const checkedDate = cfg.checked instanceof Date ? cfg.checked : new Date(`${cfg.checked}T00:00:00Z`);
  // price(slug, label): a record's price item value for running text, so prose never retypes a price.
  const price = (slug, label) => item(record(slug), label).value;
  return {
    price,
    rows,
    cases: cfg.cases || [],
    count: rows.length,
    withMonitoring: rows.filter((r) => r.monitoring).length,
    withAdverse: rows.filter((r) => r.adverse).length,
    checked: checkedDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
    checkedIso: cfg.checked instanceof Date ? cfg.checked.toISOString().slice(0, 10) : String(cfg.checked),
  };
}
