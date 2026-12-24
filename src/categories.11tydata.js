// Computed data for category and region ranking pages (src/categories.njk).
// Content: src/_data/categories/<slug>.yml; order and cards: src/_data/rankings.yml;
// scores, logos and links always come from the provider records.
import { buildMatrix } from "./_lib/capabilities.js";
import { termForCapability } from "./_lib/glossary.js";
import { calcProvider } from "./_lib/budget.js";
import { v2Evidence, fullFacts, fullLede, requirementRows, kybCover } from "./_lib/ranking-evidence.js";
import { listOf, listedCount, weakPoint, sharedByTop3, priceLine, explainerSections, otherTools, deductions } from "./_lib/ranking-full.js";
import { organization } from "./_lib/schema.js";
import { rankingSponsor, rankingListSponsor } from "./_lib/placements.js";
import { amlGrid } from "./_lib/aml-grid.js";
import { amlBanksFit } from "./_lib/aml-banks-fit.js";
import { networkRows } from "./_lib/ranking-tr.js";

// layout: full is layout v2 with the whole list, filters and a second sponsor slot.
const isV2 = (c) => c.layout === "v2" || c.layout === "full";

export default {
  pagination: { data: "categories", size: 1, alias: "c", resolve: "values", addAllPagesToCollections: true },
  permalink: (data) => data.c.url,
  eleventyComputed: {
    navCurrent: (d) => (["australia", "brazil", "canada", "eu", "india", "mexico", "nigeria", "peru", "singapore", "south-africa", "uk"].includes(d.c.slug) ? "regions" : "use-cases"),
    seoTitle: (d) => d.c.seo?.title,
    seoDescription: (d) => d.c.seo?.description,
    updated: (d) => [d.c.updated, d.c.last_verified].filter(Boolean).sort().pop(),
    author: (d) => d.authors?.[d.c.author] || null,
    // Starting price. With price_source: record in the category file, the price comes from the provider
    // record (pricing.items[] entry named by the ranking's price_item, else facts[] "From"), dated by
    // pricing.verified, so the table, the card and the review show the same figure. Other categories
    // still show legacy_price_shown until they are switched over one by one.
    entries: (d) => listOf(d.c, d.rankings, d.providers).map((r, i) => {
      const q = r.slug ? d.providers[r.slug] || null : null;
      let price = r.legacy_price_shown || null, priceVerified = null;
      // price_from: false on a ranking entry = no price shown (the record's "From" is for another product, e.g. on the Fraud ranking).
      if (d.c.price_source === "record" && q && r.price_from !== false) {
        const item = r.price_item ? (q.pricing?.items || []).find((x) => x.label === r.price_item) : null;
        if (r.price_item && !item) throw new Error(`${d.c.slug}: price_item "${r.price_item}" not found in ${q.slug}`);
        // price_label: only the price of this product counts (Transaction Monitoring), never the record's general "From".
        const from = d.c.price_label ? (q.pricing?.items || []).find((x) => x.label === d.c.price_label)?.value : item ? item.value : (q.facts || []).find((x) => x.label === "From")?.value;
        const ym = String(item?.verified || q.pricing?.verified || "").slice(0, 7);
        if (from) {
          price = from;
          priceVerified = ym ? new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }) : null;
        }
      }
      // Score shown and ranked on: the overall score, or with score_source: category the provider's
      // score for this category (category_scores.<slug>, written by the category's scorer).
      let score = q ? q.score ?? null : null;
      if (d.c.score_source === "category" && q) {
        score = q.category_scores?.[d.c.slug]?.score ?? null;
        if (score == null) throw new Error(`${d.c.slug}: ${q.slug} has no category_scores.${d.c.slug}`);
      }
      // Budget KYC: cost per check at 100 and 1,000 a month, from the generated category score block.
      const cs = d.c.budget_calc && q ? q.category_scores?.[d.c.slug] : null;
      const costS = cs?.cost_s ?? null, costM = cs?.cost_m ?? null;
      // Layout v2 (category file layout: v2): evidence for the top 3 table and the chips on each list row.
      // Price chip shows the listed text as it is ("From" is already part of it where it applies).
      const v2 = isV2(d.c) && q ? { ...(d.c.layout === "v2" ? v2Evidence(d.c, q, d.travelRuleFit) : {}), price: price || null } : null;
      // Full list: what the buyer checks first (columns and top 3 facts per category) and one weak point per row.
      const full = d.c.layout === "full" && q ? { ...fullFacts(d.c, q, d.c.evidence === "travel-rule" ? { fit: d.travelRuleFit, ev: d.travelRuleEvidence?.[q.slug] } : d.amlBanksEvidence?.[q.slug]), deductions: deductions(d.c, q, d.incidents?.items), icon: q.logo?.wordmark_icon, weak: weakPoint(d.c, q, r, d.site.v3[d.c.rubric]) } : null;
      // Starting price on the row, only where the vendor publishes a figure. KYB says it in one sentence instead.
      if (full && d.c.evidence !== "kyb" && d.c.evidence !== "budget") full.price = /\d/.test(price || "") ? price : null;
      // AML for Banks: "For banks" facts the vendor states (category file fit_line: aml-banks).
      const fit = d.c.fit_line === "aml-banks" && q ? amlBanksFit(q, d.amlBanksEvidence?.[q.slug]) : null;
      return { rank: i + 1, r, q, price, priceVerified, score, costS, costM, v2, fit, full };
    }),
    // Layout v2: month of the oldest price check among the top 3 (pricing.verified), for the top 3 caption.
    top3Checked: (d) => {
      if (!isV2(d.c)) return null;
      const ym = (d.rankings[d.c.slug]?.providers || []).slice(0, 3)
        .map((r) => String(d.providers[r.slug]?.pricing?.verified || "").slice(0, 7)).filter((x) => /^\d{4}-\d{2}$/.test(x)).sort()[0];
      return ym ? new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }) : null;
    },
    // Layout v2: the commission disclosure shows only when the list carries an affiliate or paid link (owner, 2026-11-17).
    hasPaidLink: (d) => [...listOf(d.c, d.rankings, d.providers), ...otherTools(d.c, d.providers).flatMap((g) => g.items.map((x) => ({ slug: x.q.slug, site_link: x.site })))].some((r) => r.site_link && ["affiliate", "paid"].includes(d.providers[r.slug]?.link?.type)),
    // Layout v2: one sponsor slot under the top 3 (placements.yml surface: ranking), with its real rank and the
    // score this page ranks on. Never changes the order of the list.
    rankSponsor: (d) => {
      if (!isV2(d.c)) return null;
      const s = rankingSponsor(d.placements, { rankings: d.rankings, providers: d.providers }, d.c.slug);
      if (!s) return null;
      const q = s.provider;
      const score = d.c.score_source === "category" ? q.category_scores?.[d.c.slug]?.score ?? null : q.score;
      // Full list: the sponsor has its own row, so the card repeats that row's rank.
      if (d.c.layout === "full") {
        const row = (d.entries || []).find((e) => e.q?.slug === s.slug);
        return row ? { ...s, score, rank: row.rank, outside: false, entry: s.entry || { tagline: row.r.tagline } } : null;
      }
      return { ...s, score };
    },
    // Full list: the sponsor card after position 10, with the rank and score of its own row.
    listSponsor: (d) => {
      if (d.c.layout !== "full") return null;
      const s = rankingListSponsor(d.placements, { rankings: d.rankings, providers: d.providers, categories: d.categories }, d.c.slug);
      const row = s && (d.entries || []).find((e) => e.q?.slug === s.slug);
      return row ? { ...s, rank: row.rank, score: row.score, entry: { tagline: s.tagline || row.r.tagline } } : null;
    },
    fullLines: (d) => (d.c.layout === "full" ? { top3: sharedByTop3(d.entries), lede: [fullLede(d.c), priceLine(d.c, d.entries)].filter(Boolean).join(" ") } : null),
    // Full list: the explainer as sections, each H2 beside its text.
    explainerParts: (d) => (d.c.layout === "full" ? explainerSections(d.explainerBlocks) : []),
    otherTools: (d) => otherTools(d.c, d.providers),
    // Ranking tools (category file ranking_tools: liveness; owner approved the canvas "BeVerified Liveness: evidence coverage
    // and buyer fit filter (mockup)", 2026-12-01): fit filter counts over the listed providers, and the shortlist data.
    rankingTools: (d) => {
      if (d.c.ranking_tools !== "liveness") return null;
      const listed = (d.entries || []).filter((e) => e.v2?.tools);
      return {
        // A filter shows only when it hides at least two listed providers (owner, 2026-12-01); otherwise the card chips say it.
        filters: [["passive", "Passive check only"], ["sdk", "Liveness SDK, not a KYC platform"], ["web", "Web onboarding"],
          ["mob", "Native iOS and Android"], ["op", "On-premises or private cloud"]]
          .map(([key, label]) => ({ key, label, listed: listed.filter((e) => e.v2.tools.fit[key]).length }))
          .filter((f) => f.listed > 0 && f.listed <= listed.length - 2),
        compare: listed.map((e) => ({ rank: e.rank, name: e.r.name || e.q.name, slug: e.q.slug, score: e.score, price: e.price || "Not published",
          ...e.v2.tools, iad: e.v2.tools.iad.short })),
      };
    },
    // Cost calculator input (category file budget_calc: true), built from each record's budget{} and pricing.items.
    budgetCalc: (d) => (d.c.budget_calc ? (d.rankings[d.c.slug]?.providers || [])
      .map((r, i) => (r.slug && d.providers[r.slug] ? calcProvider({ slug: r.slug, ...d.providers[r.slug] }, i + 1, r) : null))
      .filter(Boolean) : null),
    // AML ranking: grouped capabilities grid instead of the capability matrix (category file capability_grid: aml).
    capGrid: (d) => (d.c.capability_grid === "aml" ? amlGrid(d.entries, d.logoTiles) : null),
    // Capability matrix: columns from the category file, cells from each ranked provider's capabilities{}
    // and, for certificate columns, from its certifications[].
    matrix: (d) => buildMatrix(
      d.c.capability_columns,
      listOf(d.c, d.rankings, d.providers).map((r) => (r.slug ? d.providers[r.slug] : null)),
      termForCapability(d.glossaryTerms),
      d.logoTiles,
    ),
    // Explainer blocks. A string is prose; an object { html, matrix_columns, matrix_caption, after_html } adds a
    // capability table built from the ranked providers' records between two prose parts (Fraud Prevention, 2026-12-14).
    explainerBlocks: (d) => (d.c.explainer_html || []).map((h) => (typeof h === "string" ? { html: h } : {
      html: h.html || "", after: h.after_html || "", caption: h.matrix_caption || "",
      matrix: buildMatrix(h.matrix_columns, listOf(d.c, d.rankings, d.providers).map((r) => (r.slug ? d.providers[r.slug] : null)), termForCapability(d.glossaryTerms), d.logoTiles),
    })),
    // Rank and the score this page ranks on, for the first column of the capabilities table.
    matrixRank: (d) => Object.fromEntries((d.entries || []).filter((e) => e.q).map((e) => [e.q.slug, { rank: e.rank, score: e.score }])),
    // "Best for" by industry or use case: category file c.segments = [{segment, slug, reason}].
    segmentPicks: (d) => (d.c.segments || [])
      .map((x) => ({ segment: x.segment, reason: x.reason, q: x.slug ? d.providers[x.slug] : null }))
      .filter((x) => x.segment && x.q),
    kybCover: (d) => (d.c.slug === "kyb" ? kybCover((d.entries || []).filter((e) => e.q).map((e) => ({ ...e.q, name: e.r.name }))) : null),
    requirementRows: (d) => (d.c.layout !== "full" ? [] : d.c.network_notes ? networkRows(d.c, (d.entries || []).map((e) => e.q).filter(Boolean), d.travelRuleFit) : requirementRows(d.c, (d.entries || []).map((e) => e.q).filter(Boolean))),
    related: (d) => (d.c.adjacent || []).map((slug) => {
      const cat = Object.values(d.categories).find((x) => x.slug === slug);
      return cat ? { slug, url: cat.url, name: cat.breadcrumb_label,
        // First three of that ranking for the full-list layout; providers kept out of promo spots (site.json v3.promoHide) are skipped.
        top: (d.rankings[slug]?.providers || []).filter((r) => r.slug && d.providers[r.slug] && !(d.site.v3.promoHide || []).includes(r.slug)).slice(0, 3)
          .map((r) => ({ name: r.name, wordmark: d.providers[r.slug].logo?.wordmark || null })),
        count: listedCount(slug, d.categories, d.rankings, d.providers) } : null;
    }).filter(Boolean),
    jsonld: (d) => {
      const c = d.c, url = d.site.url + c.url, au = d.authors?.[c.author];
      const list = listOf(c, d.rankings, d.providers);
      const graph = [
        { "@type": "CollectionPage", "@id": `${url}#webpage`, url, name: c.seo?.h1, isPartOf: { "@id": `${d.site.url}/#website` },
          ...(au?.url ? { author: { "@type": "Person", "@id": `${d.site.url}${au.url}#person`, name: au.name, url: `${d.site.url}${au.url}` } } : {}),
          publisher: organization(d.site), mainEntity: { "@id": `${url}#list` },
          ...(c.updated || c.last_verified ? { dateModified: [c.updated, c.last_verified].filter(Boolean).sort().pop() } : {}) },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${d.site.url}/` },
          { "@type": "ListItem", position: 2, name: c.breadcrumb_label, item: url },
        ] },
        { "@type": "ItemList", "@id": `${url}#list`, name: c.seo?.h1, itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: list.length,
          itemListElement: list.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name,
            ...(r.slug && d.providers[r.slug] ? { url: `${d.site.url}/providers/${r.slug}/` } : {}) })) },
      ];
      if (c.faq?.length) graph.push({ "@type": "FAQPage", mainEntity: c.faq.map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
      return { "@context": "https://schema.org", "@graph": graph };
    },
  },
};
