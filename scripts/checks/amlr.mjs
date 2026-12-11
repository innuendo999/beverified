// Check of src/_data/amlr.yml (AMLR rulebook tracker, /guide/amlr-2027/, owner 2026-12-06).
// Errors (exit 1): an instrument, bridge item or event without an https source, a malformed `checked`
//   month or date, an unknown area or type, en or em dashes in visible text.
// Report only: entries checked more than `review_days` ago, consultations that closed or dates that
//   passed since the last re-check (the status shown may need a re-read), planned items past their
//   planned quarter.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const d = yaml.load(fs.readFileSync(path.join(root, "src/_data/amlr.yml"), "utf8"));
const today = new Date(process.env.CHECK_DATE || Date.now());
const limit = d.review_days || 45;
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v));
const errors = [], notes = [];
const lastCheck = new Date(iso(d.checked));
const areas = new Set((d.areas || []).map((a) => a.id));
const dash = /[–—]/;

const month = (where, m) => {
  const s = iso(m);
  if (!/^\d{4}-\d{2}$/.test(s)) return errors.push(`${where}: checked "${s}" is not YYYY-MM`);
  if ((today - new Date(`${s}-01`)) / 864e5 > limit + 31) notes.push(`${where}: checked ${s}, re-check due`);
};
const src = (where, u) => { if (!u || !/^https:\/\//.test(u)) errors.push(`${where}: no https source`); };
const date = (where, v) => {
  const s = iso(v);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) errors.push(`${where}: date "${s}" is not YYYY-MM-DD`);
  return new Date(s);
};
const passed = (where, t) => { if (t > lastCheck && t <= today) notes.push(`${where} passed after the last check on ${iso(d.checked)}: re-read the source`); };

const ids = new Set();
for (const t of d.instruments || []) {
  const w = `instrument ${t.id}`;
  if (ids.has(t.id)) errors.push(`${w}: duplicate id`);
  ids.add(t.id);
  if (!["RTS", "ITS", "GL"].includes(t.type)) errors.push(`${w}: type "${t.type}"`);
  if (!areas.has(t.area)) errors.push(`${w}: unknown area "${t.area}"`);
  if (dash.test(`${t.title} ${t.vendor || ""} ${t.applies_rule || ""}`)) errors.push(`${w}: en or em dash in visible text`);
  src(w, t.source);
  month(w, t.checked);
  if (t.consultation) {
    if (t.consultation.length !== 2) errors.push(`${w}: consultation needs [open, close]`);
    t.consultation.forEach((c) => date(w, c));
    if (!t.final) passed(`${w}: consultation close ${iso(t.consultation[1])}`, new Date(iso(t.consultation[1])));
  }
  if (t.final && t.final !== true) date(w, t.final);
  if (t.applies) passed(`${w}: applies ${iso(t.applies)}`, date(w, t.applies));
  if (t.plan && !t.consultation && !t.final) {
    const q = String(t.plan.final || "").match(/Q([1-4]) (\d{4})/);
    if (q && new Date(Date.UTC(+q[2], +q[1] * 3, 1)) < today) notes.push(`${w}: planned final ${t.plan.final} has passed with no final report: check AMLA's instruments page`);
  }
}
(d.bridge || []).forEach((b, i) => { src(`bridge ${i + 1}`, b.source); month(`bridge ${i + 1}`, b.checked); });
// Readiness check (owner, 2026-12-11): every question needs a known group, a rule that exists, an https source,
// a checked month and no en or em dash in visible text.
const groups = new Set(((d.readiness || {}).groups || []).map((g) => g.id));
const rqIds = new Set();
for (const q of (d.readiness || {}).items || []) {
  const w = `readiness ${q.id}`;
  if (rqIds.has(q.id)) errors.push(`${w}: duplicate id`);
  rqIds.add(q.id);
  if (!groups.has(q.group)) errors.push(`${w}: unknown group "${q.group}"`);
  if (q.rule !== "amlr" && !ids.has(q.rule)) errors.push(`${w}: unknown rule "${q.rule}"`);
  if (!q.q || !q.hint || !q.fix || !q.anchor) errors.push(`${w}: needs q, hint, fix and anchor`);
  if (dash.test(`${q.q} ${q.hint} ${q.fix} ${q.basis || ""}`)) errors.push(`${w}: en or em dash in visible text`);
  src(w, q.source);
  month(w, q.checked);
}
for (const e of d.events || []) {
  const w = `event ${iso(e.date)}`;
  src(w, e.source);
  month(w, e.checked);
  if (dash.test(e.event)) errors.push(`${w}: en or em dash in visible text`);
  passed(`${w} (${e.event})`, date(w, e.date));
}
// The guide's `updated` date (dateModified, sitemap lastmod) moves only with a real re-check of this file.
const fm = fs.readFileSync(path.join(root, "src/guide/amlr-2027.md"), "utf8").match(/^updated:\s*(\S+)/m);
if (!fm || fm[1] !== iso(d.checked)) errors.push(`guide updated (${fm ? fm[1] : "missing"}) differs from amlr.yml checked (${iso(d.checked)}): change both together`);
if ((today - lastCheck) / 864e5 > limit) notes.push(`checked ${iso(d.checked)} is older than ${limit} days: the monthly re-check is overdue`);

for (const n of notes) console.log(`note  ${n}`);
for (const e of errors) console.log(`error ${e}`);
console.log(`amlr: ${(d.instruments || []).length} instruments, ${(d.events || []).length} dates, ${errors.length} errors, ${notes.length} notes`);
if (errors.length) process.exit(1);
