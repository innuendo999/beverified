// /aml-fines/{year}/ yearly report (owner approved the canvas "BeVerified: AML Fines Tracker page,
// design proposal", page "2025 report", 9 Dec 2026). Years come from enforcement.yml `reports`.
// Figures: yearReport() in src/_lib/aml-fines-page.js. Individuals are kept out of firm totals.
import { yearReport, reportRows, toCsv, guillocheLines } from "../../_lib/aml-fines-page.js";

export default {
  navCurrent: "aml-fines",
  eleventyComputed: {
    af: () => null,
    afCsv: () => null,
    afJson: () => null,
    rep: (d) => { const r = d.reportYear ? yearReport(d, d.reportYear) : null; return r ? { ...r, guilloche: guillocheLines(), checked: d.enforcement?.checked } : null; },
    repCsv: (d) => (d.reportYear ? toCsv(reportRows(d, d.reportYear)) : ""),
    repJson: (d) => (d.reportYear ? { title: `BeVerified, AML Fines in ${d.reportYear}`, publisher: "BeVerified", url: `${d.site.url}/aml-fines/${d.reportYear}/`,
      license: "CC BY 4.0", checked: d.enforcement?.checked, items: reportRows(d, d.reportYear) } : null),
    seoTitle: (d) => `AML Fines in ${d.reportYear}: Bank and Fintech Money Laundering Penalties | BeVerified`,
    seoDescription: (d) => {
      if (!d.reportYear) return "";
      const r = yearReport(d, d.reportYear);
      if (!r) return "";
      return `${r.stats.actions} AML, KYC and sanctions actions against financial firms in ${d.reportYear}, ${r.stats.usdShort} in penalties. Largest cases, regulators, failed controls and the data.`;
    },
    jsonld: (d) => {
      if (!d.reportYear) return null;
      const y = d.reportYear, url = `${d.site.url}/aml-fines/${y}/`;
      return {
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Report", "@id": `${url}#report`, url, name: `AML Fines in ${y}`, isPartOf: { "@id": `${d.site.url}/#website` },
            author: { "@type": "Person", name: "Andrii Klymenko", url: `${d.site.url}/authors/andrii-klymenko/` },
            publisher: { "@id": `${d.site.url}/#organization` }, dateModified: d.enforcement?.checked, temporalCoverage: `${y}-01-01/${y}-12-31` },
          { "@type": "Dataset", "@id": `${url}#dataset`, name: `BeVerified AML Fines Tracker, ${y}`,
            description: `Final regulator actions for AML, KYC and sanctions failures at financial firms in ${y}, each built from the regulator's own document.`,
            url, creator: { "@id": `${d.site.url}/#organization` }, license: "https://creativecommons.org/licenses/by/4.0/",
            dateModified: d.enforcement?.checked, isAccessibleForFree: true, temporalCoverage: `${y}-01-01/${y}-12-31`,
            distribution: [
              { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${url}aml-fines-${y}.csv` },
              { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${url}aml-fines-${y}.json` } ] },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${d.site.url}/` },
            { "@type": "ListItem", position: 2, name: "AML fines tracker", item: `${d.site.url}/aml-fines/` },
            { "@type": "ListItem", position: 3, name: y, item: url } ] },
        ],
      };
    },
  },
};
