// View for /publications/kyc-automation-for-banks/ (owner asked for the refresh on 2026-12-10).
// 1. Stack map: which KYC steps each reviewed provider says it covers, read from capabilities{} in the
//    provider records (src/_lib/cap-map.js). No value is retyped here.
// 2. Enforcement examples: findings picked by id and pin from src/_data/enforcement.yml (src/_lib/article-cases.js).
import { CAP_LABELS } from "../_lib/capabilities.js";
import { loadRankings, loadRows, pickRows, checkedRange } from "../_lib/cap-map.js";
import { loadEnforcement, pickCases, day } from "../_lib/article-cases.js";

// The KYC steps a bank automates, in process order, mapped to one capabilities{} key each.
const STEPS = [
  { key: "identity_verification", short: "Identity checks", label: CAP_LABELS.identity_verification },
  { key: "kyb_registry", short: "Company data", label: CAP_LABELS.kyb_registry },
  { key: "sanctions_pep", short: "Sanctions & PEP", label: CAP_LABELS.sanctions_pep },
  { key: "risk_scoring", short: "Risk scoring", label: "Customer risk scoring" },
  { key: "case_management", short: "Case management", label: CAP_LABELS.case_management },
  { key: "ongoing_monitoring", short: "Ongoing monitoring", label: "Ongoing customer monitoring" },
  { key: "transaction_monitoring", short: "Transaction monitoring", label: CAP_LABELS.transaction_monitoring },
];

// The table shows 10 providers picked by rule (owner, 2026-12-10): every provider in the AML software for banks
// ranking (screening and monitoring side) plus the top 3 eKYC providers (identity side), in ranking order.
const TABLE_SOURCES = [
  { key: "aml/banks", take: null, label: "AML for Banks" },
  { key: "e-kyc", take: 3, label: "eKYC" },
];

const ENFORCEMENT_PICKS = [
  ["fca-final-notice-730427", "¶2.5, p. 2", "Onboarding data"],
  ["cssf-alipay-europe-2025-05", "pp. 2-3", "Remote onboarding"],
  ["nydfs-2026-10-15-seb", "¶ 58", "Screening system outage"],
  ["fincen-2026-02", "p. 17", "Gaps in automated monitoring"],
  ["occ-aa-enf-2025-21", "Art. II, pp. 2-4", "Alerts closed automatically", "closed automatically"],
];

export default function () {
  const dataDir = new URL("./", import.meta.url);
  const rankings = loadRankings(dataDir);
  const rows = loadRows(dataDir, STEPS);
  const table = pickRows(rows, rankings, TABLE_SOURCES);
  const ed = loadEnforcement(dataDir);
  return {
    steps: STEPS, rows: table, allCount: rows.length,
    stats: {
      providers: rows.length,
      all: rows.filter((r) => r.yes.length === STEPS.length).length,
      onPrem: rows.filter((r) => r.onPrem).length,
      perStep: Object.fromEntries(STEPS.map((st) => [st.key, rows.filter((r) => r.yes.includes(st.key)).length])),
    },
    ...checkedRange(table),
    cases: pickCases(ed, ENFORCEMENT_PICKS, "kycAutomationView"),
    enforcementChecked: ed.enf.checked ? day(String(ed.enf.checked)) : "",
  };
}
