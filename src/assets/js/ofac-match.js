// Name matching for the OFAC name check. Shared by the Web Worker and the tests.
// Jaro-Winkler on normalised tokens: each query token is paired with its best token in the
// listed name; the score is the length-weighted average, 0 to 100. Spec: docs/ofac-name-check.md
export function normalise(s) {
  return String(s || "")
    .normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
}

const STOP = new Set(["THE", "OF", "AND", "DE", "LA", "EL", "AL"]);
export const tokens = (s) => normalise(s).split(" ").filter((t) => t && !STOP.has(t));

export function jaroWinkler(a, b) {
  if (a === b) return 1;
  const la = a.length, lb = b.length;
  if (!la || !lb) return 0;
  const win = Math.max(0, Math.floor(Math.max(la, lb) / 2) - 1);
  const ma = new Array(la).fill(false), mb = new Array(lb).fill(false);
  let m = 0;
  for (let i = 0; i < la; i++) {
    for (let j = Math.max(0, i - win); j < Math.min(lb, i + win + 1); j++) {
      if (!mb[j] && a[i] === b[j]) { ma[i] = mb[j] = true; m++; break; }
    }
  }
  if (!m) return 0;
  let t = 0, k = 0;
  for (let i = 0; i < la; i++) if (ma[i]) { while (!mb[k]) k++; if (a[i] !== b[k]) t++; k++; }
  const jaro = (m / la + m / lb + (m - t / 2) / m) / 3;
  let p = 0;
  while (p < 4 && a[p] === b[p]) p++;
  return jaro + p * 0.1 * (1 - jaro);
}

// Score of a query (token list) against one listed name (token list), 0 to 100.
export function score(q, n) {
  if (!q.length || !n.length) return 0;
  let sum = 0, w = 0;
  for (const qt of q) {
    let best = 0;
    for (const nt of n) { const s = jaroWinkler(qt, nt); if (s > best) best = s; }
    sum += best * qt.length; w += qt.length;
  }
  // A one-word query against a long name should not score as a full match.
  const cover = Math.min(1, q.length / n.length);
  const s = (sum / w) * (0.85 + 0.15 * cover);
  return Math.round(s * 100);
}

// entries: index entries; returns up to `limit` hits at or above `min`, best first.
export function search(prepared, query, min = 85, limit = 25) {
  const q = tokens(query);
  if (!q.length) return [];
  const hits = [];
  for (const e of prepared) {
    let best = 0, matched = "";
    for (const [name, toks] of e._names) {
      const s = score(q, toks);
      if (s > best) { best = s; matched = name; }
    }
    if (best >= min) hits.push({ e, s: best, m: matched });
  }
  hits.sort((x, y) => y.s - x.s || x.e.n.localeCompare(y.e.n));
  return hits.slice(0, limit);
}

export function prepare(entries) {
  for (const e of entries) e._names = [e.n, ...(e.a || [])].map((n) => [n, tokens(n)]);
  return entries;
}
