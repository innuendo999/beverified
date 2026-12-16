// Sponsored slots in the homepage "Pick by use case" panel (owner chose layout A, 2026-11-10).
// Data: src/_data/placements.yml. One slot per use case, shown under the editorial top 3, always
// labelled "Sponsored", with the sponsor's real rank and score from rankings.yml and its record.
// Payment never changes scores or ranking order: the slot only adds a link to the sponsor's review.
//
// Rules (checked by scripts/checks/placements.mjs in CI; a broken entry is also never rendered):
// - use_case is a rankings.yml key that appears in home.yml use_cases;
// - the provider has a published review with a score and is in that ranking;
// - it is not already in that ranking's top 3 (the panel shows them anyway);
// - start and end are ISO dates, start <= end; slots for one use case never overlap.

const ISO = /^\d{4}-\d{2}-\d{2}$/;
// Entries with a surface have their own rules; entries without one are homepage use-case slots.
const SURFACES = new Set(["review", "hero", "ranking", "ranking-list", "finder", "menu-reviews", "menu-blog"]);
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));

export function placementIssues(placements, { rankings, providers, useCases }) {
  const issues = [];
  const keys = new Set((useCases || []).map((u) => u.slug));
  const seen = {};
  (placements || []).forEach((e, i) => {
    if (SURFACES.has(e?.surface)) return; // checked by the surface rules below
    const id = `placements[${i}] ${e?.use_case ?? "?"}/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    if (!e?.use_case || !keys.has(e.use_case)) issues.push(`${id}: use_case is not a homepage use case`);
    const list = rankings?.[e?.use_case]?.providers || [];
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    const rank = list.findIndex((r) => r.slug === e?.slug);
    if (rank < 0) issues.push(`${id}: provider is not in this ranking`);
    else if (rank < 3) issues.push(`${id}: provider is already in the top 3 of this ranking`);
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen[e?.use_case] || []) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    (seen[e?.use_case] ||= []).push({ id, start, end });
  });
  return issues;
}

// The slot to show for each use case on the build date, or nothing. Entries that break a rule are skipped.
export function activePlacements(placements, ctx, today = new Date().toISOString().slice(0, 10)) {
  const out = {};
  (placements || []).forEach((e) => {
    if (SURFACES.has(e?.surface)) return;
    if (placementIssues([e], ctx).length) return;
    if (iso(e.start) > today || iso(e.end) < today || out[e.use_case]) return;
    const list = ctx.rankings[e.use_case].providers;
    const rank = list.findIndex((r) => r.slug === e.slug);
    out[e.use_case] = { slug: e.slug, rank: rank + 1, entry: list[rank], provider: ctx.providers[e.slug] };
  });
  return out;
}

// ---- Review pages (owner, 2026-11-10) ----
// One sponsor card on the first screen of a review (above the score card) and again after the
// editorial alternatives. Entry: { surface: review, slug, category, pages?, start, end }.
// - category: a rankings.yml key; the sponsor must be ranked in it. Without pages, the slot shows on
//   every review of a provider ranked in that list. pages: only these reviews (competitor targeting).
// - never on the sponsor's own review; one sponsor per review page for any day.
// - the card always says "Sponsored", shows the sponsor's real score and rank, and links out with
//   rel="sponsored". Policy text: site.json v3.adPolicy (Methodology, For providers, Terms).
// Short ranking name from the header menu ("Travel Rule"), else the category's breadcrumb label.
export const shortLabel = (menu, key) => (menu?.rankings?.groups || []).flatMap((g) => g.items || []).find(([k]) => k === key)?.[1] || null;
const inRanking = (rankings, key, slug) => (rankings?.[key]?.providers || []).findIndex((r) => r.slug === slug);

// Sponsor exception (owner, 2026-11-30, KYCAID on eKYC): a ranking-slot entry with `outside_list: true` may book a
// provider that has a score in that ranking's own rubric (category_scores.<key>) but sits below the shown list.
// Its position is derived from the scores (1 + providers scored higher), never typed, and the card shows it.
export function scoredPosition(providers, key, slug) {
  const own = providers?.[slug]?.category_scores?.[key]?.score;
  if (own == null) return -1;
  return Object.values(providers || {}).filter((p) => (p?.category_scores?.[key]?.score ?? -1) > own).length;
}

export function reviewPlacementIssues(placements, { rankings, providers }) {
  const issues = [];
  const live = [];
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "review") return;
    const id = `placements[${i}] review/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    if (!e?.category || !rankings?.[e.category]) issues.push(`${id}: category is not a rankings.yml key`);
    else if (inRanking(rankings, e.category, e.slug) < 0) issues.push(`${id}: sponsor is not ranked in ${e.category}`);
    for (const pg of e?.pages || []) {
      if (!providers?.[pg]) issues.push(`${id}: page ${pg} has no provider record`);
      if (pg === e?.slug) issues.push(`${id}: a sponsor never shows on its own review`);
    }
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    const pages = e?.pages?.length ? e.pages : (rankings?.[e?.category]?.providers || []).map((r) => r.slug);
    for (const o of live) {
      if (!(start <= o.end && o.start <= end)) continue;
      const both = pages.filter((x) => o.pages.includes(x) && x !== e.slug && x !== o.slug);
      if (both.length) issues.push(`${id}: overlaps ${o.id} on ${both.join(", ")}`);
    }
    live.push({ id, start, end, pages, slug: e?.slug });
  });
  return issues;
}

