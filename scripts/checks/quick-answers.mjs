// Checks the quick answer on every category page (src/_data/categories/<slug>.yml).
// Rules (owner, 2026-11-04): written to be lifted whole by AI Overviews and answer engines.
// Added 2026-12-09 (subheading audit, owner approved): sentence 1 names the category
// (a word from the H1) and, on country rankings, the country, so the sentence still says
// what the provider is first in when an AI answer lifts it alone. Relative ranks
// ("is second", "is next", "follows") are reported as notes: an AI answer cannot reuse
// them, so say what the runner-up fits instead. Notes do not fail the check; they become
// issues after the quick-answer test ends (reports/seo-tests.csv).
// node scripts/checks/quick-answers.mjs   (exits 1 on any issue)
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { listOf } from "../../src/_lib/ranking-full.js";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const MAX_WORDS = 60;
const MAX_SENTENCES = 4;
const dir = path.join(root, "src/_data/categories");
const rankings = yaml.load(fs.readFileSync(path.join(root, "src/_data/rankings.yml"), "utf8"));
const provDir = path.join(root, "src/_data/providers");
const providers = Object.fromEntries(fs.readdirSync(provDir).filter((f) => f.endsWith(".yml")).map((f) => [f.slice(0, -4), yaml.load(fs.readFileSync(path.join(provDir, f), "utf8"))]));
let issues = 0, notes = 0;
const note = (s, m) => { notes++; console.log(`${s}: note, ${m}`); };
const H1_STOP = new Set(["best", "top", "providers", "provider", "companies", "company", "solution", "solutions",
  "software", "in", "for", "the", "and", "&", "of", "banks", "fintechs", "2026", "2027"]);
const RELATIVE = /\b(?:is|ranks|comes|sits) (?:second|third|next)\b|\bfollows\b|\bthe runner-up\b|,? and \w[\w .]* third\b|, third,/i;
const fail = (s, m) => { issues++; console.log(`${s}: ${m}`); };

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
  const c = yaml.load(fs.readFileSync(path.join(dir, file), "utf8"));
  const q = (c.quick_answer || "").trim();
  const slug = c.slug || file.replace(/\.yml$/, "");
  if (!q) { fail(slug, "no quick_answer"); continue; }
  const words = q.split(/\s+/).length;
  if (words > MAX_WORDS) fail(slug, `${words} words (max ${MAX_WORDS})`);
  const sentences = q.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).length;
  if (sentences > MAX_SENTENCES) fail(slug, `${sentences} sentences (max ${MAX_SENTENCES})`);
  if (/\b[0-5]\.\d\b(?!\s*(?:per|a|an)\b)/.test(q.replace(/€\d+\.\d+|\$\d+\.\d+|ISO\/IEC \S+|Level \d/g, "")))
    fail(slug, "looks like it contains a score; scores belong in the table");
  if (/[–—]/.test(q)) fail(slug, "en or em dash");
  const s1 = q.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)[0].toLowerCase();
  const h1 = (c.seo?.h1 || "").replace(/\(.*?\)/g, " ");
  const market = h1.match(/ for (?:the )?([A-Z][A-Za-z ]+?) in 20\d\d/)?.[1];
  const marketWords = new Set((market || "").toLowerCase().split(/\s+/).filter(Boolean));
  const terms = h1.toLowerCase().split(/[^a-z0-9&]+/).filter((w) => w && !H1_STOP.has(w) && !marketWords.has(w));
  if (terms.length && !terms.some((w) => new RegExp(`\\b${w}s?\\b`).test(s1)))
    fail(slug, `sentence 1 does not name the category (one of: ${terms.join(", ")})`);
  if (market && !s1.includes(market.toLowerCase())) fail(slug, `sentence 1 does not name the market (${market})`);
  if (RELATIVE.test(q)) note(slug, `relative rank ("${q.match(RELATIVE)[0].trim()}"): say what the provider fits instead`);
  const key = (c.url || "").replace(/^\/providers\//, "").replace(/\/$/, "");
  const list = rankings[key]?.providers;
  if (list?.length) {
    const first = q.split(/(?<=[.!?])\s+/)[0];
    if (!first.includes(list[0].name)) fail(slug, `first sentence does not name the #1 provider (${list[0].name})`);
    const m = q.match(/compared (\d+)\b/);
    if (!m) fail(slug, 'no closing "We compared N providers on ..." sentence');
    else {
      const n = listOf(c, rankings, providers).length; // layout: full lists every scored provider, not only rankings.yml
      if (Number(m[1]) !== n) fail(slug, `says ${m[1]} providers, the page lists ${n}`);
    }
  }
}
console.log(`quick answers: ${issues} issue(s), ${notes} note(s)`);
process.exit(issues ? 1 : 0);
