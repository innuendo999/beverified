// Capability map for articles: a short table of providers x capabilities{} keys, read from provider records.
// Used by /publications/kyc-automation-for-banks/ (KYC steps) and /guide/transaction-monitoring-a-complete-guide/
// (monitoring features). Rows are picked by rule from rankings.yml, never by hand; nothing is retyped.
import fs from "node:fs";
import yaml from "js-yaml";
import { CAP_STATUS } from "./capabilities.js";

const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const monthLabel = (s) => { const [y, m] = String(s).split("-").map(Number); return m ? `${LONG[m - 1]} ${y}` : String(y); };

// Cell words. A key missing from a record means we have not checked it for that provider:
// it is shown apart from "Not disclosed" (checked, nothing published).
export const cellFor = (cap) => {
  if (!cap) return { s: "unchecked", text: "Not checked" };
  const s = typeof cap === "object" ? cap.status : cap;
  if (s === "yes") return { s: "yes", text: "Yes" };
  if (s === "add_on") return { s: "add_on", text: "Add-on", note: cap.note || "" };
  if (s === "partial" || s === "beta") return { s: "partial", text: CAP_STATUS[s][1], note: cap.note || "" };
  if (s === "no") return { s: "no", text: "No" };
  return { s: "nd", text: "Not disclosed" };
};

const statusOf = (cap) => (cap && typeof cap === "object" ? cap.status : cap);

export function loadRankings(dataDir) {
  return yaml.load(fs.readFileSync(new URL("./rankings.yml", dataDir), "utf8")) || {};
}

export function loadRows(dataDir, steps) {
  const dir = new URL("./providers/", dataDir);
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
    const p = yaml.load(fs.readFileSync(new URL(f, dir), "utf8"));
    if (!p || p.status !== "published" || !p.capabilities) continue;
    const c = p.capabilities;
    const cells = steps.map((st) => ({ key: st.key, ...cellFor(c[st.key]) }));
    if (!cells.some((x) => x.s === "yes" || x.s === "add_on" || x.s === "partial")) continue;
    const dep = statusOf(c.deployment);
    rows.push({
      slug: p.slug, name: p.name, cells, caps: c,
      yes: cells.filter((x) => x.s === "yes").map((x) => x.key),
      addon: cells.filter((x) => x.s === "add_on" || x.s === "partial").map((x) => x.key),
      onPrem: dep === "on_prem" || dep === "cloud_and_on_prem",
      // Latest check of the record or of any key shown (keys added later carry their own `checked`).
      checkedIso: [c.checked, ...steps.map((st) => (c[st.key] && typeof c[st.key] === "object" ? c[st.key].checked : null))]
        .filter(Boolean).map((x) => String(x).slice(0, 7)).sort().pop() || "",
    });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}

// sources: [{ key, take, label, when }] in order; `take` = how many from the top of that ranking
// (null = all), `when(row)` = optional condition. Stops at `max` rows.
export function pickRows(rows, rankings, sources, max = 10) {
  const bySlug = Object.fromEntries(rows.map((r) => [r.slug, r]));
  const listOf = (k) => { const r = rankings[k]; return (Array.isArray(r) ? r : r?.providers || []).map((p) => (typeof p === "string" ? p : p?.slug)); };
  const table = [];
  for (const { key, take, label, when } of sources) {
    let added = 0;
    listOf(key).forEach((slug, i) => {
      if (table.length >= max || (take != null && added >= take)) return;
      const r = bySlug[slug];
      if (!r || table.some((t) => t.slug === slug) || (when && !when(r))) return;
      table.push({ ...r, rankKey: key, rank: i + 1, rankLabel: label, rankUrl: `/providers/${key}/` });
      added++;
    });
  }
  return table;
}

export function checkedRange(rows) {
  const m = rows.map((r) => r.checkedIso).filter(Boolean).sort();
  return { checkedFrom: m.length ? monthLabel(m[0]) : "", checkedTo: m.length ? monthLabel(m[m.length - 1]) : "" };
}
