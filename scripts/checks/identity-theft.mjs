// Check of src/_data/identityTheftCases.yml (/publications/identity-theft-cases/, owner 2026-12-16).
// Errors (exit 1): a case, update or status without a source, a malformed date, a dash in visible text, an anchor that is
//   not a heading in the article, more than 12 cases, a front matter value that is missing from the article.
// Report only: open cases checked more than `review_days` ago, closed ones more than 180 days ago.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const d = yaml.load(fs.readFileSync(path.join(root, "src/_data/identityTheftCases.yml"), "utf8"));
const md = fs.readFileSync(path.join(root, "src/publications/identity-theft-cases.md"), "utf8");
const fm = md.split(/^---$/m)[1];
const today = new Date(process.env.CHECK_DATE || Date.now());
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v));
const errors = [], notes = [];
const slug = (s) => s.toLowerCase().replace(/['"]/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
const anchors = new Set([...md.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => slug(m[1])));
const https = (u) => /^https:\/\//.test(u || "");

if (d.cases.length > 12) errors.push(`${d.cases.length} cases, 12 at most: replace a weaker one`);
for (const c of d.cases) {
  for (const k of ["id", "name", "year", "kind", "people", "taken", "outcome", "status", "tone"]) if (!c[k]) errors.push(`${c.id}: no ${k}`);
  if (!https(c.source)) errors.push(`${c.id}: no https source`);
  else if (!md.includes(`](${c.source})`)) errors.push(`${c.id}: its source is not linked in the article body`);
  if (!anchors.has(c.anchor)) errors.push(`${c.id}: anchor #${c.anchor} is not a heading in the article`);
  const m = iso(c.checked);
  if (!/^\d{4}-\d{2}$/.test(m)) { errors.push(`${c.id}: checked "${m}" is not YYYY-MM`); continue; }
  const age = (today - new Date(`${m}-01`)) / 864e5 - 31;
  if (age > (c.open ? d.review_days : 180)) notes.push(`${c.id}: ${c.open ? "open case, " : ""}checked ${m}, re-check due`);
}
for (const u of d.updates) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso(u.date))) errors.push(`update ${u.text}: bad date`);
  if (!https(u.source)) errors.push(`update ${u.text}: no https source`);
  else if (!md.includes(`](${u.source})`)) errors.push(`update ${u.text}: its source is not linked in the article body`);
  if (!d.cases.some((c) => c.id === u.id)) errors.push(`update ${u.text}: unknown case id "${u.id}"`);
  if ((today - new Date(iso(u.date))) / 864e5 > 400) notes.push(`update ${iso(u.date)} (${u.case}) is over a year old: drop it`);
}
if (/[–—]/.test(JSON.stringify(d))) errors.push("en or em dash in the data");
for (const s of d.front_matter) if (!fm.includes(s)) errors.push(`front matter value "${s}" is missing from the article`);
if ((today - new Date(iso(d.checked))) / 864e5 > d.review_days) notes.push(`checked ${iso(d.checked)}: the monthly re-check is overdue`);

for (const n of notes) console.log(`note  ${n}`);
for (const e of errors) console.log(`error ${e}`);
console.log(`identity-theft: ${d.cases.length} cases, ${d.updates.length} updates, ${errors.length} errors, ${notes.length} notes`);
if (errors.length) process.exit(1);
