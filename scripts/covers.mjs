// Generates blog cover images (1600x900, 16:9) into src/assets/img/covers/<slug>.png for every
// article in src/guide, src/news, src/publications, src/compare and src/recap.
// Design chosen by the owner on 2026-12-09 (canvas "BeVerified: blog covers, 4 variants", mix of A and D):
//   - articles about a jurisdiction (front matter cover_regions) get a dot map on navy with that
//     jurisdiction lit (Natural Earth via world-atlas, as the homepage region map);
//   - every other article gets a geometric "raster" motif on white: navy shapes, one document blue element.
// Section colours (owner, 21 Dec 2026, The Verified Desk variant H): raster covers sit on the section colour with white
// text, navy shapes and one white element; map covers stay navy with the jurisdiction lit in a light tint of the section
// colour. Same hues as [data-kind] in v3.css. Never red or green, no brown.
// The art is drawn from the article's own data (slug seed, section, regions), never from stock or AI images.
// A cover does NOT repeat the title: it shows cover_label (2-4 words).
//
// Front matter:
//   cover_label: "EU AML rulebook"
//   cover_motif: seal            (see MOTIFS below)
//   cover_regions: [eu]          (optional; codes in REGIONS, or a data file name such as travelRuleJurisdictions)
//
// Usage: node scripts/covers.mjs            (only missing covers)
//        node scripts/covers.mjs --force    (re-render all)
//        node scripts/covers.mjs --file src/guide/x.md
// Renders with headless Chrome (CHROME_PATH, else the usual install paths).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath, pathToFileURL } from "node:url";
import yaml from "js-yaml";
import { feature } from "topojson-client";
import { geoContains, geoBounds, geoCentroid, geoArea } from "d3-geo";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = process.env.COVERS_OUT || path.join(ROOT, "src/assets/img/covers");
const FONT = pathToFileURL(path.join(ROOT, "src/assets/fonts/Geist-Variable.woff2")).href;
const SECTIONS = { guide: ["01", "Guide"], news: ["02", "News"], publications: ["03", "Research"], compare: ["04", "Comparison"], recap: ["05", "Recap"] };
const INK = "#0B1730", BLUE = "#1F4FD8", WHITE = "#FFFFFF";
const W = 1600, H = 900;
// Section colours: [deep, base, light tint]. White on deep or base is at least 5:1.
const HUES = { guide: ["#1638B8", "#2456F0", "#9DB6FF"], news: ["#4A2FC4", "#6B4EF0", "#BFB1FF"], publications: ["#76157F", "#A21CAF", "#F3B0F7"],
  compare: ["#05566E", "#0A7896", "#86DCEF"], recap: ["#0B1730", "#1E2F5E", "#9DB6FF"] };

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.includes("--file") ? path.resolve(args[args.indexOf("--file") + 1]) : null;

// ---------- data ----------
const EU = ["040", "056", "100", "191", "196", "203", "208", "233", "246", "250", "276", "300", "348", "372", "380", "428", "440", "442", "470", "528", "616", "620", "642", "703", "705", "724", "752"];
const REGIONS = {
  eu: EU, us: ["840"], uk: ["826"], br: ["076"], hk: ["344"], ke: ["404"], ci: ["384"], sy: ["760"], za: ["710"], ae: ["784"],
  ca: ["124"], au: ["036"], ch: ["756"], sg: ["702"], kr: ["410"], jp: ["392"], in: ["356"], mx: ["484"], ng: ["566"], pe: ["604"],
};
const readYaml = (f) => yaml.load(fs.readFileSync(f, "utf8"));
const frontMatter = (file) => yaml.load(fs.readFileSync(file, "utf8").split(/^---\s*$/m)[1]);

function regionCodes(v) {
  if (!v) return [];
  if (Array.isArray(v)) return v.map((c) => String(c).toLowerCase());
  // a data file whose `jurisdictions[].code` lists the regions (one record feeds the page and its cover)
  const data = readYaml(path.join(ROOT, "src/_data", `${v}.yml`));
  return data.jurisdictions.map((j) => String(j.code).toLowerCase());
}

