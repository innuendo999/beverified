// Computed data for the homepage (src/index.njk). Content: src/_data/home.yml.
import { activePlacements, menuReviewsSponsor } from "./_lib/placements.js";
import { organization } from "./_lib/schema.js";
import { rows as certRows, COLUMNS } from "./_lib/cert-tracker.js";
import { rows as incidentRows } from "./_lib/incidents.js";
import { yearStats } from "./_lib/aml-fines-page.js";
import { listedCount } from "./_lib/ranking-full.js";
import { wordmarkBox } from "./_lib/wordmark.js";

// Eleventy first runs computed data on placeholders to find dependencies; skip the work then.
const ready = (d) => typeof d.home?.h1 === "string" && d.home.h1.length > 0 && !!d.megaMenu?.rankings;

export default {
  permalink: "/",
  eleventyComputed: {
    seoTitle: (d) => d.home.seo.title,
    seoDescription: (d) => d.home.seo.description,
    // First screen: one panel per ranking in home.yml first_screen: its top 3 as on the ranking page (award, wordmark, score,
    // one line) and, when placements.yml has a live use-case slot, one Sponsored row.
    checks: (d) => {
      if (!ready(d)) return [];
      const brand = (slug) => { const p = d.providers[slug];
        return { mark: wordmarkBox(p?.logo?.wordmark, { area: 4300, minH: 26, maxH: 42, maxW: 160, iconH: 38 }) }; };
      const live = activePlacements(d.placements, { rankings: d.rankings, providers: d.providers, useCases: d.home.use_cases.filter((u) => d.home.first_screen.includes(u.slug)) });
      const item = (slug) => {
        const u = d.home.use_cases.find((x) => x.slug === slug);
        if (!u) return null;
        const list = d.rankings[u.slug]?.providers || [];
        const cat = Object.values(d.categories).find((c) => c.slug === u.slug);
        // Categories with their own rubric (score_source: category) show that category's score.
        const sc = (p) => (cat?.score_source === "category" ? p?.category_scores?.[u.slug]?.score : p?.score) ?? null;
        const top = list.slice(0, 3).map((r, i) => { const p = r.slug ? d.providers[r.slug] : null;
          return { rank: i + 1, name: p?.name || r.name, url: p ? `/providers/${r.slug}/` : null, award: r.award || r.board_label || "", line: r.board_line || r.tagline || p?.tagline || "", solid: !!p?.logo?.wordmark_solid,
            score: sc(p), ...brand(r.slug) }; });
        const s = live[u.slug];
        const sponsor = s ? { name: s.provider.name, url: `/providers/${s.slug}/`, rank: s.rank, score: sc(s.provider),
          line: s.entry.tagline || s.provider.tagline || "", ...brand(s.slug) } : null;
        const label = cat?.score_label || "Score";
        return { ...u, id: u.slug.replace(/\//g, "-"), url: cat?.url || `/providers/${u.slug}/`, scoreLabel: label,
          scoreSuffix: label === "Score" ? "" : label, top, sponsor };
      };
      return d.home.first_screen.map((k) => ({ ...item(k), total: listedCount(k, d.categories, d.rankings, d.providers) }));
    },
    // Lookup by name: every published review, with former names.
    lookup: (d) => (!ready(d) ? [] : Object.values(d.providers).filter((p) => p.status === "published")
      .sort((x, y) => x.name.localeCompare(y.name)).map((p) => ({ n: p.name, a: [].concat(p.alternate_names || []).join(" "), u: `/providers/${p.slug}/` }))),
    // The six "Most read" reviews of the header menu, and its sponsored card when one is booked.
    readRow: (d) => {
      if (!ready(d)) return [];
      const cell = (slug) => { const p = d.providers[slug]; return { name: p.name, url: `/providers/${slug}/`, score: p.score, mark: wordmarkBox(p.logo?.wordmark, { area: 3200, minH: 22, maxH: 36, maxW: 136, iconH: 34 }) }; };
      const most = d.site.v3.menu.reviews.mostRead, sp = menuReviewsSponsor(d.placements, { rankings: d.rankings, providers: d.providers, mostRead: most });
      return [...most.map(cell), ...(sp ? [{ ...cell(sp.slug), sponsor: true, rank: sp.rank, ranking: d.home.use_cases.find((u) => u.slug === sp.category)?.name || sp.category }] : [])];
    },
    // World map: every country with a ranking. The land grid lights ten of them at most (scripts/region-map.mjs), the pins show all.
    countries: (d) => {
      if (!ready(d)) return [];
      const g = d.regionGrid;
      return d.home.regions.filter((r) => r.slug && r.lon != null && d.allCategories[r.slug]).map((r) => {
        const i = g.regions.indexOf(r.slug);
        return { name: r.name, short: r.short, mrz: r.mrz, url: d.allCategories[r.slug].url, code: i < 0 ? "" : g.codes[i], left: ["uk", "canada", "mexico"].includes(r.slug),
          x: Math.round(((r.lon + 180) / 360) * 1000) / 10, y: Math.round(((g.top - r.lat) / (g.top - g.bottom)) * 1000) / 10,
          top: d.rankings[r.slug].providers.filter((x) => x.slug && d.providers[x.slug] && !(d.site.v3.promoHide || []).includes(x.slug)).slice(0, 3)
            .map((x) => ({ name: d.providers[x.slug].name, url: `/providers/${x.slug}/`, mark: wordmarkBox(d.providers[x.slug].logo?.wordmark, { area: 2000, minH: 18, maxH: 28, maxW: 112, iconH: 26 }) })) };
      }).sort((a, b) => a.name.localeCompare(b.name));
    },
    // Certification tracker, short: the first six providers of the KYC ranking with a result we confirmed.
    certs: (d) => {
      if (!ready(d)) return null;
      const keys = ["ibeta", "dvs", "fido", "iso"], all = certRows(d), by = Object.fromEntries(all.map((r) => [r.slug, r]));
      return { cols: keys.map((k) => COLUMNS.find((c) => c.key === k)).map((c) => ({ key: c.key, label: c.key === "ibeta" ? "Liveness test" : c.key === "dvs" ? "UK register" : c.key === "fido" ? "FIDO" : "ISO 27001" })),
        rows: d.rankings.kyc.providers.map((r) => by[r.slug]).filter((r) => r && r.okKeys).slice(0, 6).map((r) => ({ name: r.name, slug: r.slug, cells: keys.map((k) => r.cells.find((c) => c.key === k)) })),
        total: all.length, checked: d.certTracker?.checked };
    },
    incidentsTop: (d) => (ready(d) ? incidentRows(d).slice(0, 4) : []),
    fines: (d) => {
      if (!ready(d)) return null;
      const y = String(Math.max(...d.enforcement.items.map((x) => Number(String(x.date).slice(0, 4)))));
      return { ...yearStats(d, y), all: d.enforcement.items.length };
    },
    // Cost calculator, short: the same prices as the KYC Pricing Index.
    calc: (d) => (ready(d) ? d.costCalc.priced.map((p) => ({ n: p.name, u: p.url, q: p.quoteAbove, m: wordmarkBox(d.providers[p.slug].logo?.wordmark, { area: 2000, minH: 18, maxH: 28, maxW: 108, iconH: 26 }),
      o: p.opts.map((o) => [o.per, o.min, o.minOnTop ? 1 : 0]) })) : []),
    checked: (d) => (ready(d) ? d.costCalc.checkedFrom : ""),
    faqs: (d) => d.home.faq,
    jsonld: (d) => ({
      "@context": "https://schema.org",
      "@graph": [
        { ...organization(d.site),
          description: d.entity.long, email: "support@beverified.org", publishingPrinciples: `${d.site.url}/methodology/`,
          ownershipFundingInfo: `${d.site.url}/methodology/#disclosure`, foundingDate: "2021",
          sameAs: (d.site.profiles || []).map((x) => x.url) },
        { "@type": "WebSite", "@id": `${d.site.url}/#website`, url: `${d.site.url}/`, name: "BeVerified",
          publisher: { "@id": `${d.site.url}/#organization` } },
      ],
    }),
  },
};
