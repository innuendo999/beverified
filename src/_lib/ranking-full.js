// Full-list rankings (category file `layout: full`, proposal 2026-12-16; first on KYB): every provider scored on the
// category's own rubric is listed, not only the top 10. rankings.yml keeps the edited top 10 (cards, awards, menu,
// capabilities table); positions 11 and up are derived here from category_scores.<slug>, never typed.
// Payment plays no part in the order: a paid "Visit website" button is opt-in per provider (`site_links` in the category
// file for positions 11 and up, `site_link` in rankings.yml for the top 10) and sits on the provider's own row.

import { kybFacts } from "./ranking-evidence.js";

const cs = (q, key) => q?.category_scores?.[key];
const r3 = (x) => Math.round((x ?? 0) * 1000);
// Unrounded where the scorer stores it, else worked out from the breakdown (missing criteria share out their weight).
const worked = (b) => { const k = (b || []).filter((x) => x?.score != null && x.weight); const w = k.reduce((a, x) => a + x.weight, 0); return w ? k.reduce((a, x) => a + x.score * x.weight, 0) / w : null; };
// `net` = unrounded minus the deduction for counted incidents, where a scorer writes one (Travel Rule).
const exact = (q, key) => r3(cs(q, key)?.net ?? cs(q, key)?.unrounded ?? worked(cs(q, key)?.breakdown) ?? cs(q, key)?.score);
const OWNERSHIP = "Ownership and people";
const crit = (q, key, name) => cs(q, key)?.breakdown?.find((b) => b.criterion === name)?.score ?? 0;

// Providers scored in this category and not in the edited list, in score order (unrounded, then the ownership criterion).
export function restOfRanking(c, rankings, providers) {
  const top = rankings[c.slug]?.providers || [];
  const listed = new Set(top.map((r) => r.slug));
  const all = Object.entries(providers).map(([slug, q]) => [slug, q]).filter(([, q]) => q.status === "published" && cs(q, c.slug)?.score != null);
  const rest = all.filter(([slug]) => !listed.has(slug)).sort(([, a], [, b]) =>
    exact(b, c.slug) - exact(a, c.slug) || crit(b, c.slug, OWNERSHIP) - crit(a, c.slug, OWNERSHIP) || a.name.localeCompare(b.name));
  // The edited top must be the real top: nobody below it may score higher, or the build stops.
  const floor = Math.min(...top.map((r) => exact(providers[r.slug], c.slug)));
  if (rest.length && exact(rest[0][1], c.slug) > floor)
    throw new Error(`${c.slug}: ${rest[0][0]} scores higher than the last provider in rankings.yml; update the edited list`);
  // Eleventy first runs computed data on placeholder values, where the list is empty: check only a real list.
  if (rest.length) for (const s of c.site_links || []) if (!rest.some(([slug]) => slug === s)) throw new Error(`${c.slug}: site_links names ${s}, which is not listed below the edited top`);
  return rest.map(([slug, q]) => ({ slug, name: q.name, tagline: q.tagline, pros: q.pros || [], cons: q.cons || [], from_review: true, site_link: (c.site_links || []).includes(slug) }));
}

export function listOf(c, rankings, providers) {
  const top = rankings[c?.slug]?.providers || [];
  if (c?.layout !== "full") return top;
  // KYC (2026-12-17): rankings.yml names every provider, and an entry without its own tagline or cons takes them from the
  // review. The order must follow the score, or the build stops.
  if (c.full_in_rankings) {
    const sc = (r) => (c.score_source === "category" ? exact(providers[r.slug], c.slug) : providers[r.slug].score) ?? 0;
    const all = [...top], known = all.filter((r) => r && providers[r.slug]); // Eleventy first runs this on placeholder values
    known.forEach((r, i) => {
      if (i && sc(r) > sc(known[i - 1])) throw new Error(`${c.slug}: ${r.slug} scores higher than ${known[i - 1].slug} above it; fix the order in rankings.yml`);
    });
    return all.map((r) => { const q = r && providers[r.slug]; return q ? { ...r, tagline: r.tagline || q.tagline, cons: r.cons || q.cons || [] } : r; });
  }
  return [...top, ...restOfRanking(c, rankings, providers)];
}

// How many providers a ranking page lists (hubs, related categories, llms.txt, quick answer check).
export function listedCount(key, categories, rankings, providers) {
  const c = Object.values(categories || {}).find((x) => x.slug === key);
  return c ? listOf(c, rankings, providers).length : (rankings[key]?.providers || []).length;
}

