// View of src/_data/amlr.yml for /guide/amlr-2027/ (owner, 2026-12-06: evergreen data guide,
// facts re-checked monthly). Statuses and the next deadline are worked out at build time; the page
// script recounts days and the next deadline in the reader's browser, so a stale build still reads right.
// Also builds the provider evidence table from provider records (capabilities eid, qes, subprocessors,
// biometric_engine, status_page; certifications for register-confirmed QTSP status). No value is retyped.
import fs from "node:fs";
import yaml from "js-yaml";

const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const dayLabel = (s) => {
  const [y, m, d] = iso(s).split("-").map(Number);
  return d ? `${d} ${LONG[m - 1]} ${y}` : m ? `${LONG[m - 1]} ${y}` : String(y);
};
const monthLabel = (s) => {
  const [y, m] = iso(s).split("-").map(Number);
  return m ? `${SHORT[m - 1]} ${y}` : String(y);
};
const at = (s) => new Date(`${iso(s)}T00:00:00Z`);

// Provider evidence table: plain words for record statuses.
const WORD = {
  eid: { yes: "Yes", planned: "Announced", not_disclosed: "Not publicly disclosed", no: "No" },
  wallet: { pilot: "Pilot", live: "Live", none: "None live" },
  qes: { yes: "Yes", add_on: "Add-on", not_disclosed: "Not publicly disclosed", no: "No" },
  route: { yes: "Yes", add_on: "Add-on", not_disclosed: "Not publicly disclosed", no: "No" },
  plain: { yes: "Yes", not_disclosed: "Not publicly disclosed", no: "No" },
};

// Quarter label ("Q3 2026") to the first day after that quarter.
const quarterEnd = (q) => {
  const m = String(q).match(/Q([1-4]) (\d{4})/);
  return m ? new Date(Date.UTC(+m[2], +m[1] * 3, 1)) : null;
};

