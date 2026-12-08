#!/usr/bin/env node
// Adds every award of every year (fixed or live) to src/_data/awardsIssued.json so its badge URL never 404s later.
// Never removes an entry. Ids: "<ranking>/<slug>" for 2026, "<year>/<ranking>/<slug>" for later years.
import fs from "node:fs";
import { awardYears } from "../src/_lib/awards.js";
const f = new URL("../src/_data/awardsIssued.json", import.meta.url);
const issued = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
const all = awardYears().years.flatMap((y) => y.awards.map((a) => (y.year === 2026 ? a.id : `${y.year}/${a.id}`)));
const add = [...new Set(all)].filter((id) => !issued.includes(id));
fs.writeFileSync(f, JSON.stringify([...issued, ...add].sort(), null, 1) + "\n");
console.log(`awards: ${add.length} added, ${issued.length + add.length} issued`);
