// View for /guide/transaction-monitoring-a-complete-guide/ (owner approved the refresh plan on 2026-12-10).
// 1. Failure points: findings picked by id and pin from src/_data/enforcement.yml, in process order.
// 2. How often monitoring fails with other controls: counted from enforcement.yml (failures[]), nothing typed.
// 3. Systems table: monitoring features of 10 providers from capabilities{} (src/_lib/cap-map.js).
import { CAP_LABELS } from "../_lib/capabilities.js";
import { FAILURES } from "../_lib/enforcement.js";
import { loadRankings, loadRows, pickRows, checkedRange } from "../_lib/cap-map.js";
import { loadEnforcement, pickCases, day } from "../_lib/article-cases.js";

const FEATURES = [
  { key: "transaction_monitoring", short: "Transaction monitoring", label: CAP_LABELS.transaction_monitoring },
  { key: "realtime_decisioning", short: "Real-time scoring", label: "Scores a payment before or as it settles" },
  { key: "alert_explanation", short: "Alert explanations", label: "Shows the analyst why an alert fired" },
  { key: "alert_prioritisation", short: "Alert priority", label: "Ranks alerts by risk for the queue" },
  { key: "case_management", short: "Case management", label: CAP_LABELS.case_management },
  { key: "regulatory_filing", short: "SAR / STR filing", label: "Prepares or files suspicious activity reports" },
  { key: "rule_testing", short: "Rule testing", label: "Tests rules on past data before they go live" },
];

// Rows by rule (owner, 2026-12-10): every provider in the AML software for banks ranking, then providers from the
// Fraud Prevention ranking in rank order that state transaction monitoring, until there are 10.
const hasTm = (r) => ["yes", "add_on"].includes(r.cells.find((c) => c.key === "transaction_monitoring")?.s);
const TABLE_SOURCES = [
  { key: "aml/banks", take: null, label: "AML for Banks" },
  { key: "fraud-prevention", take: null, label: "Fraud Prevention", when: hasTm },
];

// Where monitoring fails, in the order of the monitoring process.
const FAILURE_PICKS = [
  ["fincen-2026-02", "p. 17", "Data coverage"],
  ["acpr-2024-06-moneygram", "¶¶18-26, pp. 7-10", "Thresholds"],
  ["cssf-rakuten-europe-bank-2025", "pp. 2/4-3/4", "Scenarios"],
  ["acpr-2024-01-chaabi", "points 17-22, pp. 6-7", "Alert backlog"],
  ["nydfs-2025-04-10-block", "¶ 15", "Alert to report"],
  ["cssf-pingpong-europe-2026-03", "p. 3/3", "Capacity"],
];

export default function () {
  const dataDir = new URL("./", import.meta.url);
  const rankings = loadRankings(dataDir);
  const rows = loadRows(dataDir, FEATURES);
  const table = pickRows(rows, rankings, TABLE_SOURCES, 10);
  const tmProviders = rows.filter((r) => r.yes.includes("transaction_monitoring")).length;

  const ed = loadEnforcement(dataDir);
  const items = ed.enf.items || [];
  const tm = items.filter((i) => (i.failures || []).includes("monitoring"));
  const counts = {};
  for (const i of tm) for (const f of i.failures) if (f !== "monitoring") counts[f] = (counts[f] || 0) + 1;
  const together = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([key, n]) => ({ key, n, label: FAILURES[key]?.label || key, pct: Math.round((100 * n) / tm.length) }));
  const years = items.map((i) => String(i.date).slice(0, 4)).sort();
  const sinceYear = years[0];

  return {
    steps: FEATURES, rows: table, ...checkedRange(table), tmProviders,
    cases: pickCases(ed, FAILURE_PICKS, "tmGuideView", { keepOrder: true }),
    enforcementChecked: ed.enf.checked ? day(String(ed.enf.checked)) : "",
    stats: {
      actions: items.length, monitoring: tm.length, sinceYear,
      banks: tm.filter((i) => i.firm_type === "bank").length,
      brokers: tm.filter((i) => i.firm_type === "broker").length,
      withSar: counts.sar || 0,
    },
    together,
  };
}
