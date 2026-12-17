// Budget KYC page helpers (docs/scoring-budget-kyc.md): turns a provider's budget{} block and pricing.items
// into the figures the cost calculator needs. Prices are read from pricing.items by label, never typed twice;
// non-USD prices use budget.fx (ECB reference rate). Used by src/categories.11tydata.js.

const AMOUNT = /[$€£]\s?([\d,]+(?:\.\d+)?)/g;

// Amount named by a budget{} reference: "Label" or { label, pick } (pick = which amount when a value lists several).
export function amount(d, ref) {
  const r = typeof ref === "string" ? { label: ref } : ref;
  const it = (d.pricing?.items || []).find((x) => x.label === r.label);
  if (!it) throw new Error(`budget: ${d.slug}: pricing item not found: ${r.label}`);
  const v = [...String(it.value).matchAll(AMOUNT)].map((m) => +m[1].replace(/,/g, ""))[r.pick ?? 0];
  if (v == null) throw new Error(`budget: ${d.slug}: no amount in "${it.value}"`);
  return v;
}

const rate = (b) => (b.currency === "USD" ? 1 : b.fx?.rate);
const round4 = (x) => Math.round(x * 10000) / 10000;

// Highest confirmed iBeta ISO/IEC 30107-3 level on the record, or 0.
export function padLevel(d) {
  return Math.max(0, ...(d.certifications || [])
    .filter((c) => /30107/.test(c.name) && c.status === "confirmed")
    .map((c) => +(((c.name + " " + (c.what || "")).match(/Level\s*(\d)/i) || [])[1] || 1)));
}

// Calculator input for one ranked provider. Monthly monitoring is described, not computed, so the page
// script can cost it for the visitor's own volume.
export function calcProvider(d, rank, entry) {
  const b = d.budget;
  if (!b?.options?.length) return null;
  const fx = rate(b);
  if (!fx) throw new Error(`budget: ${d.slug}: no fx rate for ${b.currency}`);
  const usd = (ref) => round4(amount(d, ref) * fx);
  const sum = (refs) => round4((refs || []).reduce((a, r) => a + amount(d, r), 0) * fx);
  const mon = b.monitoring || null;
  const opts = b.options.map((o) => {
    let monitoring = null;
    if (mon && (!mon.plan || mon.plan === o.plan)) {
      monitoring = mon.included ? { kind: "included" } : { kind: mon.basis, value: usd(mon.item) };
    }
    return {
      plan: o.plan,
      per: sum([...o.check, ...(o.per_user_monthly || [])]),
      min: o.minimum ? usd(o.minimum.item) : 0,
      // covers_checks true (vendor says so) or "estimator" (the vendor's own cost estimator shows no separate minimum
      // line): the minimum is a floor. Otherwise it is counted on top of the checks.
      minOnTop: !!o.minimum && !o.minimum.covers_checks,
      amlIncl: !!o.aml_included,
      amlAdd: o.aml ? sum(o.aml) : null,
      monitoring,
    };
  });
  const lvl = padLevel(d);
  const t = b.terms || {};
  const lowMin = Math.min(...opts.map((o) => o.min));
  const badges = [
    t.self_serve === "yes" ? { label: "Self-serve", tone: "plain" } : null,
    t.contract === "none" ? { label: "No contract", tone: "plain" } : null,
    lowMin === 0 ? { label: "No minimum", tone: "plain" }
      : opts.some((o) => o.minOnTop) ? { label: "Minimum counted on top", tone: "plain" }
      : b.options.some((o) => o.minimum?.covers_checks === "estimator") ? { label: "Minimum covers checks, per estimator", tone: "plain" }
      : { label: "Minimum covers checks", tone: "plain" },
    lvl ? { label: `iBeta Level ${lvl}`, tone: "proof" } : { label: "No lab liveness letter", tone: "warn" },
  ].filter(Boolean);
  const notes = [
    ...(b.currency !== "USD" ? [`Priced in ${b.currency === "EUR" ? "euros" : "pounds"}`] : []),
    ...(b.starting_from ? ['"Starting from" price'] : []),
    ...(b.face_match === "not_named" ? ["Face match not named"] : []),
    ...(b.options.some((o) => o.minimum?.covers_checks === "estimator") ? ["Minimum treated as covering checks, as the vendor's cost estimator shows"] : []),
    ...(b.billing_note ? [b.billing_note] : []),
    ...(b.free_note ? [b.free_note] : []),
  ];
  return {
    slug: d.slug, name: d.name, rank, url: `/providers/${d.slug}/`,
    wordmark: d.logo?.wordmark || null,
    score: d.category_scores?.["cheap-kyc"]?.score ?? null,
    tradeoff: entry?.tradeoff || "",
    quoteAbove: b.quote_above || null,
    badges, notes, opts,
  };
}

// The cheapest three rows of the compact calculator (v3/cost-calc-mini.njk) at build time. Same rule and money format as its script.
const usd = (x) => (x > 0 && x < 10 ? "$" + x.toFixed(2) : "$" + Math.round(x).toLocaleString("en-US"));
export function cheapestRows(priced, slugs, n) {
  return (priced || []).filter((p) => slugs.includes(p.slug) && !(p.quoteAbove && n > p.quoteAbove)).map((p) => {
    const best = p.opts.map((o) => ({ o, c: o.minOnTop ? n * o.per + o.min : Math.max(n * o.per, o.min) })).reduce((a, b) => (b.c < a.c ? b : a));
    return { name: p.name, url: p.url, plan: best.o.plan, c: best.c, month: usd(best.c), each: usd(best.c / n) };
  }).sort((a, b) => a.c - b.c).slice(0, 3);
}
