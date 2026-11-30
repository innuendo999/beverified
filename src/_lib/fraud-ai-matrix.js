// AI fraud detection guide: what the vendors in the Fraud Prevention ranking publish about their machine learning.
// Reads the same capabilities{} records that feed the ranking (Fraud 1.0, docs/scoring-fraud.md); nothing is retyped.
// Only yes and add_on count as "Yes", the same rule the scorer uses.
// [key, short column head, full label for phones and tooltips]
const COLS = [
  ["behavioral_biometrics", "Behaviour", "Behavioural biometrics"],
  ["device_intelligence", "Device", "Device signals"],
  ["graph_analytics", "Links", "Link analysis"],
  ["fraud_consortium", "Shared data", "Consortium data"],
  ["custom_models", "Own models", "Your own models"],
  ["rule_testing", "Pre-launch tests", "Backtest or shadow mode"],
  ["explainability", "Reasons", "Reason per decision"],
  ["ai_investigation", "AI in cases", "AI help in cases"],
];
const STATE = { yes: ["yes", "Yes"], add_on: ["yes", "Add-on"], partial: ["partial", "Partly"] };

export function fraudAiMatrix(ranking, providers) {
  const rows = (ranking?.providers || []).map((r) => providers?.[r.slug]).filter((p) => p?.capabilities);
  let checked = "";
  const out = rows.map((p) => ({
    slug: p.slug,
    name: p.name,
    cells: COLS.map(([k, , label]) => {
      const c = p.capabilities[k] || {};
      if (c.checked && c.checked > checked) checked = c.checked;
      const [state, text] = STATE[c.status] || ["none", "Not described"];
      const src = Number.isInteger(c.source) ? p.sources?.[c.source - 1]?.url : null;
      return { key: k, label, state, text, note: c.note || "", src };
    }),
  }));
  const counts = COLS.map(([k, , label], i) => ({ label, n: out.filter((r) => r.cells[i].state === "yes").length }));
  return { groups: [{ label: "Signals the models use", span: 4 }, { label: "Model controls", span: 4 }], cols: COLS.map(([k, head, label]) => ({ key: k, head, label })), rows: out, counts, total: out.length, checked };
}
