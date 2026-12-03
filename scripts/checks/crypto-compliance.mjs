// Check of src/_data/cryptoCompliance.yml (crypto exchange compliance checklist, owner 2026-12-03).
// Errors (exit 1): a checklist item or dated item without a source URL (except "Not covered here" cells),
//   a malformed `checked` month or timeline date, an unknown region.
// Report only: cells checked more than `review_days` ago, pending items older than that,
//   timeline dates that passed since the last re-check (text around them may need a look).
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const d = yaml.load(fs.readFileSync(path.join(root, "src/_data/cryptoCompliance.yml"), "utf8"));
const today = new Date(process.env.CHECK_DATE || Date.now());
const limit = d.review_days || 45;
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v));
const errors = [], notes = [];
const ageDays = (m) => (today - new Date(`${m}-01`)) / 864e5;

const cell = (where, c) => {
  if (!c || !c.text) return errors.push(`${where}: no text`);
  const m = iso(c.checked);
  if (!/^\d{4}-\d{2}$/.test(m)) errors.push(`${where}: checked "${m}" is not YYYY-MM`);
  else if (ageDays(m) > limit + 31) notes.push(`${where}: checked ${m}, re-check due`);
  if (!c.source && !/^Not covered here/.test(c.text)) errors.push(`${where}: no source`);
  if (c.source && !/^https:\/\//.test(c.source)) errors.push(`${where}: source is not an https URL`);
};

const tagIds = new Set((d.tags || []).map((t) => t.id));
const ids = new Set();
for (const c of d.checklist || []) {
  if (ids.has(c.id)) errors.push(`checklist ${c.id}: duplicate id`);
  ids.add(c.id);
  if (!["US", "EU"].includes(c.region)) errors.push(`checklist ${c.id}: region "${c.region}"`);
  for (const t of [...(c.when || []), ...(c.unless || [])]) if (!tagIds.has(t)) errors.push(`checklist ${c.id}: unknown tag "${t}"`);
  if (!c.section) errors.push(`checklist ${c.id}: no section`);
  if (/[\u2013\u2014]/.test(`${c.action} ${c.detail || ""}`)) errors.push(`checklist ${c.id}: en or em dash in visible text`);
  cell(`checklist ${c.id}`, { ...c, text: c.action });
}
(d.pending || []).forEach((p) => cell(`pending: ${p.item}`, { ...p, text: p.status }));

const lastCheck = new Date(iso(d.checked));
for (const t of d.timeline || []) {
  const s = iso(t.date);
  if (!/^\d{4}(-\d{2}-\d{2})?$/.test(s)) errors.push(`timeline ${s}: date is not YYYY-MM-DD or YYYY`);
  if (!["US", "EU"].includes(t.region)) errors.push(`timeline ${s}: region "${t.region}"`);
  if (!t.source) errors.push(`timeline ${s}: no source`);
  const start = new Date(s.length === 4 ? `${s}-01-01` : s);
  if (start > lastCheck && start <= today) notes.push(`timeline ${s} (${t.event}) passed after the last check on ${iso(d.checked)}: re-read the text around it`);
}
if ((today - lastCheck) / 864e5 > limit) notes.push(`checked ${iso(d.checked)} is older than ${limit} days: the monthly re-check is overdue`);

for (const n of notes) console.log(`note  ${n}`);
for (const e of errors) console.log(`error ${e}`);
console.log(`crypto-compliance: ${(d.checklist || []).length} items, ${(d.timeline || []).length} dates, ${errors.length} errors, ${notes.length} notes`);
if (errors.length) process.exit(1);