function articles() {
  const list = [];
  for (const section of Object.keys(SECTIONS)) {
    const dir = path.join(ROOT, "src", section);
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const file = path.join(dir, f);
      if (only && file !== only) continue;
      const fm = frontMatter(file);
      if (fm.cover) continue; // custom image set by hand
      const regions = regionCodes(fm.cover_regions);
      for (const r of regions) if (!REGIONS[r]) throw new Error(`${f}: unknown cover_regions code "${r}" (see REGIONS in scripts/covers.mjs)`);
      const motif = fm.cover_motif || "tiles";
      if (!MOTIFS[motif]) throw new Error(`${f}: unknown cover_motif "${motif}" (one of: ${Object.keys(MOTIFS).join(", ")})`);
      list.push({ section, slug: f.replace(/\.md$/, ""), label: fm.cover_label || fm.title, motif, regions });
    }
  }
  return list;
}

// deterministic random from the slug
function rng(seed) {
  let h = crypto.createHash("sha1").update(seed).digest().readUInt32LE(0);
  return () => ((h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) >>> 0) / 4294967296);
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
const n1 = (x) => x.toFixed(1);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------- A. raster motifs (box x, y, w, h) ----------
const rect = (x, y, w, h, fill) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"/>`;
const circ = (x, y, r, fill) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}"/>`;
const MOTIFS = {
  // rules and enforcement: concentric rings, blue core
  seal(r, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2, R = Math.min(w, h) * 0.5, k = 7 + Math.floor(r() * 4);
    let s = "";
    for (let i = k; i > 0; i--) s += circ(cx, cy, (R * i) / k, i % 2 ? INK : WHITE);
    return s + circ(cx, cy, (R / k) * 0.72, BLUE);
  },
  // cut off, removed: a barcode, one blue bar broken
  cut(r, x, y, w, h) {
    const n = 24, gap = 14, bw = (w - gap * (n - 1)) / n, cut = 12 + Math.floor(r() * 8);
    let s = "";
    for (let i = 0; i < n; i++) {
      const hh = h * (0.45 + 0.55 * r()), bx = x + i * (bw + gap);
      if (i === cut) s += rect(bx, y + h - hh, bw, hh * 0.38, BLUE) + rect(bx, y + h - hh * 0.5, bw, hh * 0.5, BLUE);
      else s += rect(bx, y + h - hh, bw, hh, INK);
    }
    return s;
  },
  // prices, amounts, thresholds: dots rising in size
  scale(r, x, y, w, h) {
    const cols = 11, rows = 8, cw = w / cols, ch = h / rows, hit = [5 + Math.floor(r() * 6), Math.floor(r() * rows)];
    let s = "";
    for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++)
      s += circ(x + cw * (c + 0.5), y + ch * (j + 0.5), Math.min(cw, ch) * (0.08 + (0.36 * c) / (cols - 1)), c === hit[0] && j === hit[1] ? BLUE : INK);
    return s;
  },
  // comparisons, mergers: a pixel block and its outline, blue seam
  pair(r, x, y, w, h) {
    const n = 6, cell = Math.min(w / (2 * n + 1), h / n), gx = x + (w - cell * (2 * n + 1)) / 2, gy = y + (h - cell * n) / 2;
    let s = "";
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (r() > 0.55) continue;
      s += rect(gx + i * cell, gy + j * cell, cell - 6, cell - 6, INK);
      s += `<rect x="${n1(gx + (2 * n - i) * cell + 3)}" y="${n1(gy + j * cell + 3)}" width="${n1(cell - 12)}" height="${n1(cell - 12)}" fill="none" stroke="${INK}" stroke-width="6"/>`;
    }
    return s + rect(gx + n * cell + cell * 0.25, gy, cell * 0.5 - 6, cell * n - 6, BLUE);
  },
  // fraud, screening, monitoring: a regular grid, one square out of line
  anomaly(r, x, y, w, h) {
    const cols = pick(r, [10, 12, 14]), rows = Math.round((cols * 3) / 4), cw = Math.min(w / cols, h / rows);
    const gx = x + (w - cw * cols) / 2, gy = y + (h - cw * rows) / 2, kind = pick(r, ["checker", "columns", "dots"]);
    const odd = [2 + Math.floor(r() * (cols - 4)), 2 + Math.floor(r() * (rows - 4))];
    const on = (c, j) => (kind === "checker" ? (c + j) % 2 === 0 : kind === "columns" ? c % 2 === 0 : true);
    let s = "";
    for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++) {
      if (c === odd[0] && j === odd[1]) s += rect(gx + c * cw + cw * 0.32, gy + j * cw - cw * 0.28, cw - 8, cw - 8, BLUE);
      else if (!on(c, j)) continue;
      else if (kind === "dots") s += circ(gx + c * cw + (cw - 8) / 2, gy + j * cw + (cw - 8) / 2, (cw - 8) / 2.4, INK);
      else s += rect(gx + c * cw, gy + j * cw, cw - 8, cw - 8, INK);
    }
    return s;
  },
  // lists, registers, checklists: tiles, one blue
  tiles(r, x, y, w, h) {
    const cols = 5, rows = 4, cw = Math.min(w / cols, h / rows), gx = x + (w - cw * cols) / 2, gy = y + (h - cw * rows) / 2;
    const hit = Math.floor(r() * cols * rows);
    let s = "";
    for (let i = 0; i < cols * rows; i++) {
      const c = i % cols, j = Math.floor(i / cols), sz = cw - 14;
      s += rect(gx + c * cw, gy + j * cw, sz, sz, i === hit ? BLUE : INK) + circ(gx + c * cw + sz / 2, gy + j * cw + sz / 2, cw * 0.17, WHITE);
    }
    return s;
  },
  // ongoing, perpetual: quarter arcs turning
  cycle(r, x, y, w, h) {
    const cols = 4, rows = 3, cw = Math.min(w / cols, h / rows), gx = x + (w - cw * cols) / 2, gy = y + (h - cw * rows) / 2;
    const hit = Math.floor(r() * cols * rows);
    let s = "";
    for (let i = 0; i < cols * rows; i++) {
      const c = i % cols, j = Math.floor(i / cols), rot = (i % 4) * 90, ox = gx + c * cw, oy = gy + j * cw, sz = cw - 16;
      s += `<path d="M${n1(ox)} ${n1(oy + sz)}A${n1(sz)} ${n1(sz)} 0 0 1 ${n1(ox + sz)} ${n1(oy)}L${n1(ox + sz)} ${n1(oy + sz)}Z" fill="${i === hit ? BLUE : INK}" transform="rotate(${rot} ${n1(ox + sz / 2)} ${n1(oy + sz / 2)})"/>`;
    }
    return s;
  },
  // documents, lists of lists, media: stacked bars of different length
  stack(r, x, y, w, h) {
    const n = 11, bh = h / n - 14, hit = Math.floor(r() * n);
    let s = "";
    for (let i = 0; i < n; i++) s += rect(x, y + i * (bh + 14), w * (0.35 + 0.65 * r()), bh, i === hit ? BLUE : INK);
    return s;
  },
  // identity, faces, documents of a person: a pixel portrait inside a frame
  person(r, x, y, w, h) {
    const n = 11, cw = Math.min(w, h) / n, gx = x + (w - cw * n) / 2, gy = y + (h - cw * n) / 2;
    let s = "";
    for (let c = 0; c < n; c++) for (let j = 0; j < n; j++) {
      const dx = c - 5, head = dx * dx + (j - 3.6) ** 2 < 6.2, body = j >= 7 && Math.abs(dx) <= j - 4.5, frame = c === 0 || j === 0 || c === n - 1 || j === n - 1;
      if (head) s += rect(gx + c * cw, gy + j * cw, cw - 6, cw - 6, BLUE);
      else if (body) s += rect(gx + c * cw, gy + j * cw, cw - 6, cw - 6, INK);
      else if (frame && (c + j) % 2 === 0) s += rect(gx + c * cw, gy + j * cw, cw - 6, cw - 6, INK);
    }
    return s;
  },
  // processes, networks, agents: squares joined by a line
  flow(r, x, y, w, h) {
    const n = 5, step = w / n, sz = step * 0.62;
    const ys = Array.from({ length: n }, () => y + (h - sz) * r());
    let s = `<polyline points="${ys.map((yy, i) => `${n1(x + i * step + sz / 2)},${n1(yy + sz / 2)}`).join(" ")}" fill="none" stroke="${INK}" stroke-width="10"/>`;
    const hit = 1 + Math.floor(r() * (n - 2));
    ys.forEach((yy, i) => (s += rect(x + i * step, yy, sz, sz, i === hit ? BLUE : INK)));
    return s;
  },
  // ownership, structures: a tree of squares
  tree(r, x, y, w, h) {
    const sz = Math.min(w, h) * 0.17, cx = x + w / 2, top = y + 10, mid = y + h / 2 - sz / 2, bot = y + h - sz - 10;
    const kids = 2 + Math.floor(r() * 2), leaves = 4 + Math.floor(r() * 2), hit = Math.floor(r() * leaves);
    const line = (x1, y1, x2, y2) => `<path d="M${n1(x1)} ${n1(y1)}V${n1((y1 + y2) / 2)}H${n1(x2)}V${n1(y2)}" fill="none" stroke="${INK}" stroke-width="8"/>`;
    let s = "";
    const kx = Array.from({ length: kids }, (_, i) => x + (w * (i + 0.5)) / kids);
    const lx = Array.from({ length: leaves }, (_, i) => x + (w * (i + 0.5)) / leaves);
    kx.forEach((k) => (s += line(cx, top + sz, k, mid)));
    lx.forEach((l, i) => (s += line(kx[Math.min(kids - 1, Math.floor((i * kids) / leaves))], mid + sz, l, bot)));
    s += rect(cx - sz / 2, top, sz, sz, INK);
    kx.forEach((k) => (s += rect(k - sz / 2, mid, sz, sz, INK)));
    lx.forEach((l, i) => (s += rect(l - sz / 2, bot, sz, sz, i === hit ? BLUE : INK)));
    return s;
  },
  // breaches, theft: a solid grid with a block knocked out and shifted
  breach(r, x, y, w, h) {
    const cols = 9, rows = 7, cw = Math.min(w / cols, h / rows), gx = x + (w - cw * cols) / 2, gy = y + (h - cw * rows) / 2;
    const hx = 2 + Math.floor(r() * (cols - 5)), hy = 1 + Math.floor(r() * (rows - 4));
    let s = "";
    for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++) {
      const hole = c >= hx && c < hx + 2 && j >= hy && j < hy + 2;
      if (!hole) s += rect(gx + c * cw, gy + j * cw, cw - 8, cw - 8, INK);
    }
    return s + rect(gx + (hx + 2.6) * cw, gy + (hy - 0.6) * cw, cw * 2 - 8, cw * 2 - 8, BLUE);
  },
  // banks, institutions: columns under a beam
  columns(r, x, y, w, h) {
    const n = 7, gap = 26, bw = (w - gap * (n - 1)) / n, beam = h * 0.12, hit = Math.floor(r() * n);
    let s = rect(x, y, w, beam, INK) + rect(x, y + h - beam * 0.6, w, beam * 0.6, INK);
    for (let i = 0; i < n; i++) s += rect(x + i * (bw + gap), y + beam + 24, bw, h - beam * 1.6 - 48, i === hit ? BLUE : INK);
    return s;
  },
};

