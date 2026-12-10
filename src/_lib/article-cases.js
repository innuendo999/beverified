// Enforcement findings for article figures, picked by item id and pin from src/_data/enforcement.yml
// (AML Fines Tracker). Nothing is retyped: firm, regulator, date, amount and the finding come from the record.
import fs from "node:fs";
import yaml from "js-yaml";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const day = (iso) => { const [y, m, d] = String(iso).split("-"); return `${Number(d)} ${MON[Number(m) - 1]} ${y}`; };
const SYM = { USD: "$", GBP: "£", EUR: "€" };
export const money = (a) => (SYM[a.currency] || "") + Number(a.value).toLocaleString("en-US") + (SYM[a.currency] ? "" : " " + a.currency);

export function loadEnforcement(dataDir) {
  const enf = yaml.load(fs.readFileSync(new URL("./enforcement.yml", dataDir), "utf8"));
  const regs = (yaml.load(fs.readFileSync(new URL("./regulators.yml", dataDir), "utf8")) || {}).items || {};
  return { enf, regs };
}

// picks: [[item id, finding pin, label, optional text match when one pin holds several findings], ...]
export function pickCases({ enf, regs }, picks, who = "article", { keepOrder = false } = {}) {
  const byId = Object.fromEntries((enf.items || []).map((it) => [it.id, it]));
  return picks.map(([id, pin, step, match]) => {
    const it = byId[id];
    if (!it) throw new Error(`${who}: enforcement item ${id} not found`);
    const f = (it.findings || []).find((x) => x.pin === pin && (!match || x.text.includes(match)));
    if (!f) throw new Error(`${who}: finding ${pin} not found in ${id}`);
    const reg = regs[it.regulator] || { short: it.regulator };
    return {
      id, step, firm: it.firm, reg: reg.short, date: day(it.date), iso: String(it.date),
      amount: it.monetary && it.amount ? money(it.amount) : "No penalty; the order sets requirements",
      finding: f.text, pin, doc: it.document?.url, docTitle: it.document?.title,
    };
  }).sort((a, b) => (keepOrder ? 0 : b.iso.localeCompare(a.iso)));
}