// The sponsor card for one review page on the build date, or null.
export function reviewSponsor(placements, { rankings, providers, categories, menu }, pageSlug, today = new Date().toISOString().slice(0, 10)) {
  for (const e of placements || []) {
    if (e?.surface !== "review" || e.slug === pageSlug) continue;
    if (reviewPlacementIssues([e], { rankings, providers }).length) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    const onPage = e.pages?.length ? e.pages.includes(pageSlug) : inRanking(rankings, e.category, pageSlug) >= 0;
    if (!onPage) continue;
    const rank = inRanking(rankings, e.category, e.slug);
    const cat = Object.values(categories || {}).find((c) => c.slug === e.category) || {};
    return { provider: providers[e.slug], rank: rank + 1, entry: rankings[e.category].providers[rank],
      category: shortLabel(menu, e.category) || cat.breadcrumb_label || rankings[e.category].title, url: cat.url || `/providers/${e.category}/` };
  }
  return null;
}

// Providers with a live review placement: their own review says they advertise.
export function liveSponsors(placements, ctx, today = new Date().toISOString().slice(0, 10)) {
  return [...new Set((placements || []).filter((e) => e?.surface === "review"
    && !reviewPlacementIssues([e], ctx).length && iso(e.start) <= today && iso(e.end) >= today).map((e) => e.slug))];
}

// ---- Homepage first screen (owner, 2026-11-16) ----
// One sponsor row under the editorial rows of the first-screen card. Entry: { surface: hero, slug, start, end }.
// - the sponsor has a published review with a score and is ranked in home.yml hero.ranking,
//   but not among the rows the card already shows (hero.top);
// - the row always says "Sponsored", shows the real rank and score, and its outbound link is rel="sponsored" (data-ad);
// - start and end are ISO dates, start <= end; hero slots never overlap.
export function heroPlacementIssues(placements, { rankings, providers, hero }) {
  const issues = [];
  const seen = [];
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "hero") return;
    const id = `placements[${i}] hero/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    if (!p?.link?.url) issues.push(`${id}: provider record has no link.url`);
    const rank = inRanking(rankings, hero?.ranking, e?.slug);
    if (rank < 0) issues.push(`${id}: sponsor is not ranked in ${hero?.ranking}`);
    else if (rank < (hero?.top || 3)) issues.push(`${id}: sponsor is already shown in the card`);
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    seen.push({ id, start, end });
  });
  return issues;
}

// The hero sponsor on the build date, or null.
export function heroPlacement(placements, ctx, today = new Date().toISOString().slice(0, 10)) {
  for (const e of placements || []) {
    if (e?.surface !== "hero" || heroPlacementIssues([e], ctx).length) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    return { slug: e.slug, rank: inRanking(ctx.rankings, ctx.hero.ranking, e.slug) + 1, provider: ctx.providers[e.slug] };
  }
  return null;
}

// ---- Ranking pages (owner, 2026-11-17; first on Identity Verification, layout v2) ----
// One sponsor slot under a ranking's top 3. Entry: { surface: ranking, category, slug, start, end }.
// - category is a rankings.yml key; the sponsor has a published review with a score and a link.url,
//   is ranked in that list and is not in its top 3 (the top 3 table shows those already);
// - the slot always says "Sponsored", shows the sponsor's real rank and the score the page ranks on,
//   and its outbound link is rel="sponsored" (data-ad). It never changes the order of the list;
// - start and end are ISO dates, start <= end; slots for one ranking never overlap.
export function rankingPlacementIssues(placements, { rankings, providers }) {
  const issues = [];
  const seen = {};
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "ranking") return;
    const id = `placements[${i}] ranking/${e?.category ?? "?"}/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    if (!p?.link?.url) issues.push(`${id}: provider record has no link.url`);
    if (!e?.category || !rankings?.[e.category]) issues.push(`${id}: category is not a rankings.yml key`);
    else {
      const rank = inRanking(rankings, e.category, e.slug);
      if (e.outside_list === true) {
        const pos = scoredPosition(providers, e.category, e.slug);
        if (rank >= 0) issues.push(`${id}: outside_list is set but the sponsor is in the list of ${e.category}`);
        else if (pos < 0) issues.push(`${id}: outside_list needs a category_scores.${e.category} score`);
      } else if (rank < 0) issues.push(`${id}: sponsor is not ranked in ${e.category}`);
      else if (rank < 3) issues.push(`${id}: sponsor is already in the top 3 of ${e.category}`);
    }
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen[e?.category] || []) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    (seen[e?.category] ||= []).push({ id, start, end });
  });
  return issues;
}

