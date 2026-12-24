// Brazil 1.0 dry run (docs/scoring-brazil.md). Nothing is written to provider records.
// Points were read on 14, 15 and 24 Dec 2026 (same steps for every vendor); oversight points follow the provider records of 24 Dec 2026; "not found" means not found on the pages listed in the report.
// Usage: node scripts/dry-run-brazil-1.0.mjs
import { writeFileSync } from "node:fs";

const W = { cpf: 25, ownership: 30, business: 15, lists: 10, pricing: 10, oversight: 10 };
const FLOOR = 3; // same calibration rule as AML for Banks 1.1 and Travel Rule 1.0
const D = {
  "Didit": { cpf: [5, "status, name, date of birth, Receita Federal via SERPRO"], ownership: [5, "selfie vs CNH portrait, Datavalid v4"], business: [5, "CNPJ registry with status, QSA service"], lists: [2, "10 Brazilian lists incl. Transparency Portal registers; no Brazilian PEP source named"], pricing: [5, "price, sandbox, public docs"], oversight: [3.5, "sub-processor list, confirmed ISO/IEC 27001, status page"] },
  "Sumsub": { cpf: [4, "bra_gov_cpf: status, name, date of birth; source given only as Government"], ownership: [5, "bra_gov_cpf: selfie match and score, 65% coverage"], business: [4, "Receita Federal CNPJ and good-standing source; beneficial owner data for Brazil; administrators not documented for Brazil"], lists: [0, "no Brazilian list on the AML data source page"], pricing: [5, "price, sandbox, public docs"], oversight: [4, "sub-processor list, ISO/IEC 27001 and SOC 2 seen under NDA, status page, Sumsub Brasil LTDA (5); incident of Feb 2026 (-1)"] },
  "Veriff": { cpf: [5, "status, name, date of birth, SERPRO and Receita Federal"], ownership: [5, "selfie vs registry photo via DataValid"], business: [0, "no CNPJ check in 150 documentation pages"], lists: [0, "Brazilian lists only in betting checks"], pricing: [5, "price, free trial, public docs"], oversight: [2.5, "sub-processor list, status page, Sao Paulo office (3.5); breach of Dec 2025 (-1)"] },
  "Incode": { cpf: [5, "CPF status risk level and reason codes, name, date of birth; SERPRO"], ownership: [5, "selfie and data sent to SERPRO"], business: [4, "CNPJ registrationStatus and UBO names; directors not supported for Brazil"], lists: [0, "not found"], pricing: [1.5, "public docs"], oversight: [2.5, "confirmed ISO/IEC 27001, status page; no sub-processor list found"] },
  "Shufti Pro": { cpf: [5, "country page: status at the Receita Federal, name, date of birth"], ownership: [4, "country page: selfie vs Senatran record through Serpro Datavalid; CNH checks run on the customer's own Datavalid contract"], business: [5, "country page: CNPJ registration status live from the registry, partners and administrators (QSA)"], lists: [5, "CGU PEP list, CEIS and CNEP named"], pricing: [5, "price, sandbox, public docs"], oversight: [1, "status page; sub-processor list on request only; certificates vendor-stated"] },
  "Jumio": { cpf: [5, "docs: status, name, date of birth, Serpro Consulta CPF; raw status needs a signed data agreement"], ownership: [5, "docs: selfie vs photo on record, separate product"], business: [0, "no business product"], lists: [0, "not found"], pricing: [1.5, "public docs"], oversight: [1, "status page; the Brazilian office is only in an old press release"] },
  "Persona": { cpf: [3, "name, date of birth, Serpro; no status field found"], ownership: [4, "own site: selfie vs the federal Serpro database"], business: [0, "no Brazilian registry check found"], lists: [0, "not found"], pricing: [1.5, "public docs; monthly entry price only"], oversight: [2, "sub-processor list, status page"] },
  "Signzy": { cpf: [4, "docs: registrationStatus, isDeceased, name, date of birth; source not named"], ownership: [0.5, "document forensics; no Brazilian face match found"], business: [4, "CNPJ status and list of partners; administrators not stated"], lists: [0, "not found"], pricing: [1.5, "public docs"], oversight: [0, "certificates vendor-stated; the status page linked from the docs was not opened"] },
  "SEON": { cpf: [4, "registration_status, is_deceased, name, date of birth; source not named"], ownership: [0.5, "document forensics; no Brazilian face match; iBeta letter is Level 1 only"], business: [0, "no CNPJ in 313 documentation pages"], lists: [2, "CEIS, CNEP, CEPIM and CEAF named; no Brazilian PEP source named"], pricing: [1.5, "public docs; trial only on request"], oversight: [2, "sub-processor list, status page; certificates vendor-stated"] },
  "KYCAID": { cpf: [3, "docs: name, date of birth; Internal Revenue Service named on the site; no status field"], ownership: [1.5, "RG and driving licence named, document forensics; no iBeta letter"], business: [3, "product page: CNPJ with active status"], lists: [0, "not found"], pricing: [5, "price, welcome credit, public docs"], oversight: [0, "certificates vendor-stated"] },
  "Veridas": { cpf: [3, "name and date of birth, Receita Federal; no status"], ownership: [3.5, "iBeta Level 2, RG and CNH named, document forensics"], business: [0, "not found"], lists: [0, "not found"], pricing: [3.5, "AWS Marketplace price, public docs"], oversight: [1.5, "confirmed ISO/IEC 27001; no sub-processor list or status page found"] },
  "Trulioo": { cpf: [2, "eID test data: CPF status; returned fields and source not listed"], ownership: [0.5, "document forensics; the docs do not say what the optional selfie is compared with"], business: [3, "official Brazilian registry data, standard status field"], lists: [0, "not found"], pricing: [1.5, "public docs"], oversight: [1.5, "confirmed ISO/IEC 27001; sub-processor list on written request only"] },
  "iDenfy": { cpf: [1, "attributes checked against a government registry; date of birth collected; fields not listed"], ownership: [1.5, "Digital CNH named, document forensics; no confirmed iBeta letter"], business: [0, "no Brazilian registry check found"], lists: [0, "not found"], pricing: [5, "price, free trial, public docs"], oversight: [1.5, "confirmed ISO/IEC 27001; the status page named in the docs was not opened"] },
  "AiPrise": { cpf: [3, "docs: name, date of birth, Receita Federal named; no status field listed"], ownership: [0.5, "document forensics; no Brazilian face match or lab letter found, Brazilian documents not named"], business: [5, "docs: Receita Federal CNPJ register, company status, partners and administrators"], lists: [0, "background databases, no Brazilian list named"], pricing: [1.5, "public docs"], oversight: [0, "SOC 2 vendor-stated; sub-processor list on request; no status page found"] },
};

