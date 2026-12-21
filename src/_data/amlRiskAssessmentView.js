// View for /guide/aml-risk-assessment/. Reads amlRiskAssessment.yml, works out residual risk with the rule written there,
// and picks the cases from enforcement.yml. A missing case or finding fails the build.
import fs from "node:fs";
import yaml from "js-yaml";

const read = (f) => yaml.load(fs.readFileSync(new URL(f, import.meta.url), "utf8"));

export default function () {
  const d = read("./amlRiskAssessment.yml");
  const items = read("./enforcement.yml").items;
  const residual = (inherent, control) => {
    const i = d.levels.indexOf(inherent);
    if (i < 0 || !d.controls.includes(control)) throw new Error(`amlRiskAssessment: unknown rating ${inherent} / ${control}`);
    return control === "Strong" ? d.levels[Math.max(0, i - 1)] : inherent;
  };
  const find = (id) => {
    const it = items.find((x) => x.id === id);
    if (!it) throw new Error(`amlRiskAssessment: no enforcement item ${id}`);
    return it;
  };
  const cases = d.cases.map((c) => {
    const it = find(c.item);
    const hits = it.findings.filter((f) => f.pin === c.pin && (!c.match || f.text.startsWith(c.match)));
    if (!c.text && hits.length !== 1) throw new Error(`amlRiskAssessment: ${c.item} has ${hits.length} findings at ${c.pin}, expected one`);
    const text = c.text || hits[0].text;
    return { ...c, it, text };
  });
  const slugs = read("./rankings.yml").aml;
  const list = (Array.isArray(slugs) ? slugs : slugs.providers).map((x) => x.slug).filter(Boolean);
  const scoring = list.filter((s) => read(`./providers/${s}.yml`).capabilities?.risk_scoring?.status === "yes");
  const prov = (slug) => read(`./providers/${slug}.yml`);
  const configurable = (d.configurable || []).map((slug) => {
    if (!list.includes(slug)) throw new Error(`amlRiskAssessment: ${slug} is not in the AML ranking`);
    const p = prov(slug);
    if (p.capabilities?.risk_scoring?.status !== "yes") throw new Error(`amlRiskAssessment: ${slug} risk_scoring is not "yes"`);
    return { slug, name: p.name };
  });
  // Tracker finding: entries whose requirements name the risk assessment, and entries whose findings name customer risk assessment.
  const reqs = (x) => (x.requirements || []).some((r) => /risk assessment/i.test(r.text || ""));
  const cust = (x) => (x.findings || []).some((f) => /customer risk assessment/i.test(f.text || ""));
  const us = items.filter(reqs), customer = items.filter(cust);
  if (us.some((x) => x.country !== "US" || x.action !== "cease_and_desist")) throw new Error("amlRiskAssessment: tracker finding no longer holds (US orders)");
  if (customer.some((x) => x.country === "US")) throw new Error("amlRiskAssessment: tracker finding no longer holds (European cases)");
  const shown = new Set([...d.cases.map((c) => c.item), ...d.orders]);
  if (us.some((x) => !shown.has(x.id))) throw new Error("amlRiskAssessment: a US order is missing from cases or orders");
  // The Excel file card: size read from the file itself; sheet names as written by scripts/aml-risk-template.py.
  const xlsx = new URL("../assets/files/aml-risk-assessment-template.xlsx", import.meta.url);
  const file = { url: "/assets/files/aml-risk-assessment-template.xlsx", name: "aml-risk-assessment-template.xlsx",
    kb: Math.max(1, Math.round(fs.statSync(xlsx).size / 1024)),
    sheets: ["How to use", "Business overview", "Risk assessment", "Worked example", "Sign-off"] };
  return {
    file,
    tracker: { total: items.length, us, customer, tiles: items.map((x) => (us.includes(x) ? "us" : customer.includes(x) ? "eu" : "")) },
    ...d,
    cases,
    orders: d.orders.map(find),
    matrix: d.controls.map((c) => ({ control: c, cells: d.levels.map((l) => residual(l, c)) })),
    exampleRows: d.example.rows.map((r) => ({ ...r, residual: residual(r.inherent, r.control) })),
    aml: { total: list.length, scoring: scoring.length, configurable },
  };
}
