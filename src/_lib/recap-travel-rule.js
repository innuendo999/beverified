// Crypto Travel Rule by country recap: one builder for the page, the story cards, the CSV/JSON downloads and JSON-LD.
// Inputs: src/_data/travelRuleJurisdictions.yml and src/_data/fatfAnnexA2026.yml. Nothing on the page is typed elsewhere.
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v || ""));
const day = (v) => { const [y, m, d] = iso(v).split("-"); return d ? `${M[+m - 1]} ${+d}, ${y}` : iso(v); }; // same form as the site's displayDate
const LADDER_MAX = 3200;
const FIELD_TEXT = { R: "Required", A: "One of several accepted options", N: "Not required" };

export const buildTravelRuleRecap = (t, annexData, siteUrl, pageUrl) => {
  // Eleventy probes computed data with placeholder values first: build only from real arrays.
  if (!t || !Array.isArray(t.jurisdictions) || !annexData || !Array.isArray(annexData.rows)) return null;
  const J = t.jurisdictions;
  const byCode = Object.fromEntries(J.map((j) => [j.code, j]));
  const pageAbs = `${siteUrl}${pageUrl}`;
  const rows = J.map((j, i) => ({
    ...j,
    no: i + 1,
    sinceLabel: day(j.since) + (j.since_note ? `; ${j.since_note}` : ""),
    usdLabel: j.usd ? j.usd.toLocaleString("en-US") : "None",
    groupLabel: t.groups[j.group],
    cite: `BeVerified, "Crypto Travel Rule by Country", ${j.name} entry, legal text read ${day(t.checked)}. ${pageAbs.replace(/^https?:\/\//, "")}#${j.anchor}`,
  }));
  const every = J.filter((j) => j.group !== "below");
  const below = J.filter((j) => j.group === "below");
  const fieldsUsed = t.field_names.filter((_, i) => J.some((j) => j.fields[i] !== "N")).length;
  const ladder = [...J].sort((a, b) => a.usd - b.usd || a.name.localeCompare(b.name)).map((j) => ({
    name: j.name,
    gap: j.usd && !j.full_data_from_zero ? +(j.usd / LADDER_MAX * 100).toFixed(2) : 0,
    kind: j.group === "below" ? "none-owed" : "basic",
    label: !j.usd ? "None" : j.full_data_from_zero ? `checks from ${j.usd.toLocaleString("en-US")}` : `${j.group === "below" ? "" : "from "}USD ${j.usd.toLocaleString("en-US")}`,
  }));
  const ticks = [0, 1000, 2000, 3000].map((v) => ({ left: +(v / LADDER_MAX * 100).toFixed(2), label: v ? v.toLocaleString("en-US") : "0" }));
  const fatfLine = +(1000 / LADDER_MAX * 100).toFixed(4);
  const fatfRatio = +(1000 / LADDER_MAX).toFixed(6);
  const matrix = t.field_names.map((f, i) => ({ ...f, cells: J.map((j) => ({ v: j.fields[i], text: `${j.name}: ${FIELD_TEXT[j.fields[i]]}` })) }));
  const [cols, ...annexRows] = [annexData.columns, ...annexData.rows];
  const col = (r, k) => r[cols.indexOf(k)];
  const trYes = annexRows.filter((r) => col(r, "travel_rule") === "Yes");
  const annex = {
    total: annexRows.length,
    yes: trYes.length,
    withAction: trYes.filter((r) => col(r, "enforcement") === "Yes").length,
    noLaw: annexRows.filter((r) => ["No", "In progress"].includes(col(r, "travel_rule"))).length,
    noAction: trYes.filter((r) => col(r, "enforcement") !== "Yes").map((r) => col(r, "jurisdiction").replace(/^Virgin Islands \(British\)$/, "British Virgin Islands")),
  };
  const fixes = t.fixes.map((f) => ({ ...f, name: byCode[f.code]?.name || f.code, flag: byCode[f.code]?.flag }));
  const events = t.events.map((e) => ({ ...e, label: day(e.date) }));
  const stats = { jurisdictions: J.length, every: every.length, below: below.length, fields: fieldsUsed };
  // Story cards (shown only with JavaScript; every figure here is also on the page below).
  const story = {
    every: every.map((j) => j.code),
    notes: Object.fromEntries(J.map((j) => [j.code, j.group === "none" ? "no threshold" : j.full_data_from_zero ? `checks from ${j.threshold.replace(" a day", "")}` : j.group === "tiered" ? `more ${/^Above/.test(j.threshold) ? "above " + j.threshold.replace(/^Above /, "") : "from " + j.threshold}` : `from ${j.threshold}`])),
    below: [...below].sort((a, b) => b.usd - a.usd).map((j) => ({ name: j.name, usdLabel: j.usd.toLocaleString("en-US"), gap: +(j.usd / LADDER_MAX * 100).toFixed(2) })),
    uaeFields: t.field_names.map((f, i) => ({ ...f, on: byCode.AE.fields[i] !== "N" })).filter((f) => f.on).map((f) => `${f.side === "originator" ? "Originator" : "Beneficiary"} ${/^ID /.test(f.name) ? f.name : f.name.toLowerCase()}`),
    cards: Object.fromEntries(J.map((j) => {
      const nR = j.fields.filter((x) => x === "R").length, nA = j.fields.filter((x) => x === "A").length;
      return [j.code, { flag: j.flag, name: j.name, threshold: j.full_data_from_zero ? "None for data" : j.threshold, below: j.below_short, fields: nA ? `${nR} + a choice of ${nA}` : String(nR), since: day(j.since), law: j.law, anchor: j.anchor,
        mrz: `TR<${j.code}<<${j.usd && !j.full_data_from_zero ? j.threshold.replace(/^Above /, "").replace("£", "GBP").replace(/[^A-Z0-9]/g, "") : j.full_data_from_zero ? "ALL<TRANSFERS" : "NO<THRESHOLD"}<<${iso(t.checked).slice(0, 4)}<<<<<<<<`.slice(0, 30) }];
    })),
  };
  // Download rows (CSV and JSON, CC BY 4.0)
  const exportRows = J.map((j) => ({
    jurisdiction: j.name, code: j.code, regulator: j.regulator, group: t.groups[j.group], threshold: j.threshold, threshold_usd_approx: j.usd || null,
    below_threshold: j.below, in_force: iso(j.since), in_force_note: j.since_note || "", legal_basis: j.law, source_url: j.url,
    summary: j.summary, full_level_data: j.data, self_hosted_wallets: j.wallet, if_counterparty_cannot_receive: j.other,
    ...Object.fromEntries(t.field_names.map((f, i) => [`field_${f.side}_${f.name.toLowerCase().replace(/[^a-z]+/g, "_")}`, FIELD_TEXT[j.fields[i]]])),
    checked: iso(t.checked),
  }));
  return { year: iso(t.checked).slice(0, 4), checked: iso(t.checked), checkedLabel: day(t.checked), ratesLabel: day(t.rates.date), rates: t.rates, fatf: t.fatf, groups: t.groups,
    rows, stats, ladder, ticks, fatfLine, fatfRatio, fieldNames: t.field_names, matrix, annex, fixes, events, story, exportRows };
};


const cell = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export const rowsToCsv = (r) => (r.length ? [Object.keys(r[0]).join(","), ...r.map((o) => Object.keys(r[0]).map((c) => cell(o[c])).join(","))].join("\n") + "\n" : "");
export const annexCsv = (a) => [a.columns.join(","), ...a.rows.map((r) => r.map(cell).join(","))].join("\n") + "\n";