// The weak point on each row. Edited top 10: an entry of cons[] in rankings.yml (the first, or the one named by card_con,
// counted from 1; card_con: 0 = use the lowest criterion as below). Below it: the lowest criterion of the category score among those that weigh 10% or more (a tie goes to
// the heavier weight), because the review's own cons are about the whole product.
export function weakPoint(c, q, r, rubric) {
  // weak_from: review (Identity Verification, 2026-12-17): the category is the product the review is about, so its first con fits.
  if ((!r.from_review || c.weak_from === "review") && r.card_con !== 0) {
    const con = r.cons?.[(r.card_con || 1) - 1];
    if (!con) throw new Error(`${c.slug}: ${r.slug} needs a con for its row`);
    return con;
  }
  const rows = cs(q, c.slug)?.breakdown || [], rub = (key) => (rubric || []).find((x) => x?.key === key); // Fraud stores keys only
  const lo = rows.map((x) => (x.criterion ? x : { ...x, criterion: rub(x.key)?.name, weight: rub(x.key)?.weight })).filter((x) => x.weight >= 10 && x.score != null).sort((x, y) => x.score - y.score || y.weight - x.weight)[0];
  if (!lo) return null;
  // Registry verification with no US, UK or EU registry named: the empty marks on the row already say it.
  if (lo.criterion === "Registry verification" && /^None/.test(kybFacts(q).registries)) return null;
  return `${lo.criterion}, scored ${Math.round(lo.score * 10) / 10} out of 5`;
}

// Points taken off the category score for a counted incident, with the link to its record (Travel Rule 1.0).
export function deductions(c, q, incidents) {
  const off = cs(q, c.slug)?.deduction;
  if (!off) return null;
  const x = (incidents || []).find((i) => i.slug === q.slug && i.counted !== false);
  if (!x) throw new Error(`${c.slug}: ${q.slug} has a deduction but no counted incident`);
  const when = new Date(x.date).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  return { off, url: `/incidents/#${x.id}`, label: `${x.type === "breach" ? "Data leak" : "Incident"} disclosed in ${when}` };
}

// What the top 3 share, said once above them instead of three times inside them. Built from the records.
export function sharedByTop3(entries) {
  const top = (entries || []).slice(0, 3).map((e) => e.full), out = [];
  if (top.length < 3 || top.some((x) => !x)) return "";
  if (top.every((x) => x.us && x.uk && x.eu === 27)) out.push("All three name a registry for the US, the UK and every EU country.");
  if (top.every((x) => x.price === "Not published")) out.push("None of them publishes a KYB price.");
  return out.join(" ");
}

// Who publishes a KYB price, as one sentence: most vendors do not, so a column would repeat "not published".
export function priceLine(c, entries) {
  if (c.evidence === "budget") return "";
  if (c.evidence !== "kyb") return (entries || []).some((e) => e.full?.price) ? "The starting price is shown where the vendor publishes one." : "";
  const list = (entries || []).filter((e) => e.full), names = (xs) => xs.map((e) => e.r.name).join(xs.length === 2 ? " and " : ", ");
  const full = list.filter((e) => /^From/.test(e.full.price)), part = list.filter((e) => e.full.price === "Partly published");
  const a = full.map((e) => `${e.r.name} publishes a KYB price, ${e.full.price.toLowerCase()}.`).join(" ");
  return [a, part.length ? `${names(part)} ${part.length === 1 ? "publishes" : "publish"} part of ${part.length === 1 ? "its" : "theirs"}.` : "", `The other ${list.length - full.length - part.length} quote on request or show no price.`].filter(Boolean).join(" ");
}

// Explainer HTML split at its H2s, so the page can set each heading beside its text.
// A capability table inside a block (matrix_columns) stays with the last section of that block.
export function explainerSections(blocks) {
  return (blocks || []).flatMap((b) => {
    const parts = (b.html || "").split(/(?=<h2[ >])/).map((part) => {
      const m = /^\s*<h2(?: id="([^"]+)")?>([\s\S]*?)<\/h2>/.exec(part);
      if (!m && part.replace(/<[^>]+>/g, "").trim()) throw new Error(`explainer text before its first h2 would be lost: ${part.slice(0, 80)}`);
      return m ? { id: m[1] || m[2].toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: m[2], html: part.slice(m[0].length) } : null;
    }).filter(Boolean);
    if (b.matrix && parts.length) Object.assign(parts[parts.length - 1], { matrix: b.matrix, caption: b.caption, after: b.after });
    return parts;
  });
}

// "Other types of tool": reviewed vendors of a kind the rubric does not score (category file `other_tools`).
// Shown unranked, with the overall review score, under the list. A slug that has a score here cannot be in it.
export function otherTools(c, providers) {
  return (c.other_tools || []).map((g) => ({ ...g, items: (g.slugs || []).map((s) => {
    const q = providers[s];
    if (!q || q.status !== "published") throw new Error(`${c.slug}: other_tools names ${s}, which has no published review`);
    if (cs(q, c.slug)) throw new Error(`${c.slug}: ${s} is scored in this ranking, so it cannot be in other_tools`);
    return { q, site: (g.site_links || []).includes(s), from: (q.facts || []).find((x) => x.label === "From")?.value || null };
  }) })).filter((g) => g.items.length);
}
