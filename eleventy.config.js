import { providerLookup } from "./src/_lib/provider-lookup.js";
import { listedCount } from "./src/_lib/ranking-full.js";
import { cheapestRows } from "./src/_lib/budget.js";
import { rowsToCsv, annexCsv } from "./src/_lib/recap-travel-rule.js";
import { grade } from "./src/_lib/grade.js";
import { createHash } from "node:crypto";
import fs from "node:fs";
import yaml from "js-yaml";
import { providersFor } from "./src/_lib/glossary.js";
import { renderIcon, iconNameFor } from "./src/_lib/icons.js";

// YAML front matter turns 2026-10-18 into a Date; normalise to "2026-10-18".
const isoDate = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v || ""));
const slugify = (t) => String(t).toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Article front matter lists (providers, categories) shadow global objects of the same name.
const arr = (v) => (Array.isArray(v) ? v : []);
const SECTION_LABEL = { guide: "Guide", news: "News", publications: "Research", compare: "Comparison", recap: "Recap" };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function (eleventyConfig) {
  // YAML data files in src/_data (providers, categories, rankings).
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));

  // Static files copied as-is.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/googlecb6dc6a16be14e4c.html");

  // Passthrough files must not also be processed as templates.
  eleventyConfig.ignores.add("src/googlecb6dc6a16be14e4c.html");

  // Plain-text outputs (llms.txt): undo Nunjucks HTML escaping.
  eleventyConfig.addTransform("txt-unescape", function (content) {
    if (!(this.page.outputPath || "").endsWith(".txt")) return content;
    return content.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  });

  // Outbound links to provider sites never pass PageRank unless the provider has a paid or affiliate
  // agreement (then rel="sponsored"). Applies to every page: Visit site buttons, sources, article text.
  // Domains: each provider record's link.url + site.json v3.vendorDomains.
  const vendorRules = (() => {
    const out = [];
    const dir = new URL("./src/_data/providers/", import.meta.url);
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
      const d = yaml.load(fs.readFileSync(new URL(f, dir), "utf8"));
      const u = d?.link?.url; if (!u) continue;
      const host = new URL(u).hostname.replace(/^www\./, "");
      out.push({ host, paid: ["affiliate", "paid"].includes(d.link.type), rel: d.link.rel || null });
    }
    const site = JSON.parse(fs.readFileSync(new URL("./src/_data/site.json", import.meta.url), "utf8"));
    for (const h of site.v3.vendorDomains || []) if (!out.some((r) => r.host === h)) out.push({ host: h, paid: false });
    return out;
  })();
  eleventyConfig.addTransform("vendor-nofollow", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/<a\b([^>]*?)\bhref="(https?:\/\/[^"]+)"([^>]*)>/g, (tag, pre, href, post) => {
      let host; try { host = new URL(href).hostname.replace(/^www\./, ""); } catch { return tag; }
      const rule = vendorRules.find((r) => host === r.host || host.endsWith("." + r.host));
      if (!rule) return tag;
      const attrs = pre + post;
      // Links inside a sponsored placement (data-ad) are always rel="sponsored", whatever the provider's own link rule.
      const ad = /\sdata-ad(\s|=|$)/.test(attrs);
      const want = ad ? ["sponsored", "noopener"] : rule.rel ? rule.rel.split(/\s+/) : rule.paid ? ["sponsored", "noopener"] : ["nofollow", "noopener"];
      const m = attrs.match(/\srel="([^"]*)"/);
      const keep = (m ? m[1].split(/\s+/).filter(Boolean) : []).filter((r) => !(ad || rule.rel) || !["nofollow", "sponsored", "ugc"].includes(r));
      const rel = [...new Set([...keep, ...want])].join(" ");
      const cleaned = (pre + post).replace(/\srel="[^"]*"/, "");
      return `<a${cleaned.replace(/\s+$/, "")} href="${href}" rel="${rel}">`.replace("<a ", "<a ").replace(/<a(\S)/, "<a $1");
    });
  });

  // One link per external URL per page (owner, 2026-12-06): the first link stays, later links to the
  // same URL render as plain text. Sponsored placements (data-ad), icon-only links and
  // per-row links in tools (data-keep-link: crypto checklist, fraud AI matrix, Travel Rule ranking table) are never touched. Runs after vendor-nofollow.
  eleventyConfig.addTransform("external-dedupe", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const seen = new Set();
    return content.replace(/<a\b([^>]*?)\bhref="(https?:\/\/[^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (tag, pre, href, post, inner) => {
      if (/\sdata-keep-link\b/.test(pre + post)) return tag.replace(/\sdata-keep-link\b(="")?/, ""); // build-only marker
      if (/^https?:\/\/(www\.)?beverified\.org/i.test(href) || /\sdata-ad(\s|=|$)/.test(pre + post)) return tag;
      const key = href.replace(/#.*$/, "");
      if (!seen.has(key)) { seen.add(key); return tag; }
      if (!inner.replace(/<[^>]*>/g, "").trim()) return tag; // icon-only link (footer LinkedIn): no text to fall back to
      return `<span class="xlink-dup">${inner}</span>`;
    });
  });

  // ---- Articles (src/guide, src/news, src/publications). Spec: docs/article-spec.md ----
  eleventyConfig.amendLibrary("md", (md) => {
    md.core.ruler.push("heading_ids", (state) => {
      const t = state.tokens;
      for (let i = 0; i < t.length; i++) {
        if (t[i].type === "heading_open" && (t[i].tag === "h2" || t[i].tag === "h3") && !t[i].attrGet("id"))
          t[i].attrSet("id", slugify(t[i + 1].content));
      }
      // Tables have no caption in Markdown: label them with the nearest preceding heading.
      let lastHeading = "";
      for (let i = 0; i < t.length; i++) {
        if (t[i].type === "heading_open") lastHeading = t[i + 1].content;
        if (t[i].type === "table_open" && !t[i].attrGet("aria-label") && lastHeading) t[i].attrSet("aria-label", lastHeading);
      }
    });
  });
  const articleTime = (a) => isoDate(a.data.published || a.data.updated);
  eleventyConfig.addCollection("articles", (api) =>
    api.getFilteredByGlob(["src/guide/*.md", "src/news/*.md", "src/publications/*.md", "src/compare/*.md", "src/recap/*.md"])
      .sort((a, b) => articleTime(b).localeCompare(articleTime(a))));
  // Cache-busting: ?v=<content hash> so browsers never pair new HTML with an old cached stylesheet.
  eleventyConfig.addFilter("providerLookup", providerLookup);
  eleventyConfig.addFilter("assetVersion", (url) => {
    const file = new URL(`./src${url}`, import.meta.url);
    const hash = fs.existsSync(file) ? createHash("sha1").update(fs.readFileSync(file)).digest("hex").slice(0, 10) : "";
    return hash ? `${url}?v=${hash}` : url;
  });
  eleventyConfig.addFilter("iso", isoDate);
  eleventyConfig.addFilter("pickUrls", (list, urls) => urls.map((u) => { const a = (list || []).find((x) => x.url === u); if (!a && (list || []).length) throw new Error(`home.yml materials: no article at ${u}`); return a; }).filter(Boolean));
  eleventyConfig.addFilter("ofSection", (list, s, n) => (list || []).filter((a) => a.data.section === s).slice(0, n));
  eleventyConfig.addFilter("cheapestRows", cheapestRows);
  // Recap downloads (CSV, CC BY 4.0): src/_lib/recap-travel-rule.js
  eleventyConfig.addFilter("rowsToCsv", rowsToCsv);
  // Recaps: split the rendered body at each <h2 id> into chapters (each gets its own colour band in recap.njk).
  eleventyConfig.addFilter("recapChapters", (html) => {
    const parts = String(html || "").split(/(?=<h2 id=")/);
    const intro = parts[0].startsWith("<h2 id=") ? "" : parts.shift();
    return { intro, list: parts.map((h) => {
      const m = h.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>/);
      return { id: m ? m[1] : "", title: m ? m[2].replace(/<[^>]+>/g, "") : "", html: h };
    }) };
  });
  eleventyConfig.addFilter("annexCsv", annexCsv);
  eleventyConfig.addFilter("required", (v, name) => { if (v == null) throw new Error(`required data missing: ${name}`); return v; });
  eleventyConfig.addFilter("sectionLabel", (s) => SECTION_LABEL[s] || s);
  eleventyConfig.addFilter("readingTime", (html) =>
    Math.max(1, Math.round(String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220)));
  // [{id, title}] from rendered <h2 id> headings
  eleventyConfig.addFilter("headingToc", (html) =>
    [...String(html || "").matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], title: m[2].replace(/<[^>]+>/g, "") })));
  // Articles mentioning a provider slug or a category key
  // On ranking pages evergreen pieces (guides, research, recaps, comparisons) come before news, newest first within each group,
  // so daily news does not push the guides off the ranking (owner approved, 2026-12-11).
  // Recaps come first: there are few of them and each one is the data page for its rankings.
  eleventyConfig.addFilter("articlesAbout", (list, kind, key, n = 4) => {
    const hits = (list || []).filter((a) => arr(a.data[kind === "providers" ? "provider_slugs" : "ranking_keys"]).includes(key));
    if (kind === "providers") return hits.slice(0, n);
    const group = (a) => (a.data.section === "recap" ? 0 : a.data.section === "news" ? 2 : 1);
    return [0, 1, 2].flatMap((g) => hits.filter((a) => group(a) === g)).slice(0, n);
  });
  eleventyConfig.addFilter("byAuthor", (list, key) => (list || []).filter((a) => a.data.author === key));
  eleventyConfig.addFilter("inSection", (list, section) => section === "all" ? list : (list || []).filter((a) => a.data.section === section));
  // Top n related articles by shared providers (2), categories (1), topics (2); newest first on ties
  eleventyConfig.addFilter("relatedPosts", (list, url, data, n = 3) => {
    // Topics compare without case: "Sanctions screening" and "Sanctions Screening" are one topic.
    const low = (v) => (v || []).map((x) => String(x).toLowerCase());
    const sh = (a, b) => low(a).filter((x) => low(b).includes(x)).length;
    return (list || []).filter((a) => a.url !== url)
      .map((a, i) => ({ a, i, s: 2 * sh(arr(a.data.provider_slugs), data.providers) + sh(arr(a.data.ranking_keys), data.categories) + 2 * sh(a.data.topics, data.topics) }))
      .sort((x, y) => y.s - x.s || x.i - y.i).slice(0, n).map((x) => x.a);
  });

  // ---- Filters used by the V3 templates ----

  // 5-segment rating meter: [100, 100, 100, 100, 60] for 4.6
  eleventyConfig.addFilter("meter", (score) =>
    [0, 1, 2, 3, 4].map((i) => Math.round(Math.max(0, Math.min(1, Number(score) - i)) * 10) * 10));

  // "2026-07-25" -> "Jul 25, 2026"; "2026-07" -> "Jul 2026"
  // Mega menu: the newest n articles, skipping the featured URL
  eleventyConfig.addFilter("menuLatest", (list, skipUrl, n = 3) =>
    (list || []).filter((a) => a.url !== skipUrl).slice(0, n));
  // Mega menu: articles by URL, one URL or a list, in the order given (missing ones are dropped)
  eleventyConfig.addFilter("articleAt", (list, url) => [].concat(url || []).map((u) => (list || []).find((a) => a.url === u)).filter(Boolean));
  eleventyConfig.addFilter("displayDate", (iso) => {
    if (!iso) return "";
    const [y, m, d] = isoDate(iso).split("-").map(Number);
    return d ? `${MONTHS[m - 1]} ${d}, ${y}` : `${MONTHS[m - 1]} ${y}`;
  });

  // Outbound provider link rel from link.type (affiliate | paid | none). Paid or affiliate links are "sponsored" (Google: rel=sponsored for paid links); all others "nofollow".
  eleventyConfig.addFilter("outRel", (link) =>
    link?.rel ? link.rel : ["affiliate", "paid"].includes(link?.type) ? "sponsored noopener" : "nofollow noopener");

  // Passport-style machine-readable line for the provider finder launcher: upper case, other characters become "<", padded to 26.
  eleventyConfig.addFilter("mrz", (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9<]+/g, "<").padEnd(26, "<").slice(0, 26));
  // MRZ-style decorative line for ranking pages (owner request 2026-11-23): full text, padded with "<" to 88 characters.
  eleventyConfig.addFilter("mrzLine", (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9<]+/g, "<").replace(/<{3,}/g, "<<").padEnd(88, "<").slice(0, 88));
  eleventyConfig.addFilter("slice3names", (entries) => (entries || []).slice(0, 3).map((e) => e.r?.name || "").join("<<"));
  eleventyConfig.addFilter("listedCount", listedCount);
  eleventyConfig.addFilter("lowerFirst", (s) => String(s || "").replace(/^[A-Z](?=[a-z]+(?![A-Za-z]|['’]s))/, (m) => m.toLowerCase())); // not "ComplyCube says" or "Spain's authority"
  eleventyConfig.addFilter("pad2", (n) => String(n).padStart(2, "0"));
  eleventyConfig.addFilter("usd2", (n) => (n == null ? "" : "$" + Number(n).toFixed(2)));
  // KYC Pricing Index calculator download: one line per provider plan (src/_data/costCalc.js).
  eleventyConfig.addFilter("calcCsv", (c) => {
    const cols = ["provider", "review", "plan", "per_check_usd", "monthly_minimum_usd", "minimum", "aml_included", "aml_add_on_usd", "monitoring", "monitoring_usd", "quote_above", "checked"];
    const q = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const rows = (c?.priced || []).flatMap((p) => p.opts.map((o) => [p.name, `/providers/${p.slug}/`, o.plan, o.per, o.min,
      o.min ? (o.minOnTop ? "added on top" : "floor") : "", o.amlIncl ? "yes" : "no", o.amlAdd ?? "", o.monitoring?.kind ?? "", o.monitoring?.value ?? "", p.quoteAbove ?? "", p.checked]));
    return [cols.join(","), ...rows.map((r) => r.map(q).join(","))].join("\n") + "\n";
  });

  // Icon library (src/_lib/icons.js): {% icon "liveness" %}, {% icon "aml", "AML screening" %}, {% iconFor "category", "kyb" %}
  eleventyConfig.addShortcode("icon", (name, label, size, cls) => renderIcon(name, label, size, cls));
  eleventyConfig.addShortcode("iconFor", (kind, key, label, size, cls) => renderIcon(iconNameFor(kind, key), label, size, cls));
  eleventyConfig.addFilter("grade", grade);
  eleventyConfig.addFilter("score1", (n) => (n == null ? "" : Number(n).toFixed(1)));
  // First sentence of a paragraph (review V5 product lede): up to the first ". " before a capital letter.
  eleventyConfig.addFilter("firstSentence", (t) => { const s = String(t || ""); const m = s.match(/^(.+?[.!?])\s+(?=[A-Z0-9])/); return m ? m[1] : s; });

  // Providers object -> array sorted by name
  eleventyConfig.addFilter("byName", (obj) =>
    Object.values(obj || {}).sort((a, b) => a.name.localeCompare(b.name)));

  // Where a provider is ranked: [{pos, title, url}], best position first
  eleventyConfig.addFilter("rankedIn", (slug, rankings, categories) => {
    const out = [];
    for (const [cat, r] of Object.entries(rankings || {})) {
      const i = (r.providers || []).findIndex((p) => p.slug === slug);
      if (i < 0) continue;
      const c = Object.values(categories || {}).find((x) => x.slug === cat) || {};
      out.push({ pos: i + 1, title: c.breadcrumb_label || r.title, url: c.url || `/providers/${cat}/` });
    }
    return out.sort((a, b) => a.pos - b.pos);
  });

  // Legacy explainer markup: drop inline styles and old classes, keep structure.
  eleventyConfig.addFilter("cleanHtml", (html) => String(html || "")
    .replace(/\s+style="[^"]*"/g, "")
    .replace(/\s+class="(?!callout")[^"]*"/g, "")
    .replace(/\s+id="[^"]*"/g, "")
    .replace(/^<section[^>]*>|<\/section>$/g, "")
    // External links in category explainers are citations, not endorsements: always rel="nofollow noopener".
    .replace(/<a\s([^>]*?)>/g, (tag, attrs) => {
      const href = (attrs.match(/href="([^"]*)"/) || [])[1] || "";
      if (!/^https?:\/\//i.test(href) || /^https?:\/\/(www\.)?beverified\.org/i.test(href)) return tag;
      return `<a ${attrs.replace(/\s*rel="[^"]*"/g, "").trim()} rel="nofollow noopener">`;
    }));

  // Table of contents from <section id="..."> ... <h2>Title</h2> pairs in rendered content.
  eleventyConfig.addFilter("toc", (html) => {
    const out = [];
    for (const m of String(html || "").matchAll(/<section[^>]*\sid="([^"]+)"[^>]*>\s*(?:<[^h][^>]*>\s*)*<h2[^>]*>([\s\S]*?)<\/h2>/g)) {
      out.push({ id: m[1], title: m[2].replace(/<[^>]+>/g, "").trim() });
    }
    return out;
  });

  // Counts for one capability from provider records, for article prose ("12 of 16 confirmed"):
  // {% set pad = allProviders | capabilityStats("liveness_pad") %} -> { total, recorded, confirmed, vendor_stated, yes, add_on, partial, independent, checked }
  // independent = rows whose note starts with "independently tested" (injection_detection evidence level).
  eleventyConfig.addFilter("capabilityStats", (allProviders, key) => {
    const r = providersFor(key, allProviders);
    if (!r) return null;
    const out = { total: r.rows.length, recorded: r.recorded, checked: r.checked };
    for (const row of r.rows) out[row.status] = (out[row.status] || 0) + 1;
    out.independent = r.rows.filter((x) => /^independently tested/i.test(x.note || "")).length;
    out.levels = r.rows.filter((x) => x.status === "confirmed" && /^Level \d$/.test(x.label)).reduce((a, x) => ({ ...a, [x.label]: (a[x.label] || 0) + 1 }), {});
    return out;
  });

  eleventyConfig.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
