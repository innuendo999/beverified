// Tests for the OFAC name check: parser, matcher, privacy rules.
// node scripts/ofac/test.mjs [--write-preview]  (--write-preview writes a TEST index into _site for local screenshots only;
// the deploy never ships it: deploy.yml copies the real index from the ofac-data branch).
import { buildIndex, usDate } from "./build-index.mjs";
import { prepare, search } from "../../src/assets/js/ofac-match.js";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const xml = (date, entries) => `<?xml version="1.0" standalone="yes"?><sdnList xmlns="https://sanctionslistservice.ofac.treas.gov/api/PublicationPreview/exports/XML"><publshInformation><Publish_Date>${date}</Publish_Date><Record_Count>${entries.length}</Record_Count></publshInformation>${entries.join("")}</sdnList>`;
// Fictional entries (TEST) plus one real, long-standing SDN entry (uid 306) used in OFAC's own search.
const SDN = xml("12/10/2026", [
  `<sdnEntry><uid>306</uid><lastName>BANCO NACIONAL DE CUBA</lastName><sdnType>Entity</sdnType><programList><program>CUBA</program></programList><akaList><aka><uid>219</uid><type>a.k.a.</type><category>strong</category><lastName>NATIONAL BANK OF CUBA</lastName></aka></akaList><addressList><address><uid>199</uid><country>Cuba</country></address></addressList></sdnEntry>`,
  `<sdnEntry><uid>900001</uid><firstName>Ivan</firstName><lastName>TESTOV</lastName><sdnType>Individual</sdnType><programList><program>TEST-PROGRAM</program></programList><dateOfBirthList><dateOfBirthItem><uid>1</uid><dateOfBirth>01 Jan 1970</dateOfBirth><mainEntry>true</mainEntry></dateOfBirthItem></dateOfBirthList><nationalityList><nationality><uid>2</uid><country>Testland</country><mainEntry>true</mainEntry></nationality></nationalityList></sdnEntry>`,
  `<sdnEntry><uid>900002</uid><lastName>TEST SHIPPING &amp; TRADING LLC</lastName><sdnType>Entity</sdnType><programList><program>TEST-PROGRAM</program></programList></sdnEntry>`,
]);
const CONS = xml("11/04/2026", [
  `<sdnEntry><uid>900003</uid><lastName>TEST HOLDING COMPANY</lastName><sdnType>Entity</sdnType><programList><program>TEST-NS</program></programList></sdnEntry>`,
]);

assert.equal(usDate("12/10/2026"), "2026-12-10");
const idx = buildIndex({ sdnXml: SDN, consXml: CONS, fetched: "2026-12-10T12:00:00Z" });
assert.equal(idx.files.sdn.publish, "2026-12-10");
assert.equal(idx.files.sdn.entries, 3);
assert.equal(idx.files.consolidated.entries, 1);
const bnc = idx.entries.find((e) => e.u === 306);
assert.deepEqual([bnc.n, bnc.t, bnc.f, bnc.a[0], bnc.c[0]], ["BANCO NACIONAL DE CUBA", "E", "S", "NATIONAL BANK OF CUBA", "Cuba"]);
const ivan = idx.entries.find((e) => e.u === 900001);
assert.deepEqual([ivan.n, ivan.t, ivan.d], ["Ivan TESTOV", "I", "01 Jan 1970"]);
assert.equal(idx.entries.find((e) => e.u === 900002).n, "TEST SHIPPING & TRADING LLC");

const list = prepare(structuredClone(idx.entries));
assert.equal(search(list, "Banco Nacional de Cuba")[0].e.u, 306);
assert.equal(search(list, "national bank of cuba")[0].m, "NATIONAL BANK OF CUBA");
assert.equal(search(list, "Iwan Testow")[0].e.u, 900001);
assert.equal(search(list, "Bánco Nacionál").length > 0, true);
assert.equal(search(list, "Maria Lopez").length, 0);
assert.equal(search(list, "").length, 0);
console.log("ofac name check: parser and matcher tests passed");

if (process.argv.includes("--write-preview")) {
  mkdirSync("_site/assets/ofac", { recursive: true });
  writeFileSync("_site/assets/ofac/index.json", JSON.stringify(idx));
  console.log("wrote TEST index to _site/assets/ofac/index.json (local preview only)");
}
