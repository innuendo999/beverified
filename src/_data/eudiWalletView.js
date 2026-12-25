// View for /guide/eudi-wallet-kyc/: provider matrix, dot map, timeline rows and filters, all from eudiWallet.yml.
// The map (eudiMap.json) holds dot paths per country from Natural Earth 1:50m (world-atlas, public domain).
import fs from "node:fs";
import yaml from "js-yaml";

const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
const GROUPS = {
  live: { label: "National wallet open, not certified", short: "Open now" },
  jan: { label: "Launch set for January 2027", short: "January 2027" },
  y27: { label: "Expected in 2027", short: "In 2027" },
  y28: { label: "Expected in 2028", short: "In 2028" },
  none: { label: "No public launch date", short: "No date" },
};
const AXIS = 25; // months shown, from 1 December 2026
const ACCEPT = 12.77; // 24 December 2027
const NUDGE = { HR: [380, 432], SI: [337, 417], LU: [262, 357], BE: [234, 334] };
const SMALL = new Set(["BE", "LU", "SI", "HR", "SK", "HU", "LV", "CZ", "NL", "AT", "LT"]);
const pct = (m) => Math.round((m / AXIS) * 10000) / 100;

export default function () {
  const d = yaml.load(read("./eudiWallet.yml"), { schema: yaml.JSON_SCHEMA });
  const map = JSON.parse(read("./eudiMap.json"));
  const order = Object.keys(GROUPS);
  const names = Object.fromEntries(d.countries.map((c) => [c.code, c.name]));
  if (d.countries.length !== 27) throw new Error("eudiWallet.yml: expected 27 countries");
  for (const c of d.countries) if (!GROUPS[c.group] || !map.c[c.code]) throw new Error(`eudiWallet.yml: bad group or code ${c.code}`);
  const testers = (code) => d.providers.filter((p) => (p.wallets || []).includes(code)).map((p) => p.name);
  const end = (c) => c.window || [0, 0];
  const countries = [...d.countries]
    .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || end(a)[1] - end(b)[1] || end(a)[0] - end(b)[0] || a.name.localeCompare(b.name))
    .map((c) => ({
      ...c, id: c.name.toLowerCase(), label: GROUPS[c.group].label, whenText: c.when || "No public date", testers: testers(c.code),
      left: c.window ? pct(c.window[0]) : 0, width: c.window ? pct(c.window[1] - c.window[0]) : 0,
      basis: c.source + (c.level === "press" ? ", press report" : ""),
      dots: map.c[c.code].d, x: (NUDGE[c.code] || [map.c[c.code].x])[0], y: (NUDGE[c.code] || [0, map.c[c.code].y])[1], small: SMALL.has(c.code),
    }));
  const inTest = d.providers.filter((p) => p.group === "test");
  const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return {
    countries, total: d.countries.length, providersTotal: d.providers.length,
    map: { w: map.W, h: map.H, other: map.other },
    ticks: [[1, "2027"], [7, "Jul"], [13, "2028"], [19, "Jul"]].map(([m, t]) => ({ left: pct(m), t })), accept: pct(ACCEPT),
    filters: [...order.map((k) => ({ k, label: GROUPS[k].short, n: countries.filter((c) => c.group === k).length })),
      { k: "test", label: "Can be tested", n: countries.filter((c) => c.testers.length).length }],
    beforeDeadline: countries.filter((c) => c.window && c.window[1] < ACCEPT).map((c) => c.name),
    columns: d.wallet_columns.map((code) => ({ code, name: names[code] })),
    matrix: inTest.map((p) => ({ name: p.name, cells: d.wallet_columns.map((c) => ((p.wallets || []).includes(c) ? "yes" : (p.demo_wallets || []).includes(c) ? "demo" : "")) })),
    sandbox: d.providers.filter((p) => p.group === "sandbox"), planned: d.providers.filter((p) => p.group === "planned").sort((a, b) => a.name.localeCompare(b.name)),
    changes: d.changes.map((c) => { const [, m, day] = c.date.split("-").map(Number); return { ...c, day: `${day} ${month[m - 1]}`,
      html: c.text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>') }; }),
  };
}
