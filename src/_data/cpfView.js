// Guide "How to Verify a Brazilian CPF": providers whose own docs name a CPF database check.
// Rows come from each provider record's capabilities.db_verification.markets[] (market BR), so the guide,
// the reviews and the iGaming ranking read the same data. Nothing is typed here. The Brazil ranking rank is
// read from rankings.yml (ranks never change for this guide). Sorted by name.
import fs from "node:fs";
import yaml from "js-yaml";

const dir = new URL("./providers/", import.meta.url);
const rankings = yaml.load(fs.readFileSync(new URL("./rankings.yml", import.meta.url), "utf8"));
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const month = (d) => { const [y, m] = String(d || "").split("-"); return y && m ? `${MONTHS[Number(m) - 1]} ${y}` : null; };

export default function () {
  const brazil = (rankings.brazil?.providers || []).map((p) => p.slug);
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
    const rec = yaml.load(fs.readFileSync(new URL(f, dir), "utf8"));
    if (rec?.status && rec.status !== "published") continue;
    const dv = rec?.capabilities?.db_verification;
    const br = (dv?.markets || []).find((m) => m.market === "BR" && m.data_source);
    if (!dv || dv.status !== "yes" || !br) continue;
    const src = Number.isInteger(dv.source) ? rec.sources?.[dv.source - 1] : null;
    const rank = brazil.indexOf(rec.slug);
    rows.push({
      slug: rec.slug,
      name: rec.name,
      data_source: br.data_source,
      label: br.data_source.charAt(0).toUpperCase() + br.data_source.slice(1),
      url: dv.url || src?.url || null,
      checked: dv.checked || null,
      brazilRank: rank >= 0 ? rank + 1 : null,
    });
  }
  rows.sort((a, b) => a.name.localeCompare(b.name));
  const dates = rows.map((r) => r.checked).filter(Boolean).sort();
  return { rows, count: rows.length, checked: month(dates[0]), brazilCount: brazil.length };
}