// How a source shows in the tracker: AMLA's two list pages as text (linked once under the tracker),
// everything else as a link named for what it is.
function sourceFor(u) {
  if (/regulatory-instruments_en|public-consultations_en$/.test(u)) return { text: "AMLA lists", link: false };
  if (/5ac4c728/.test(u)) return { text: "AMLA work plan, Annex XI (PDF)", link: true };
  if (/38dbab1f/.test(u)) return { text: "Consultation paper (PDF)", link: true };
  if (/Final/.test(u)) return { text: "Final report (PDF)", link: true };
  if (/public-consultations\//.test(u)) return { text: "Consultation page", link: true };
  return { text: "AMLA", link: true };
}

// step / steps drive the progress mark, the same scale as the legend: 0 no draft, 1 consultation,
// 2 final at AMLA, 3 adopted by the Commission (technical standards only), 4 applies.
function statusFor(t, now, checkedLabel) {
  const c = t.consultation || [];
  const steps = 4;
  if (t.applies && at(t.applies) <= now) return { key: "applies", step: 4, steps, text: `Applies since ${dayLabel(t.applies)}` };
  if (t.adopted) return { key: "adopted", step: 3, steps, text: `Adopted by the Commission on ${dayLabel(t.adopted)}` };
  if (t.final) {
    const when = t.final === true ? "" : ` ${dayLabel(t.final)}`;
    if (t.type === "GL") return { key: "final", step: 2, steps, text: `Final guidelines${when ? ` published${when}` : ""}${t.applies ? `. They apply from ${dayLabel(t.applies)}` : ""}` };
    return { key: "final", step: 2, steps, text: `Final draft with the Commission${when ? ` since${when}` : ""}, not adopted yet` };
  }
  const expected = t.final_expected ? `. AMLA expects the final text in ${t.final_expected}` : "";
  if (c[0] && at(c[0]) <= now && (!c[1] || at(c[1]) >= now)) return { key: "open", step: 1, steps, text: `Consultation open until ${dayLabel(c[1])}${expected}`, closeIso: iso(c[1]), closedText: `Consultation closed on ${dayLabel(c[1])}${expected}` };
  if (c[1] && at(c[1]) < now) return { key: "closed", step: 1, steps, text: `Consultation closed on ${dayLabel(c[1])}${expected}` };
  const pl = t.plan || {};
  const slipped = pl.consultation && quarterEnd(pl.consultation) && quarterEnd(pl.consultation) <= now;
  const text = !pl.consultation ? "No draft yet"
    : slipped ? `No draft yet. AMLA's work plan put the consultation in ${pl.consultation}; none was published by ${checkedLabel}`
      : `No draft yet. AMLA's work plan puts the consultation in ${pl.consultation} and the final text in ${pl.final}`;
  return { key: "planned", step: 0, steps, text };
}

export default function () {
  const data = yaml.load(fs.readFileSync(new URL("./amlr.yml", import.meta.url), "utf8"));
  const now = new Date();
  const areas = data.areas || [];
  const areaOf = Object.fromEntries(areas.map((a) => [a.id, a]));
  const instruments = (data.instruments || []).map((t) => {
    const status = statusFor(t, now, dayLabel(data.checked));
    return {
      ...t,
      anchor: "amlr-" + t.id,
      src: sourceFor(t.source),
      buyer: !!(areaOf[t.area] && areaOf[t.area].buyer),
      areaLabel: (areaOf[t.area] || {}).label || t.area,
      status,
      consultationLabel: t.consultation ? `${dayLabel(t.consultation[0])} to ${dayLabel(t.consultation[1])}` : "",
      appliesLabel: t.applies ? dayLabel(t.applies) : t.applies_rule || "",
    };
  });
  const events = (data.events || []).map((e) => ({ ...e, iso: iso(e.date), label: dayLabel(e.date), done: at(e.date) <= now, buyer: e.buyer !== false }))
    .sort((a, b) => a.iso.localeCompare(b.iso));
  const next = events.find((e) => !e.done && e.buyer) || null;

  // Provider evidence for Article 22(6) routes and Article 18 vendor oversight, from records.
  const dir = new URL("./providers/", import.meta.url);
  const providers = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
    const p = yaml.load(fs.readFileSync(new URL(f, dir), "utf8"));
    const c = p.capabilities || {};
    if (p.status !== "published" || !c.eid || !c.qes) continue;
    const qtspConfirmed = (p.certifications || []).some((x) => /qualified trust service provider/i.test(x.name || "") && x.status === "confirmed");
    const word = (map, v) => map[v] || "Not publicly disclosed";
    providers.push({
      slug: p.slug,
      name: p.name,
      eid: word(WORD.eid, c.eid.status) + (Array.isArray(c.eid.schemes) ? ` (${c.eid.schemes.length} listed)` : typeof c.eid.schemes === "number" ? ` (${c.eid.schemes} listed)` : ""),
      eidOn: c.eid.status === "yes",
      wallet: c.eid.wallet ? word(WORD.wallet, c.eid.wallet) : "Not publicly disclosed",
      qes: word(WORD.qes, c.qes.status),
      qtsp: c.qes.qtsp || "",
      qtspConfirmed,
      subprocessors: word(WORD.plain, (c.subprocessors || {}).status),
      engine: word(WORD.plain, (c.biometric_engine || {}).status),
      nfc: word(WORD.route, (c.nfc || {}).status),
      video: word(WORD.route, (c.video_ident || {}).status),
      checked: c.eid.checked ? dayLabel(c.eid.checked) : "",
      checkedIso: c.eid.checked ? iso(c.eid.checked) : "",
    });
  }
  // Rows with the most public evidence first, so fully undisclosed rows end the table; ties by name.
  const gaps = (p) => [p.eid, p.wallet, p.nfc, p.video, p.qes, p.subprocessors, p.engine].filter((x) => x === "Not publicly disclosed").length;
  providers.sort((a, b) => gaps(a) - gaps(b) || a.name.localeCompare(b.name));
  // Chart: how many providers publish each kind of evidence. "Publishes" = yes or add-on in the record
  // (wallet: pilot or live). Counted from the same rows as the table, never typed.
  const has = (v) => /^(Yes|Add-on|Pilot|Live)/.test(v);
  const evidence = [
    ["An eID route", "eid"], ["EU Digital Identity Wallet, pilot or live", "wallet"], ["NFC chip reading", "nfc"],
    ["Live agent video", "video"], ["Qualified electronic signature", "qes"], ["A sub-processor list", "subprocessors"], ["The face engine by name", "engine"],
  ].map(([label, k]) => ({ label, n: providers.filter((p) => has(p[k])).length }))
    .map((e) => ({ ...e, pct: Math.round((100 * e.n) / providers.length) }))
    .sort((a, b) => b.n - a.n);
  const providerChecked = providers.map((p) => p.checkedIso).filter(Boolean).sort()[0] || "";

  // AMLR readiness check (owner, 2026-12-11): each question's status comes from the AMLR date or its AMLA
  // instrument above, so it moves on its own when an instrument becomes final or applies. `sort` orders the
  // gaps by the date the rule applies; drafts go last.
  const instOf = Object.fromEntries(instruments.map((t) => [t.id, t]));
  const rq = data.readiness || { groups: [], items: [] };
  const readiness = {
    groups: rq.groups || [],
    items: (rq.items || []).map((q) => {
      let status;
      if (q.rule === "amlr") {
        const on = at(data.applies) <= now;
        status = { key: on ? "applies" : "coming", label: `${on ? "Applies since" : "Applies from"} ${dayLabel(data.applies)}`, sort: iso(data.applies) };
      } else {
        const t = instOf[q.rule];
        if (!t) throw new Error(`amlr.yml readiness ${q.id}: unknown rule "${q.rule}"`);
        if (t.final && t.applies) {
          const on = at(t.applies) <= now;
          status = { key: on ? "applies" : "coming", label: `${on ? "Applies since" : "Applies from"} ${dayLabel(t.applies)}`, sort: iso(t.applies) };
        } else {
          status = { key: "draft", label: t.status.key === "open" ? `Draft, consultation open until ${dayLabel(t.consultation[1])}` : "Draft guidelines, not final yet", sort: "9999" };
        }
      }
      return { ...q, status, host: new URL(q.source).hostname.replace(/^www\./, "") };
    }),
  };

  return {
    readiness,
    v: data.v || {},
    appliesIso: iso(data.applies),
    appliesLabel: dayLabel(data.applies),
    checkedIso: iso(data.checked),
    checkedLabel: dayLabel(data.checked),
    areas,
    instruments,
    buyerCount: instruments.filter((t) => t.buyer).length,
    bridge: data.bridge || [],
    events,
    next,
    eventsJson: JSON.stringify(events.filter((e) => e.buyer).map((e) => ({ d: e.iso, t: e.event, l: e.label }))),
    todayLabel: dayLabel(now.toISOString().slice(0, 10)),
    todayIso: now.toISOString().slice(0, 10),
    providers,
    evidence,
    providerChecked: providerChecked ? dayLabel(providerChecked) : "",
  };
}