// ---------- D. dot map ----------
const atlas = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "node_modules/world-atlas", f), "utf8"));
let MAP;
function map() {
  if (MAP) return MAP;
  const t110 = atlas("land-110m.json"), t50 = atlas("countries-50m.json");
  MAP = { land: feature(t110, t110.objects.land), countries: feature(t50, t50.objects.countries).features };
  return MAP;
}
function dotMap(a) {
  const LIT = HUES[a.section][2];
  const { land, countries } = map();
  const ids = a.regions.flatMap((c) => REGIONS[c]);
  const shapes = countries.filter((c) => ids.includes(c.id));
  // view: zoom on the lit area when it is compact, else the whole world. Bounds use each country's
  // largest polygon, so overseas territories (French Guiana, Reunion) do not widen the view.
  const main = shapes.map((f) => {
    if (f.geometry.type !== "MultiPolygon") return f;
    const polys = f.geometry.coordinates.map((c) => ({ type: "Polygon", coordinates: c }));
    return { type: "Feature", geometry: polys.sort((p, q) => geoArea(q) - geoArea(p))[0] };
  });
  let [[w0, s0], [e0, n0]] = geoBounds({ type: "FeatureCollection", features: main });
  const span = e0 - w0;
  const art = { x: 560, y: 0, w: 1040, h: H };
  let view;
  if (span > 0 && span < 60 && n0 - s0 < 50) {
    const cx = (w0 + e0) / 2, cy = (s0 + n0) / 2, vw = Math.max(span * 2.6, 48), vh = (vw * art.h) / art.w;
    view = { lon0: cx - vw / 2, lat0: cy + vh / 2, vw, vh };
  } else view = { lon0: -180, lat0: 82, vw: 360, vh: 138, world: true };
  const pitch = view.world ? 6.3 : 13;
  const cols = Math.floor((view.world ? 1040 : art.w) / pitch), step = view.vw / cols, rows = Math.floor(view.vh / step);
  const ox = view.world ? 520 : art.x, oy = view.world ? 220 : art.y + (art.h - rows * pitch) / 2;
  let s = "", litCount = 0;
  const hit = new Set();
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    let lon = view.lon0 + (i + 0.5) * step;
    if (lon > 180) lon -= 360;
    if (lon < -180) lon += 360;
    const pt = [lon, view.lat0 - (j + 0.5) * step];
    if (!geoContains(land, pt)) continue;
    const f = shapes.find((f) => geoContains(f, pt)), on = !!f;
    if (on) { litCount++; hit.add(f.id); }
    s += circ(ox + i * pitch, oy + j * pitch, view.world ? (on ? 2.6 : 2) : on ? 4.4 : 3.2, on ? LIT : "#2A3C66");
  }
  // a region with no dot at this pitch (Singapore, Hong Kong): a dot and a ring at each of its countries' centroids
  for (const code of a.regions) {
    const fs_ = shapes.filter((f) => REGIONS[code].includes(f.id));
    if (fs_.some((f) => hit.has(f.id))) continue;
    for (const f of fs_) {
      const [lon, lat] = geoCentroid(f);
      const px = ox + ((lon - view.lon0) / step) * pitch, py = oy + ((view.lat0 - lat) / step) * pitch;
      s += circ(px, py, view.world ? 3.4 : 6, LIT) + `<circle cx="${n1(px)}" cy="${n1(py)}" r="${view.world ? 12 : 22}" fill="none" stroke="${LIT}" stroke-width="2"/>`;
    }
  }
  if (!litCount && !shapes.length) throw new Error(`${a.slug}: cover_regions matched no country`);
  return s;
}

