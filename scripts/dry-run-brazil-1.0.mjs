// Brazil 1.0 dry run (docs/scoring-brazil.md). Nothing is written to provider records.
// Second version, 24 Dec 2026, after an independent critique. Each input = [points, reason]; M(points) = said only on a marketing page, three quarters.
// Usage: node scripts/dry-run-brazil-1.0.mjs
import { writeFileSync } from "node:fs";

const W = { cpf: 20, record: 20, fallback: 20, business: 15, oversight: 15, lists: 5, pricing: 5 };
const NAMES = { cpf: "CPF check", record: "Face record match", fallback: "Fallback", business: "Business", oversight: "Oversight", lists: "Lists", pricing: "Pricing" };
const FLOOR = 3; // same calibration rule as AML for Banks 1.1 and Travel Rule 1.0
const M = (x) => x * 0.75;
// Counted incidents in the last 24 months (incidents.yml), 1 point each off oversight, after the top is set.
const INCIDENTS = { "Sumsub": 1, "Veriff": 1 };
const D = {
  "Didit": { cpf: [5, "docs: status, name, date of birth, Receita Federal via Serpro"], record: [5, "docs: Datavalid (government) and unico (private, coverage stated)"], fallback: [3.5, "iBeta Level 2, RG, CIN and CNH named, document forensics"], business: [5, "docs: CNPJ status, partners and administrators"], oversight: [4, "confirmed ISO/IEC 27001, sub-processor list, choice of region, exit terms"], lists: [5, "docs: Brazilian PEP sources and Transparency Portal lists named"], pricing: [5, "price, sandbox, public docs"] },
  "Sumsub": { cpf: [4, "docs: status, name, date of birth; source given only as Government"], record: [5, "docs: government source with match score (65% coverage) and a credit bureau source with selfie match (85%)"], fallback: [3.5, "iBeta Level 3, Brazilian identity card named, driving licence not read for Brazil, document forensics"], business: [4, "docs: Receita Federal CNPJ status, owners; administrators not documented"], oversight: [5, "ISO/IEC 27001 and SOC 2 seen under NDA, sub-processor list, choice of region, exit terms, Brazilian entity"], lists: [0, "no Brazilian list named"], pricing: [5, "price, sandbox, public docs"] },
  "Incode": { cpf: [5, "docs: status as a risk level with reason codes, name, date of birth, Serpro"], record: [3, "docs: selfie vs Serpro"], fallback: [4, "iBeta Level 3, identity cards and CNH named, document forensics"], business: [4, "docs: CNPJ status and owners; directors not supported for Brazil"], oversight: [2.75, "confirmed ISO/IEC 27001, choice of region, partial exit terms"], lists: [0, "no Brazilian list named"], pricing: [1.5, "public docs"] },
  "Shufti Pro": { cpf: [M(5), "country page only: status, name, date of birth, Receita Federal"], record: [M(3), "country page only: selfie vs Senatran through Datavalid; CNH checks run on the customer's own contract"], fallback: [4, "iBeta Level 3, RG, CIN and CNH named, document forensics"], business: [M(5), "country page only: CNPJ status, partners and administrators"], oversight: [1.5, "choice of region, exit terms; certificates vendor-stated"], lists: [M(5), "country page only: CGU PEP list, CEIS and CNEP named"], pricing: [5, "price, sandbox, public docs"] },
  "Veriff": { cpf: [5, "docs: seven statuses, name, date of birth, Serpro"], record: [3, "docs: selfie vs registry photo via Datavalid"], fallback: [3.5, "iBeta Level 2, identity card and driving licence listed for Brazil, document forensics"], business: [0, "no CNPJ check found"], oversight: [3, "sub-processor list, partial choice of region, exit terms, Sao Paulo office; certificates vendor-stated"], lists: [0, "Brazilian lists only in betting checks"], pricing: [5, "price, free trial, public docs"] },
  "Jumio": { cpf: [5, "docs: status, name, date of birth, Serpro; raw status needs a signed data agreement"], record: [3, "docs: selfie vs photo on record"], fallback: [3, "iBeta Level 2, digital CNH named, identity cards not found, document forensics"], business: [0, "no business product"], oversight: [1.25, "choice of region, partial exit terms"], lists: [0, "no Brazilian list named"], pricing: [1.5, "public docs"] },
  "Persona": { cpf: [2 + M(1), "docs: name and date of birth; Serpro named only on its own site"], record: [M(3), "own site only: selfie vs the Serpro database"], fallback: [2.5, "iBeta Level 2, document forensics; no list of Brazilian documents found"], business: [0, "no Brazilian registry check found"], oversight: [2, "sub-processor list, choice of region; exit terms not read"], lists: [0, "no Brazilian list named"], pricing: [3, "self-serve sandbox, public docs; monthly price only"] },
  "Veridas": { cpf: [3, "docs: name and date of birth, Receita Federal; no status"], record: [0, "not found"], fallback: [3.5, "iBeta Level 2, Brazilian identity cards and driving licences listed by code, document forensics"], business: [0, "not found"], oversight: [2.25, "confirmed ISO/IEC 27001, partial choice of region, partial exit terms"], lists: [0, "no Brazilian list named"], pricing: [3.5, "AWS Marketplace price, public docs"] },
  "KYCAID": { cpf: [4 + M(1), "docs (second CPF service): status, name, date of birth, year of death; Internal Revenue Service named only on its own site"], record: [0, "not found"], fallback: [1.5, "RG and driving licence named, document forensics; no lab letter"], business: [M(3), "product page only: CNPJ with active status"], oversight: [1, "EU storage stated, exit terms; certificates vendor-stated"], lists: [0, "no Brazilian list named"], pricing: [5, "price, test access, public docs"] },
  "ADVANCE.AI": { cpf: [4, "docs: status, death flag, name, date of birth; source called the national database, not named"], record: [0, "not found"], fallback: [3.5, "iBeta Level 2, Brazilian identity card and driving licence listed, document forensics"], business: [0, "docs list countries in general and tell customers to ask which registries are live; Brazil not confirmed"], oversight: [1.75, "confirmed ISO/IEC 27001, partial exit terms"], lists: [0, "no Brazilian list named"], pricing: [1.5, "public docs"] },
  "Signzy": { cpf: [4, "docs: status, death flag, name, date of birth; source not named"], record: [0, "not found"], fallback: [0.5, "document forensics"], business: [4, "docs: CNPJ status and partners"], oversight: [1, "choice of region; exit terms not read"], lists: [0, "no Brazilian list named"], pricing: [1.5, "public docs"] },
  "AiPrise": { cpf: [3, "docs: name, date of birth, Receita Federal; no status"], record: [0, "not found"], fallback: [0.5, "document forensics"], business: [5, "docs: Receita Federal CNPJ status, partners and administrators"], oversight: [0.25, "partial exit terms"], lists: [0, "background databases, no Brazilian list named"], pricing: [1.5, "public docs"] },
  "SEON": { cpf: [4, "docs: status, death flag, name, date of birth; source not named"], record: [0, "not found"], fallback: [0.5, "document forensics; iBeta letter is Level 1 only"], business: [0, "no CNPJ check found"], oversight: [2.25, "sub-processor list, choice of region, partial exit terms"], lists: [2, "docs: CEIS, CNEP, CEPIM and CEAF named; no Brazilian PEP source"], pricing: [1.5, "public docs"] },
  "Trulioo": { cpf: [2, "docs: status in the test data; returned fields and source not listed"], record: [0, "optional selfie; the docs do not say what it is compared with"], fallback: [0.5, "document forensics"], business: [3, "docs: official registry data with a status"], oversight: [2.5, "confirmed ISO/IEC 27001, choice of region; exit terms not read"], lists: [0, "no Brazilian list named"], pricing: [1.5, "public docs"] },
  "iDenfy": { cpf: [1, "docs: checked against a government registry; fields not listed"], record: [0, "not found"], fallback: [1, "digital CNH named, document forensics; no confirmed lab letter"], business: [0, "not found"], oversight: [2.5, "confirmed ISO/IEC 27001, partial choice of region, exit terms"], lists: [0, "no Brazilian list named"], pricing: [5, "price, free trial, public docs"] },
};