const keys = Object.keys(W);
// Tops are set before incident deductions, so an incident never lifts the other providers.
const INCIDENTS = { "Sumsub": 1, "Veriff": 1 };
const before = (n, k) => D[n][k][0] + (k === "oversight" ? INCIDENTS[n] || 0 : 0);
const tops = Object.fromEntries(keys.map((k) => [k, Math.min(5, Math.max(FLOOR, ...Object.keys(D).map((n) => before(n, k))))]));
const rows = Object.entries(D).map(([name, p]) => {
  const raw = keys.reduce((s, k) => s + p[k][0] * W[k], 0) / 100;
  const cal = keys.reduce((s, k) => s + (1 + (4 * Math.min(p[k][0], tops[k])) / tops[k]) * W[k], 0) / 100;
  return { name, p, raw, cal };
}).sort((a, b) => b.cal - a.cal || a.name.localeCompare(b.name));

const f = (x) => (Math.round(x * 10 + 1e-9) / 10).toFixed(1);
const md = [
  "# Brazil 1.0 dry run, 24 December 2026", "",
  "Generated by `node scripts/dry-run-brazil-1.0.mjs`. Dry run only: no provider record, page or ranking changed.", "",
  `Calibrated score = weighted average of 1 + 4 x min(points, top) / top. Tops: ${keys.map((k) => `${k} ${tops[k]}`).join(", ")}.`, "",
  "| # | Provider | Score | Raw points (0 to 5) | CPF 25 | Ownership 30 | Business 15 | Lists 10 | Pricing 10 | Oversight 10 |",
  "|---|---|---|---|---|---|---|---|---|---|",
  ...rows.map((r, i) => `| ${i + 1} | ${r.name} | ${f(r.cal)} (${r.cal.toFixed(3)}) | ${r.raw.toFixed(2)} | ${keys.map((k) => r.p[k][0]).join(" | ")} |`), "",
  "## Reasons", "",
  ...rows.flatMap((r) => [`**${r.name}**`, ...keys.map((k) => `- ${k} ${r.p[k][0]}: ${r.p[k][1]}`), ""]),
  "## Not scored", "",
  "- Daon (review added 22 Dec 2026): no CPF check found.",
  "- IDnow: no source and no returned fields. GBG: \"In Integration Pipeline\". ComplyCube: lists CPF as an eID scheme, no source or fields.",
  "- Yoti and VerifyMy: the CPF is used for age checks only.",
  "- AU10TIX (Serpro in its sub-processor list) and LexisNexis (Serpro terms): no CPF check described.", "",
  "## Method of the second pass", "",
  "Same steps for each vendor where the site allowed it: documentation index or sitemap searched for Brazil, CPF, CNPJ, Receita and Serpro; Brazilian pages read in Chrome; one search each for lists, local entity, sub-processors and status page. \"Not found\" is not proof of absence.", "",
  "Business points were split to treat vendors alike: partners or owners 1, administrators 1 (the spec gives 2 for both together).", "",
  "## Closed on 24 December 2026", "",
  "- AiPrise read and added (14 providers): the government checks page lists CPF with name and date of birth, the registries page names Receita Federal, the Brazil business page returns status, partners and administrators.",
  "- Shufti Pro: the country page describes live CNPJ status with partners and administrators, so business goes from 4 to 5.",
  "- Oversight now follows today's records: status pages and confirmed certificates found on 16 and 17 Dec 2026 count.",
  "- Incidents: 1 point off Vendor oversight for each counted incident in the last 24 months, as in KYC 1.0. The top is set before the deduction. Signzy's incident of 3 Dec 2024 is older than 24 months.", "",
  "## Still open, none changes the top 6", "",
  "- Trulioo: what the optional selfie is compared with, and the returned fields.",
  "- Jumio: the raw CPF status needs a signed data agreement; name and date of birth match and the selfie check do not mention one.",
  "- Veridas lists Brazilian ID cards and driving licences by code, without the names RG and CNH.",
  "- Signzy and iDenfy: status pages not opened (1 point each at most).", "",
].join("\n");
writeFileSync("reports/rescore-brazil-1.0-dry-run.md", md);
console.log(md.split("## Reasons")[0]);
