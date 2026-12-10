// Builds the compact name index for the OFAC name check (/publications/ofac-sanctions-lists/).
// Input: OFAC's SDN.XML and CONSOLIDATED.XML (Sanctions List Service, public domain US government data).
// Output: one JSON file read by src/assets/js/ofac-worker.js. Spec: docs/ofac-name-check.md
//
//   node scripts/ofac/build-index.mjs --sdn SDN.XML --cons CONSOLIDATED.XML --out index.json [--fetched ISO]
//
// No dependencies: OFAC's XML is flat and regular, so a small tag reader is enough.
import { readFileSync, writeFileSync } from "node:fs";

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; };

const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" };
const unesc = (s) => s.replace(/&(amp|lt|gt|quot|apos);/g, (m) => ENT[m]).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
const tag = (xml, t) => { const m = xml.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)); return m ? unesc(m[1].trim()) : ""; };
const all = (xml, t) => [...xml.matchAll(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`, "g"))].map((m) => m[1]);
const fullName = (x) => [tag(x, "firstName"), tag(x, "lastName")].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
const TYPE = { Individual: "I", Entity: "E", Vessel: "V", Aircraft: "A" };

// MM/DD/YYYY -> YYYY-MM-DD
export function usDate(s) {
  const m = String(s || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return m ? `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}` : "";
}

export function parseList(xml, file) {
  const pub = tag(xml, "publshInformation");
  const meta = { publish: usDate(tag(pub, "Publish_Date")), records: +tag(pub, "Record_Count") || 0 };
  const entries = all(xml, "sdnEntry").map((e) => {
    const head = e.split(/<(?:programList|akaList|addressList|idList|dateOfBirthList|placeOfBirthList|nationalityList|citizenshipList|vesselInfo)>/)[0];
    const akas = all(e, "aka").map((a) => fullName(a)).filter(Boolean);
    const programs = all(e, "program").map((p) => unesc(p.trim()));
    const dob = all(e, "dateOfBirthItem").map((d) => tag(d, "dateOfBirth")).filter(Boolean)[0] || "";
    const countries = [...new Set([...all(e, "nationality"), ...all(e, "citizenship"), ...all(e, "address")].map((x) => tag(x, "country")).filter(Boolean))].slice(0, 3);
    const out = { u: +tag(head, "uid"), f: file, t: TYPE[tag(head, "sdnType")] || "E", n: fullName(head), p: programs };
    if (akas.length) out.a = [...new Set(akas)].filter((a) => a !== out.n);
    if (dob) out.d = dob;
    if (countries.length) out.c = countries;
    return out;
  });
  return { meta, entries };
}

export function buildIndex({ sdnXml, consXml, fetched }) {
  const sdn = parseList(sdnXml, "S");
  const cons = parseList(consXml, "C");
  return {
    v: 1,
    fetched,
    source: "https://ofac.treasury.gov/sanctions-list-service",
    files: { sdn: { ...sdn.meta, entries: sdn.entries.length }, consolidated: { ...cons.meta, entries: cons.entries.length } },
    entries: [...sdn.entries, ...cons.entries],
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const idx = buildIndex({
    sdnXml: readFileSync(arg("--sdn"), "utf8"),
    consXml: readFileSync(arg("--cons"), "utf8"),
    fetched: arg("--fetched") || new Date().toISOString(),
  });
  if (!idx.files.sdn.entries || !idx.files.sdn.publish) { console.error("SDN file parsed to nothing: refusing to write"); process.exit(1); }
  if (idx.files.sdn.records && idx.files.sdn.records !== idx.files.sdn.entries) console.warn(`Note: SDN Record_Count ${idx.files.sdn.records}, parsed ${idx.files.sdn.entries}`);
  writeFileSync(arg("--out"), JSON.stringify(idx));
  console.log(`SDN ${idx.files.sdn.entries} (published ${idx.files.sdn.publish}), consolidated ${idx.files.consolidated.entries} (published ${idx.files.consolidated.publish}), ${(JSON.stringify(idx).length / 1e6).toFixed(2)} MB`);
}
