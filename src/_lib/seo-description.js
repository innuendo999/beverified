// Price-first meta description for review pages (SEO test 2026-12, reports/seo-tests.csv).
// Opt-in per record: seo.price_lead = { items: [{ label, as }], tail }.
//   label  = exact pricing.items[].label to read (the value is never typed here)
//   as     = phrase with {v} where the item's value goes (default "{label}: {v}")
//   tail   = short closing phrase
// Third-party items must name their source in `as` (rule: label estimates inline).
// Returns null when the record has no price_lead, or when a label is not found, so the page
// keeps its hand-written seo.description and the build check reports the miss.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function checkedLabel(ym) {
  const m = /^(\d{4})-(\d{2})/.exec(String(ym || ""));
  return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : null;
}

export function priceLead(p) {
  const lead = p?.seo?.price_lead;
  if (!lead?.items?.length) return null;
  const items = p.pricing?.items || [];
  const parts = [];
  for (const want of lead.items) {
    const it = items.find((i) => i.label === want.label);
    if (!it) return null;
    const tpl = want.as || "{label}: {v}";
    // Mid-sentence values start lower case ("Essentials from $1.50"), unless they open with an acronym.
    const v = tpl.startsWith("{v}") || !/^[A-Z][a-z]/.test(it.value) ? it.value : it.value[0].toLowerCase() + it.value.slice(1);
    parts.push(tpl.replace("{label}", it.label).replace("{v}", v));
  }
  const checked = checkedLabel(p.pricing?.verified);
  const head = checked ? `${p.name} pricing, checked ${checked}:` : `${p.name} pricing:`;
  return `${head} ${parts.join(" ")}${lead.tail ? ` ${lead.tail}` : ""}`.replace(/\s+/g, " ").trim();
}

export function missingPriceLead(p) {
  const lead = p?.seo?.price_lead;
  if (!lead?.items?.length) return [];
  const labels = new Set((p.pricing?.items || []).map((i) => i.label));
  return lead.items.filter((w) => !labels.has(w.label)).map((w) => w.label);
}