// The sponsor for one ranking page on the build date, or null.
export function rankingSponsor(placements, ctx, category, today = new Date().toISOString().slice(0, 10)) {
  for (const e of placements || []) {
    if (e?.surface !== "ranking" || e.category !== category) continue;
    if (rankingPlacementIssues([e], ctx).length) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    const rank = inRanking(ctx.rankings, category, e.slug);
    if (e.outside_list === true) {
      return { slug: e.slug, rank: scoredPosition(ctx.providers, category, e.slug) + 1, outside: true, entry: e.tagline ? { tagline: e.tagline } : null,
        provider: ctx.providers[e.slug], menu: e.menu === true };
    }
    return { slug: e.slug, rank: rank + 1, entry: ctx.rankings[category].providers[rank], provider: ctx.providers[e.slug], menu: e.menu === true };
  }
  return null;
}

// ---- Inside a full list (layout: full, proposal 2026-12-16) ----
// One labelled sponsor card after position 10. Entry: { surface: ranking-list, category, slug, tagline?, start, end }.
// Only on rankings with layout: full. The sponsor is scored in that ranking, outside its top 3, and keeps its own row at its
// real rank; the card repeats that rank and score. It never shares the page with itself in the slot under the top 3.
export function rankingListPlacementIssues(placements, { rankings, providers, categories }) {
  const issues = [];
  const seen = {};
  const under = (placements || []).filter((e) => e?.surface === "ranking");
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "ranking-list") return;
    const id = `placements[${i}] ranking-list/${e?.category ?? "?"}/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    if (!p?.link?.url) issues.push(`${id}: provider record has no link.url`);
    const c = Object.values(categories || {}).find((x) => x.slug === e?.category);
    if (!rankings?.[e?.category] || c?.layout !== "full") issues.push(`${id}: category is not a ranking with the full list`);
    const pos = scoredPosition(providers, e?.category, e?.slug);
    if (pos < 0) issues.push(`${id}: sponsor has no score in ${e?.category}`);
    else if (inRanking(rankings, e.category, e.slug) >= 0 && inRanking(rankings, e.category, e.slug) < 3) issues.push(`${id}: sponsor is already in the top 3 of ${e.category}`);
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen[e?.category] || []) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    if (under.some((o) => o.category === e.category && o.slug === e.slug && start <= iso(o.end) && iso(o.start) <= end)) issues.push(`${id}: sponsor already has the slot under the top 3`);
    (seen[e?.category] ||= []).push({ id, start, end });
  });
  return issues;
}

export function rankingListSponsor(placements, ctx, category, today = new Date().toISOString().slice(0, 10)) {
  for (const e of placements || []) {
    if (e?.surface !== "ranking-list" || e.category !== category || rankingListPlacementIssues([e], ctx).length) continue;
    if ((placements || []).some((o) => o?.surface === "ranking" && o.category === category && o.slug === e.slug && iso(o.start) <= today && iso(o.end) >= today)) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    return { slug: e.slug, tagline: e.tagline || null, provider: ctx.providers[e.slug] };
  }
  return null;
}

// Provider finder (bottom-right widget, owner 2026-11-23): one sponsor per category, shown as one labelled row under the
// reader's matches, only when it passes the reader's answers and is not already listed; never on its own review.
export function finderPlacementIssues(placements, { rankings, providers }) {
  const issues = [];
  const seen = {};
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "finder") return;
    const id = `placements[${i}] finder/${e?.category ?? "?"}/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    if (!p?.link?.url) issues.push(`${id}: provider record has no link.url`);
    if (!e?.category || !rankings?.[e.category]) issues.push(`${id}: category is not a rankings.yml key`);
    else {
      const rank = inRanking(rankings, e.category, e.slug);
      if (rank < 0) issues.push(`${id}: sponsor is not ranked in ${e.category}`);
      else if (rank < 3) issues.push(`${id}: sponsor is already in the top 3 of ${e.category}`);
    }
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen[e?.category] || []) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    (seen[e?.category] ||= []).push({ id, start, end });
  });
  return issues;
}

