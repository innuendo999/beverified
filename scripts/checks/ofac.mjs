// Privacy and wiring check for the OFAC name check (docs/ofac-name-check.md).
// The typed name must never leave the browser: no request but the index, no storage, no analytics, no URL.
import { readFileSync, existsSync } from "node:fs";

const issues = [];
const ui = readFileSync("src/assets/js/ofac-check.js", "utf8");
const worker = readFileSync("src/assets/js/ofac-worker.js", "utf8");
const match = readFileSync("src/assets/js/ofac-match.js", "utf8");
const tpl = readFileSync("src/_includes/figures/ofac-check.njk", "utf8");
const code = (s) => s.replace(/\/\/.*$/gm, "");

const BANNED = [/\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /WebSocket/, /\bgtag\b/, /dataLayer/, /localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /history\.(push|replace)State/, /location\.(href|hash|search)\s*=/, /URLSearchParams/, /\bimport\s*\(/];
for (const [name, src] of [["ofac-check.js", ui], ["ofac-match.js", match]]) {
  for (const re of BANNED) if (re.test(code(src))) issues.push(`${name}: forbidden ${re}`);
}
const fetches = code(worker).match(/\bfetch\s*\(([^,)]*)/g) || [];
if (fetches.length !== 1 || !/fetch\s*\(\s*url\b/.test(fetches[0])) issues.push(`ofac-worker.js: expected exactly one fetch(url) of the index, found ${fetches.length}`);
for (const re of BANNED.filter((r) => !/fetch/.test(r.source))) if (re.test(code(worker))) issues.push(`ofac-worker.js: forbidden ${re}`);
if (!/<form[^>]*data-ofk-form[^>]*\shidden/.test(tpl)) issues.push("ofac-check.njk: the form must be hidden without JS");
if (/<form[^>]*\saction=/.test(tpl)) issues.push("ofac-check.njk: the form must have no action");
if (!/e\.preventDefault\(\)/.test(ui)) issues.push("ofac-check.js: submit must call preventDefault");

const page = "_site/publications/ofac-sanctions-lists/index.html";
if (existsSync(page)) {
  const html = readFileSync(page, "utf8");
  if (!html.includes('id="ofac-check"')) issues.push("OFAC article: name check block missing");
  // takeaways render as the "Verified by BeVerified" slip on Desk pages (21 Dec 2026), as "Key takeaways" otherwise
  const kt = [html.indexOf('class="gf-slip"'), html.indexOf("Key takeaways")].filter((i) => i >= 0)[0] ?? -1;
  if (kt < 0 || html.indexOf('id="ofac-check"') > kt) issues.push("OFAC article: name check must sit before the takeaways");
}
for (const i of issues) console.log("  " + i);
console.log(`ofac name check: ${issues.length} issue(s)`);
process.exit(issues.length ? 1 : 0);
