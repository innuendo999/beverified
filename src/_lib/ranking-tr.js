import { wordmarkBox } from "./wordmark.js";

// Travel Rule ranking layout (category file `layout: tr`; owner approved the design canvas
// "BeVerified: Travel Rule ranking page, redesign for Travel Rule 1.0 (proposal)", 2026-12-07).
// Everything here is read from the provider record (networks[], category_scores.travel-rule, pricing) and
// src/_data/travelRuleFit.yml (network names, deployment reading). Nothing is typed by hand.

// networks[] statuses that reach a counterparty today, and how each reads on the page.
// pending, planned, outdated (old protocol version), not_found and fallback (email) do not count as reach.
const REACH = {
  built_in: "", live: "", own: "", claimed: "",
  bridge: " via bridge", via_membership: " (your own membership)", inbound: " (receive only)",
};

// Record name -> one display name, so the same network reads the same way on every row and in the picker.
function netLabel(name, slug, fit) {
  if (/^own network$/i.test(name)) {
    const key = fit?.own_network?.[slug];
    const n = (fit?.networks || []).find((x) => x.key === key);
    return n ? n.label.replace(/ network$/, "").replace(/^CryptoSwift STRIP$/, "STRIP") : "Own network";
  }
  const n = (fit?.networks || []).find((x) => (x.aliases || []).some((a) => a.toLowerCase() === String(name).toLowerCase()));
  if (!n) return name;
  return n.key === "trp" ? "TRP" : n.key === "cryptoswift" ? "STRIP" : n.label.replace(/ network$/, "");
}

// One provider's networks: confirmed by the other side (evidence: independent) and stated by the vendor.
export function trNetworks(q, fit) {
  const ok = [], st = [], keys = [];
  for (const n of q?.networks || []) {
    if (!n.name || !(n.status in REACH) || /,/.test(n.name) || /^other networks$/i.test(n.name)) continue;
    const label = netLabel(n.name, q.slug, fit);
    const own = n.status === "own";
    keys.push({ key: label, how: n.evidence === "independent" && !own ? "ok" : "st" });
    const text = label + (own ? " (own network)" : REACH[n.status]);
    (n.evidence === "independent" && !own ? ok : st).push(text);
  }
  return { ok, st, keys };
}

// Criterion scores in rubric order, from the generated category_scores block.
function trCriteria(q, slug) {
  return (q?.category_scores?.[slug]?.breakdown || []).map((b) => Math.round(b.score * 10) / 10);
}

// Per entry: networks, deployment and criterion scores for the table, the cards and the reach check.
export function trEntry(c, q, fit) {
  if (!q) return null;
  const nets = trNetworks(q, fit);
  return {
    ok: nets.ok, st: nets.st, keys: nets.keys,
    deploy: fit?.deploy?.[q.slug]?.short || "Not stated",
    crit: trCriteria(q, c.slug),
    // Wordmarks sized to the same visual area: large on the top 3 cards, small in the table and the lists.
    // A square mark (icon: true) sits next to the provider name; no wordmark = the name as text.
    wmL: wordmarkBox(q.logo?.wordmark, { area: 5600, minH: 26, maxH: 42, maxW: 190, iconH: 36 }),
    wmS: wordmarkBox(q.logo?.wordmark, { area: 2600, minH: 18, maxH: 28, maxW: 132, iconH: 26 }),
  };
}

// Picker options for the reach check: every network at least one listed provider reaches, in the order of
// travelRuleFit.yml, then any other name; each with how many listed providers reach it.
export function trPicker(entries, fit) {
  const order = (fit?.networks || []).map((n) => (n.key === "trp" ? "TRP" : n.key === "cryptoswift" ? "STRIP" : n.label.replace(/ network$/, "")));
  const count = new Map();
  for (const e of entries) for (const k of new Set((e.tr?.keys || []).map((x) => x.key))) count.set(k, (count.get(k) || 0) + 1);
  const names = [...count.keys()].sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  });
  return names.map((name) => ({ name, n: count.get(name) }));
}
