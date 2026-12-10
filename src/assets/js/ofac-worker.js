// Web Worker for the OFAC name check. Loads the index once and searches it in the browser.
// The typed name never leaves this worker: there is no request other than the index file.
import { prepare, search } from "./ofac-match.js";

let ready = null;
let meta = null;

async function load(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(String(r.status));
  const idx = await r.json();
  meta = { fetched: idx.fetched, files: idx.files, total: idx.entries.length };
  return prepare(idx.entries);
}

self.onmessage = async ({ data }) => {
  try {
    if (data.type === "load") {
      ready = ready || load(data.url);
      await ready;
      self.postMessage({ type: "meta", meta });
    } else if (data.type === "search") {
      const list = await ready;
      const hits = search(list, data.query, data.min).map(({ e, s, m }) => ({ u: e.u, f: e.f, t: e.t, n: e.n, p: e.p, d: e.d, c: e.c, s, m }));
      self.postMessage({ type: "hits", id: data.id, hits });
    }
  } catch (err) {
    self.postMessage({ type: "error", message: String(err && err.message || err) });
  }
};