const keys = Object.keys(W);
const tops = Object.fromEntries(keys.map((k) => [k, Math.min(5, Math.max(FLOOR, ...Object.values(D).map((p) => p[k][0])))]));
const pts = (n, k) => Math.max(0, D[n][k][0] - (k === "oversight" ? INCIDENTS[n] || 0 : 0));
const score = (n, w) => keys.reduce((s, k) => s + (1 + (4 * pts(n, k)) / tops[k]) * w[k], 0) / keys.reduce((s, k) => s + w[k], 0);
const order = (w) => Object.keys(D).map((n) => [n, score(n, w)]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const rows = order(W);

// Rank range: 20,000 random weight sets, each weight up to 10 points either way; 5th to 95th percentile. Fixed seed.
let seed = 20261224;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const seen = Object.fromEntries(Object.keys(D).map((n) => [n, []]));
for (let i = 0; i < 20000; i++) {
  const w = Object.fromEntries(keys.map((k) => [k, Math.max(0, W[k] + rnd() * 20 - 10)]));
  order(w).forEach(([n], r) => seen[n].push(r + 1));
}
const range = (n) => { const r = seen[n].sort((a, b) => a - b), a = r[1000], b = r[18999]; return a === b ? `${a}` : `${a} to ${b}`; };

const f = (x) => (Math.round(x * 10 + 1e-9) / 10).toFixed(1), g = (x) => String(+x.toFixed(2));
const md = [
  "# Brazil 1.0 dry run, 24 December 2026 (second version)", "",
  "Generated by `node scripts/dry-run-brazil-1.0.mjs`. Dry run only: no provider record, page or ranking changed.", "",
  `Criterion score = 1 + 4 x points / top; tops ${keys.map((k) => `${k} ${g(tops[k])}`).join(", ")}. Points in the table are after incidents. A claim made only on a marketing page earns three quarters.`, "",
  `| # | Provider | Score | Rank range | ${keys.map((k) => `${NAMES[k]} ${W[k]}`).join(" | ")} |`,
  `|---|---|---|---|${keys.map(() => "---").join("|")}|`,
  ...rows.map(([n, s], i) => `| ${i + 1} | ${n} | ${f(s)} (${s.toFixed(3)}) | ${range(n)} | ${keys.map((k) => g(pts(n, k))).join(" | ")} |`), "",
  "Rank range: 5th to 95th percentile of 20,000 random weight sets, each weight up to 10 points either way. It covers the weights only, not mistakes in the inputs.", "",
  "## Reasons", "",
  ...rows.flatMap(([n]) => [`**${n}**`, ...keys.map((k) => `- ${NAMES[k]} ${g(pts(n, k))}: ${D[n][k][1]}${k === "oversight" && INCIDENTS[n] ? "; one counted incident in 24 months (-1)" : ""}`), ""]),
  "## Not scored", "",
  "- unico, idwall, Caf and Serasa Experian: no BeVerified review yet. The page must say so above the list.",
  "- IDnow: no source and no returned fields. GBG: \"In Integration Pipeline\". ComplyCube: lists CPF as an eID scheme, no source or fields.",
  "- Yoti and VerifyMy: the CPF is used for age checks only.",
  "- AU10TIX (Serpro in its sub-processor list), LexisNexis (Serpro terms) and Daon: no CPF check described.",
  "- Plaid: its docs list Brazil for data source checks but do not mention the CPF.", "",
  "## Still open", "",
  "- Shufti Pro: every Brazil claim comes from one country page. API docs that show the same fields would lift it.",
  "- Sumsub: whether the driving licence is listed for Brazil (0.5). Persona: a list of Brazilian documents (up to 1) and API docs for the selfie match (0.75).",
  "- ADVANCE.AI: whether its live registry lookup covers Brazil. With full business points it would score 3.2 and pass Jumio, so ask before scores are written.",
  "- Persona, Signzy and Trulioo: exit terms not read (0.5 each at most).",
  "- Trulioo: what the optional selfie is compared with. Jumio: the raw CPF status needs a signed data agreement.",
  "- \"Not found\" is not proof of absence.", "",
].join("\n");
writeFileSync("reports/rescore-brazil-1.0-dry-run.md", md);
console.log(md.split("## Reasons")[0]);
