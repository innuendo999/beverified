// Dry run for the AML for Banks 1.1 proposal (calibration). Writes nothing to records.
// node scripts/dry-run-aml-banks-1.1.mjs -> reports/rescore-aml-banks-1.1-dry-run.md
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { RUBRIC, eligibility, scoreBanks, calibrate } from "./rescore-aml-banks.mjs";
import { grade } from "./rescore.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const load = (f) => yaml.load(fs.readFileSync(path.join(root, f), "utf8"));
const EV = load("src/_data/amlBanksEvidence.yml");
const rank = (load("src/_data/rankings.yml")["aml/banks"]?.providers || []).map((p) => p.slug);
const rows = Object.keys(EV).map((slug) => {
  const d = load(`src/_data/providers/${slug}.yml`);
  return { d, el: eligibility(d, EV[slug]), r: scoreBanks(d, EV[slug]), stored: d.category_scores?.["aml/banks"]?.score ?? null, oldRank: rank.indexOf(slug) + 1 || null };
}).filter((x) => x.el.ok);
const { tops, out } = calibrate(rows.map((x) => x.r));
rows.forEach((x, i) => (x.c = out[i]));
const order = (key) => [...rows].sort((a, b) => key(b) - key(a) || (a.oldRank || 99) - (b.oldRank || 99));
order((x) => x.r.exact).forEach((x, i) => (x.r10 = i + 1));
order((x) => x.c.exact).forEach((x, i) => (x.r11 = i + 1));
const L = [];
L.push("# AML for Banks 1.1 dry run (calibration), " + new Date().toISOString().slice(0, 10), "");
L.push("Not published. Records unchanged. Rule: the Travel Rule 1.0 calibration (top = best eligible result per criterion, never below 3 points, never above the criterion maximum; score = 1 + 4 x min(points, top) / top). Incident lookup fixed in the same run.", "");
L.push("## Criterion tops", "", "| Criterion | Max points | Best result | Top used |", "|---|---|---|---|");
for (const [k, n] of RUBRIC) L.push(`| ${n} | ${({ detection: 4, alerts: 3.5, tuning: 3, validation: 3, integration: 3.5, screening: 4, vendor: 2.5 })[k]} | ${Math.max(...rows.map((x) => x.r.rows.find((r) => r.key === k).pts))} | ${tops[k]} |`);
L.push("", "## Before and after", "", "| Provider | Live 1.0 | 1.0 recomputed | Rank | 1.1 calibrated | Grade | Rank |", "|---|---|---|---|---|---|---|");
for (const x of order((x) => x.c.exact)) L.push(`| ${x.d.name} | ${x.stored ?? "new"} | ${x.r.total.toFixed(1)} | ${x.r10} | ${x.c.total.toFixed(1)} (${x.c.exact.toFixed(3)}) | ${grade(x.c.total)} | ${x.r11} |`);
L.push("", "## Sub-scores under 1.1", "", "| Provider | " + RUBRIC.map((r) => r[1]).join(" | ") + " |", "|---|" + RUBRIC.map(() => "---").join("|") + "|");
for (const x of order((x) => x.c.exact)) L.push(`| ${x.d.name} | ` + x.c.rows.map((r) => `${r.score} (${r.pts} pts)`).join(" | ") + " |");
fs.writeFileSync(path.join(root, "reports/rescore-aml-banks-1.1-dry-run.md"), L.join("\n") + "\n");
console.log(L.join("\n"));

// Evidence gaps per provider: the basis for evidence-request letters (same list for everyone).
const ASK = {
  typologies: "named monitoring scenarios or typologies", latency: "a stated monitoring latency", channels: "the payment channels monitored, by name",
  entity_links: "entity resolution or links across accounts", segmentation: "customer segmentation or peer groups", alert_priority: "alert prioritisation or alert risk scores",
  alert_reason: "which rules or risk factors an alert shows", filing: "the filing channel (FinCEN BSA E-Filing, goAML)", four_eyes: "a second reviewer or approval step",
  self_service_rules: "rule changes by the client without the vendor", simulation: "simulation, back-testing or shadow mode on client data", model_docs: "model documentation or a validation pack",
  change_log: "a log of rule and model changes with approvers", data_model: "a published data model or ingestion spec", ingestion: "batch and streaming ingestion",
};
const G = ["", "## Evidence gaps (for evidence-request letters)", "", "Public evidence that would earn points under the same rules. Same questions to every provider.", ""];
for (const x of order((x) => x.c.exact)) {
  const e = EV[x.d.slug];
  const miss = Object.entries(ASK).filter(([k]) => { const v = e[k]?.value; return v == null || ["no", "none", "partial", "count", "generic", "claimed", "log_only", "described", "one"].includes(v) || (Array.isArray(v) && v.length < 3); }).map(([, t]) => t);
  const c = x.d.capabilities || {};
  if (!(c.list_coverage?.lists || []).length || (c.list_coverage?.lists || []).length < 4) miss.push("the sanctions lists screened, by name (OFAC, EU, UK, UN)");
  if (c.list_updates?.hours == null) miss.push("the time to load a list change, in hours");
  if (!(x.d.certifications || []).some((y) => /27001|SOC 2/.test(y.name) && y.status === "confirmed")) miss.push("an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed)");
  G.push(`- **${x.d.name}**: ${miss.join("; ")}.`);
}
fs.appendFileSync(path.join(root, "reports/rescore-aml-banks-1.1-dry-run.md"), G.join("\n") + "\n");
console.log(G.join("\n"));
