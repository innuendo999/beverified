// Travel Rule facts for the full-list layout (category file `evidence: travel-rule`), all read from networks[] in the
// provider record, src/_data/travelRuleFit.yml (network names) and src/_data/travelRuleEvidence.yml (wallet proofs).

// networks[] statuses shown as a link today. pending, planned, not_found and fallback (email) are not links.
const LINK = { built_in: "", live: "", claimed: "", own: "own network", bridge: "through a bridge",
  via_membership: "with your own membership", inbound: "receive only", outdated: "version 1.0 only" };
const SHORT = { cryptoswift: "CryptoSwift", ospree: "Ospree", ledgerbrain: "LedgerBrain", notabene: "Notabene" };

// Every link of one provider: { key, label, own, confirmed, tag }. Confirmed = the other side says so (evidence: independent).
export function trLinks(q, fit) {
  const nets = fit?.networks || [], byKey = (k) => nets.find((n) => n.key === k);
  const out = [];
  for (const n of q?.networks || []) {
    if (!n.name || !(n.status in LINK) || /,/.test(n.name) || /^other networks$/i.test(n.name)) continue;
    const own = n.status === "own";
    const net = own ? byKey(fit?.own_network?.[q.slug]) : nets.find((x) => (x.aliases || []).some((a) => a.toLowerCase() === n.name.toLowerCase()));
    out.push({ key: net?.key || n.name, label: SHORT[net?.key] || net?.label || n.name, own, confirmed: !own && n.evidence === "independent", tag: LINK[n.status] });
  }
  // A network the provider owns next to its main one (VerifyVASP: Sygna Bridge).
  for (const [key, x] of Object.entries(fit?.also?.[q?.slug] || {})) if (x.from === "own") out.push({ key, label: byKey(key)?.label || key, own: true, confirmed: false, tag: "own network" });
  return out;
}

// One line per provider, confirmed links first: "TRUST (confirmed), TRP protocol (confirmed), TRISA (through a bridge)".
// The top 3 cards leave the provider's own network out: the line above it on the card already says it.
export function trNetworkLine(links, { own = true } = {}) {
  const other = links.filter((x) => !x.own).sort((a, b) => b.confirmed - a.confirmed);
  const mine = own ? links.filter((x) => x.own) : [];
  return [...other.map((x) => `${x.label}${x.confirmed || x.tag ? ` (${[x.confirmed && "confirmed", x.tag].filter(Boolean).join(", ")})` : ""}`),
    ...(mine.length > 1 ? mine.map((x) => `${x.label} (own network)`) : mine.map(() => "own network"))].join(", ");
}

// Wallet proofs out of three: signed message, test transfer, picture or video. A self-declaration or an email proves no control.
const PROOFS = [/sign/i, /satoshi|micro|test (payment|transfer)/i, /photo|video|visual|screenshot/i];
export function walletProofs(ev) {
  const v = ev?.shw_methods?.value;
  return Array.isArray(v) ? PROOFS.filter((re) => v.some((x) => re.test(x))).length : 0;
}

// "Providers by network": one row per network named in the category file (network_notes), providers in ranking order.
export function networkRows(c, list, fit) {
  return (c.network_notes || []).map(({ key, note }) => {
    const net = (fit?.networks || []).find((n) => n.key === key);
    if (!net) throw new Error(`${c.slug}: network_notes names ${key}, which is not in travelRuleFit.yml`);
    const rows = list.map((q) => ({ q, x: trLinks(q, fit).find((l) => l.key === key) })).filter((r) => r.x);
    return { label: net.label, note, list: rows.map(({ q, x }) => ({ slug: q.slug, name: q.name, tag: [x.confirmed && "confirmed", x.tag].filter(Boolean).join(", ") })) };
  }).filter((r) => r.list.length);
}
