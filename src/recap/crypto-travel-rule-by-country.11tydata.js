import { articleData } from "../_lib/article-data.js";
import { buildTravelRuleRecap } from "../_lib/recap-travel-rule.js";
// Crypto Travel Rule by country (recap, owner 2026-12-02). Rows, figures and story cards come from
// src/_data/travelRuleJurisdictions.yml and fatfAnnexA2026.yml via src/_lib/recap-travel-rule.js.
const base = articleData("recap");
export default {
  eleventyComputed: {
    // Eleventy first calls computed functions with proxy data to find dependencies; the builder can throw there.
    recap: (d) => { try { return buildTravelRuleRecap(d.travelRuleJurisdictions, d.fatfAnnexA2026, d.site?.url || "", d.page?.url || ""); } catch (e) { return null; } },
    jsonld: (d) => {
      const ld = base.eleventyComputed.jsonld(d);
      const url = `${d.site.url}${d.page.url}`;
      const t = d.travelRuleJurisdictions;
      const checked = t.checked instanceof Date ? t.checked.toISOString().slice(0, 10) : String(t.checked);
      ld["@graph"].push({ "@type": "Dataset", "@id": `${url}#dataset`, name: "Crypto Travel Rule thresholds and data requirements by jurisdiction",
        description: `Travel Rule thresholds, data fields, self-hosted wallet rules and counterparty expectations for ${t.jurisdictions.length} jurisdictions, each row checked against the legal text.`,
        url, creator: { "@id": `${d.site.url}/#organization` }, license: "https://creativecommons.org/licenses/by/4.0/",
        dateModified: checked, isAccessibleForFree: true,
        spatialCoverage: t.jurisdictions.map((j) => j.name),
        distribution: [
          { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${url}travel-rule-by-country.csv` },
          { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${url}travel-rule-by-country.json` },
          { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${url}fatf-annex-a-2026.csv` } ] });
      return ld;
    },
  },
};
