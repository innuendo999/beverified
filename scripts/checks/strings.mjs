// YAML slips that change the data without an error. Exits 1 on any issue.
// node scripts/checks/strings.mjs
// 1. An unquoted "word: text" list item becomes an object: every item of the text lists must be a string.
// 2. An unquoted value with " #" is cut there: "Suite #12" loses the number.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../src/_data/providers");
const LISTS = ["pros", "cons", "features", "what_is", "integrations", "verification_notes"];
let issues = 0;
const report = (m) => { issues++; console.log(m); };
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".yml"))) {
  const raw = fs.readFileSync(path.join(dir, f), "utf8");
  const d = yaml.load(raw);
  for (const k of LISTS) if (Array.isArray(d[k])) d[k].forEach((v, i) => {
    if (typeof v !== "string") report(`${f}: ${k}[${i}] is not text (quote it): ${JSON.stringify(v).slice(0, 100)}`);
  });
  raw.split("\n").forEach((l, i) => {
    const m = l.match(/^\s*(?:- )?[\w]+: ([^'"|>[{#].*?) #\S/);
    if (m) report(`${f}:${i + 1}: value cut at "#" (quote it): ${l.trim().slice(0, 100)}`);
  });
}
console.log(`strings: ${issues} issue(s)`);
process.exit(issues ? 1 : 0);
