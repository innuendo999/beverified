// OFAC name check: UI for /publications/ofac-sanctions-lists/. Search runs in ofac-worker.js.
// Privacy (checked by scripts/checks/ofac.mjs): the typed name is never put in a URL, sent in a
// request, stored or passed to analytics. The only request is the list index itself.
const root = document.querySelector("[data-ofk]");
if (root) {
  const form = root.querySelector("[data-ofk-form]");
  const input = form.querySelector("#ofk-q");
  const range = form.querySelector("#ofk-min");
  const minOut = root.querySelector("[data-ofk-min-out]");
  const fresh = root.querySelector("[data-ofk-fresh]");
  const out = root.querySelector("[data-ofk-out]");
  const LIST = { S: "SDN list", C: "Non-SDN list" };
  const TYPE = { I: "Individual", E: "Entity", V: "Vessel", A: "Aircraft" };
  const DAY = 864e5;
  let worker = null, meta = null, seq = 0, failed = false;
  form.hidden = false; // hidden without JS, so a plain submit can never put the name in a URL
  fresh.hidden = false;

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const day = (iso) => { if (!iso) return ""; const d = new Date(iso.length === 10 ? iso + "T00:00:00Z" : iso); return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); };

  function showFresh() {
    const age = Date.now() - Date.parse(meta.fetched);
    fresh.textContent = "";
    fresh.append(`OFAC published the SDN list on ${day(meta.files.sdn.publish)} and the Consolidated list on ${day(meta.files.consolidated.publish)}. Our copy was loaded on ${day(meta.fetched)} and holds ${meta.total.toLocaleString("en-US")} entries.`);
    fresh.classList.toggle("is-stale", age > 2 * DAY);
    if (age > 7 * DAY) {
      const b = el("p", "ofk__stale", "Our copy is more than a week old, so recent designations may be missing. Use OFAC's own search until it is updated.");
      fresh.after(b);
    }
  }

  function fail() {
    failed = true;
    fresh.textContent = "The list copy could not be loaded. Use OFAC's Sanctions List Search instead.";
    fresh.classList.add("is-stale");
  }

  function start() {
    if (worker || failed) return;
    try {
      worker = new Worker(root.dataset.ofkWorker, { type: "module" });
    } catch { fail(); return; }
    fresh.textContent = "Loading OFAC's lists…";
    worker.onmessage = ({ data }) => {
      if (data.type === "meta") { meta = data.meta; showFresh(); if (input.value.trim()) run(); }
      else if (data.type === "hits" && data.id === seq) render(data.hits);
      else if (data.type === "error") fail();
    };
    worker.onerror = fail;
    worker.postMessage({ type: "load", url: root.dataset.ofkIndex });
  }

  function run() {
    if (!meta) { start(); return; }
    const query = input.value.trim();
    if (!query) { out.textContent = ""; return; }
    worker.postMessage({ type: "search", id: ++seq, query, min: +range.value });
  }

  function render(hits) {
    out.textContent = "";
    const min = range.value;
    if (!hits.length) {
      out.append(el("p", "ofk__none", `No listed name scored ${min} or more. That does not clear the name: try other spellings, lower the minimum match, and check OFAC's own search.`));
      return;
    }
    out.append(el("p", "ofk__count", hits.length >= 25 ? `The 25 closest names scoring ${min} or more:` : `${hits.length} listed ${hits.length === 1 ? "name scores" : "names score"} ${min} or more:`));
    const ol = el("ol", "ofk__list");
    for (const h of hits) {
      const li = el("li", "ofk__hit");
      const sc = el("span", "ofk__score", String(h.s));
      sc.setAttribute("aria-label", `Match ${h.s} of 100`);
      li.append(sc, el("strong", "ofk__name", h.m));
      if (h.m !== h.n) li.append(el("p", "ofk__aka", `Also known as ${h.n}`));
      const facts = el("p", "ofk__facts");
      facts.append(el("span", h.f === "S" ? "ofk__chip ofk__chip--sdn" : "ofk__chip", LIST[h.f]), el("span", "ofk__chip ofk__chip--plain", TYPE[h.t] || "Entry"));
      for (const p of h.p || []) facts.append(el("span", "ofk__chip ofk__chip--plain", p));
      li.append(facts);
      const extra = [h.d && `Born ${h.d}`, h.c && h.c.length && h.c.join(", ")].filter(Boolean).join(" · ");
      if (extra) li.append(el("p", "ofk__extra", extra));
      const a = el("a", "ofk__link", "Check on OFAC");
      a.href = `https://sanctionssearch.ofac.treas.gov/Details.aspx?id=${encodeURIComponent(h.u)}`;
      a.rel = "nofollow noopener"; a.target = "_blank";
      li.append(a);
      ol.append(li);
    }
    out.append(ol);
  }

  input.addEventListener("focus", start, { once: true });
  input.addEventListener("input", start, { once: true });
  range.addEventListener("input", () => { minOut.textContent = range.value; if (meta && input.value.trim()) run(); });
  form.addEventListener("submit", (e) => { e.preventDefault(); run(); });
}