// ---------- page ----------
const logo = (bars, accent, text) => `<div class="logo" style="color:${text}"><svg width="30" height="30" viewBox="0 0 24 24"><rect x="3" y="12" width="4.5" height="9" rx="1" fill="${bars}"/><rect x="9.75" y="8" width="4.5" height="13" rx="1" fill="${bars}"/><rect x="16.5" y="3" width="4.5" height="18" rx="1" fill="${accent}"/></svg>BeVerified</div>`;
function html(a) {
  const [num, sec] = SECTIONS[a.section];
  const base_css = `@font-face{font-family:Geist;src:url('${FONT}') format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden;font-family:Geist,sans-serif;-webkit-font-smoothing:antialiased}
.logo{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:600;letter-spacing:-0.03em}
.label{position:absolute;left:80px;width:620px;font-size:92px;font-weight:600;letter-spacing:-0.045em;line-height:0.98}`;
  if (a.regions.length) {
    return `<!doctype html><html><head><meta charset="utf-8"><style>${base_css}</style></head><body style="background:${INK}">
<svg style="position:absolute;inset:0" width="${W}" height="${H}">${dotMap(a)}</svg>
<div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,23,48,.96) 0%,rgba(11,23,48,.85) 34%,rgba(11,23,48,0) 52%)"></div>
<div style="position:absolute;left:80px;right:80px;top:64px;display:flex;justify-content:space-between;align-items:center">${logo(WHITE, HUES[a.section][2], WHITE)}<div style="font-size:24px;font-weight:500;color:#DCE3F5"><span style="color:${HUES[a.section][2]};font-weight:600">${num}</span>&nbsp;&nbsp;${sec}</div></div>
<div class="label" style="bottom:80px;color:${WHITE}">${esc(a.label)}</div>
</body></html>`;
  }
  const r = rng(a.slug);
  const [deep, base] = HUES[a.section];
  let motif = MOTIFS[a.motif](r, 780, 170, 740, 640).split(WHITE).join("__HOLE__").split(BLUE).join(WHITE).split("__HOLE__").join(base);
  if (a.section === "recap") motif = motif.split(INK).join(HUES.recap[2]);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${base_css}</style></head><body style="background:linear-gradient(120deg,${deep} 0%,${deep} 35%,${base} 100%) fixed"><style>html{background:${base}}</style>
<div style="position:absolute;left:80px;right:80px;top:64px;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid rgba(255,255,255,.55);padding-bottom:22px">${logo(WHITE, HUES[a.section][2], WHITE)}<div style="font-size:24px;font-weight:500;color:${WHITE}"><span style="color:${HUES[a.section][2]};font-weight:600">${num}</span>&nbsp;&nbsp;${sec}</div></div>
<svg style="position:absolute;inset:0" width="${W}" height="${H}"><defs><clipPath id="k"><rect x="780" y="170" width="740" height="650"/></clipPath></defs><g clip-path="url(#k)">${motif}</g></svg>
<div class="label" style="bottom:80px;color:${WHITE}">${esc(a.label)}</div>
</body></html>`;
}

// ---------- render ----------
function chrome() {
  const c = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"].filter(Boolean);
  const found = c.find((p) => fs.existsSync(p));
  if (!found) throw new Error("covers: Chrome not found, set CHROME_PATH");
  return found;
}

const list = articles();
fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "covers-"));
const bin = chrome();
const run = promisify(execFile);
const todo = list.filter((a) => force || only || !fs.existsSync(path.join(OUT, `${a.slug}.png`)));
async function render(a) {
  const page = path.join(tmp, `${a.slug}.html`);
  fs.writeFileSync(page, html(a));
  await run(bin, [...(process.getuid?.() === 0 ? ["--no-sandbox"] : []), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=1", `--window-size=${W},${H}`, `--user-data-dir=${path.join(tmp, "p-" + a.slug)}`,
    `--screenshot=${path.join(OUT, `${a.slug}.png`)}`, "--virtual-time-budget=2000", pathToFileURL(page).href]);
}
// a few Chrome processes at a time (html gets the ground colour too, so a short viewport never shows white)
const queue = [...todo];
await Promise.all(Array.from({ length: Math.min(3, queue.length) }, async () => { while (queue.length) await render(queue.shift()); }));
const done = todo.length;
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`covers: ${done} rendered, ${list.length} articles`);