// Live finder sponsors at build time: { category: slug }.
export function finderSponsors(placements, ctx, today = new Date().toISOString().slice(0, 10)) {
  const out = {};
  for (const e of placements || []) {
    if (e?.surface !== "finder" || out[e.category]) continue;
    if (finderPlacementIssues([e], ctx).length) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    out[e.category] = e.slug;
  }
  return out;
}

// ---- Header menu (owner, 2026-11-24; canvas "BeVerified: footer, visual proposal", page "Header menu") ----
// Rankings panel: the preview under each ranking's top 3 reuses the ranking slot (surface: ranking, rankingSponsor),
// only when the entry has menu: true. Off by default, so a booking sold for the ranking page never spreads to
// every page of the site without the sponsor and the owner agreeing to it.
//
// Reviews panel: one sponsor card after the "Most read" cards, never inside them.
// Entry: { surface: menu-reviews, slug, category, start, end }. The sponsor has a published review with a score and a
// link.url, is ranked in `category` (its rank is shown) and is not one of the "Most read" picks (site.json v3.menu).
// One card at a time: entries never overlap.
export function menuReviewsPlacementIssues(placements, { rankings, providers, mostRead = [] }) {
  const issues = [];
  const seen = [];
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "menu-reviews") return;
    const id = `placements[${i}] menu-reviews/${e?.slug ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const p = providers?.[e?.slug];
    if (!p || p.status !== "published" || p.score == null) issues.push(`${id}: no published review with a score`);
    if (!p?.link?.url) issues.push(`${id}: provider record has no link.url`);
    if (mostRead.includes(e?.slug)) issues.push(`${id}: sponsor is already a "Most read" pick`);
    if (!e?.category || !rankings?.[e.category]) issues.push(`${id}: category is not a rankings.yml key`);
    else if (inRanking(rankings, e.category, e.slug) < 0) issues.push(`${id}: sponsor is not ranked in ${e.category}`);
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    seen.push({ id, start, end });
  });
  return issues;
}

export function menuReviewsSponsor(placements, ctx, today = new Date().toISOString().slice(0, 10)) {
  for (const e of placements || []) {
    if (e?.surface !== "menu-reviews" || menuReviewsPlacementIssues([e], ctx).length) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    return { slug: e.slug, category: e.category, rank: inRanking(ctx.rankings, e.category, e.slug) + 1, provider: ctx.providers[e.slug] };
  }
  return null;
}

// Blog panel: one "Partner content" row. Entry: { surface: menu-blog, url, start, end }. url is a published article
// (src/<section>/<slug>.md → /<section>/<slug>/) whose front matter names the partner in sponsored_by; the article page
// then carries the Sponsored label too. One row at a time: entries never overlap.
export function menuBlogPlacementIssues(placements, { articles = {} }) {
  const issues = [];
  const seen = [];
  (placements || []).forEach((e, i) => {
    if (e?.surface !== "menu-blog") return;
    const id = `placements[${i}] menu-blog/${e?.url ?? "?"}`;
    const start = iso(e?.start), end = iso(e?.end);
    const a = articles[e?.url];
    if (!a) issues.push(`${id}: url is not an article`);
    else if (!a.sponsored_by) issues.push(`${id}: article has no sponsored_by in its front matter`);
    if (!ISO.test(start) || !ISO.test(end)) issues.push(`${id}: start and end must be YYYY-MM-DD`);
    else if (start > end) issues.push(`${id}: start is after end`);
    for (const o of seen) if (start <= o.end && o.start <= end) issues.push(`${id}: overlaps ${o.id}`);
    seen.push({ id, start, end });
  });
  return issues;
}

export function menuBlogSponsor(placements, ctx, today = new Date().toISOString().slice(0, 10)) {
  for (const e of placements || []) {
    if (e?.surface !== "menu-blog" || menuBlogPlacementIssues([e], ctx).length) continue;
    if (iso(e.start) > today || iso(e.end) < today) continue;
    return { url: e.url };
  }
  return null;
}
