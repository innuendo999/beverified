// Review first screen, "passport" hero (owner, 2026-12-21; canvas "BeVerified: review page hero, redesign proposal",
// board 3a). Splits what the record already says; nothing is typed here.
import { wordmarkBox } from "./wordmark.js";

// Same sentence split as scripts/checks/verdicts.mjs, plus brand names that start in lower case (nCino, iDenfy).
const SENTENCE = /(?<=[.!?])\s+(?=[A-Z0-9$€£]|[a-z][A-Z])/;
const PRICE = /[$€£]|\bCHF\b|\bUSD\b|\bpric(e|es|ing|ed)\b|\bquote[sd]?\b|\bcosts?\b|\bfree\b/i;

// Verdict pattern: 1) who it is for, 2) price, 3) the main limit. The hero shows 1 and 3, the price sentence opens
// the Pricing section (the card has the price). A verdict in another order, or a record with `verdict_full: true`
// (its price sentence also carries a caveat the buyer must see first), stays whole and `price` is null.
export function splitVerdict(p) {
  const [lead, ...rest] = String(p.verdict || "").trim().split(SENTENCE);
  const cut = !p.verdict_full && rest.length > 1 && PRICE.test(rest[0]);
  return { lead: lead || null, rest: rest.slice(cut ? 1 : 0).join(" ") || null, price: cut ? rest[0] : null };
}

// Key facts for the card: the figure large, its condition small. Price keeps every condition and its check date.
// The full founding note and address are in the Trust record.
export function cardFacts(facts) {
  return (facts || []).map((f) => {
    let { label, value, sub } = f;
    value = String(value); sub = sub || "";
    if (/^Price/.test(label) && value.length > 24) {
      const m = value.match(/^(.*?)(?: \((.*)|; (.*)|, (.*))$/);
      if (m) {
        const cond = m[2] !== undefined ? m[2].replace(")", "") : m[3] ?? m[4];
        value = m[1];
        sub = [cond, sub && sub[0].toUpperCase() + sub.slice(1)].filter(Boolean).join(". ");
      }
    } else if (label === "Founded") {
      value = value.match(/^(.*?\d{4})(?=, | \(|; | |$)/)?.[1] || value;
      sub = "";
    } else if (label === "Deployment") {
      sub = sub.split(/; |, or /)[0];
    }
    return { label, value, sub };
  });
}

export function reviewHero(p, facts) {
  const h1 = p.seo?.h1 || `${p.name} Review`;
  return {
    h1, size: h1.length < 18 ? "" : h1.length < 23 ? "rvp-h1--m" : "rvp-h1--l",
    ...splitVerdict(p),
    facts: cardFacts(facts),
    logo: wordmarkBox(p.logo?.wordmark, { area: 4600, minH: 22, maxH: 44, maxW: 210, iconH: 46 }),
  };
}
