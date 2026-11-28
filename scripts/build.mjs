// Build data/*.csv from the pages in archive/ (deterministic; no network).
//   node scripts/build.mjs        (no dependencies; Node 18+)
//
// data/projections.csv  Table 1 of every Summary of Economic Projections (SEP):
//                       median (from Sept 2015), central tendency and range,
//                       by variable and projection year / longer run. Source:
//                       the SEP addendum to the minutes (fomcminutes<date>ep.htm)
//                       to September 2020, then the projection materials.
// data/dot-plot.csv     The "dot plot" (Figure 2): number of participants at
//                       each federal funds rate level, by year / longer run.
//                       Source: the accessible projection materials
//                       (fomcprojtabl<date>.htm), January 2012 on.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ARCHIVE = join(ROOT, "archive");
const { sep_dates: DATES } = JSON.parse(readFileSync(join(ARCHIVE, "sources.json"), "utf8"));

function readPage(path) {
  const buf = readFileSync(path);
  const utf8 = buf.toString("utf8");
  return utf8.includes("�") ? buf.toString("latin1") : utf8;
}

const ENT = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', ndash: "–", mdash: "—", minus: "−", frac14: "1/4", frac12: "1/2", frac34: "3/4" };
function text(html) {
  return html
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z0-9]+);/gi, (m, e) => ENT[e.toLowerCase()] ?? m)
    .replace(/[\s ]+/g, " ")
    .trim();
}

// Parse an HTML table into a grid of cell texts, expanding colspan/rowspan.
function grid(tableHtml) {
  const rows = [];
  const pending = {}; // col -> {text, left}
  for (const tr of tableHtml.match(/<tr[\s\S]*?(?=<tr|<\/table)/gi) ?? []) {
    const row = [];
    let col = 0;
    const fill = () => {
      while (pending[col]?.left > 0) { row[col] = pending[col].text; pending[col].left--; col++; }
    };
    for (const m of tr.matchAll(/<t([hd])\b([^>]*)>([\s\S]*?)(?=<t[hd]\b|<\/tr|$)/gi)) {
      fill();
      const attrs = m[2];
      const cs = +(attrs.match(/colspan\s*=\s*"?(\d+)/i)?.[1] ?? 1);
      const rs = +(attrs.match(/rowspan\s*=\s*"?(\d+)/i)?.[1] ?? 1);
      const t = text(m[3].replace(/<\/t[hd]>[\s\S]*$/i, ""));
      for (let k = 0; k < cs; k++) {
        row[col] = t;
        if (rs > 1) pending[col] = { text: t, left: rs - 1 };
        col++;
      }
    }
    fill();
    rows.push({ cells: row, th: /<th\b/i.test(tr) && !/<td\b/i.test(tr) });
  }
  return rows;
}

function tableAfter(html, re, from = 0) {
  const sub = html.slice(from);
  const m = sub.match(re);
  if (!m) return null;
  const start = from + m.index;
  const lower = html.toLowerCase();
  // The heading may be the table's own caption (table opened just before it).
  const back = lower.lastIndexOf("<table", start);
  const inside = back >= 0 && lower.lastIndexOf("</table>", start) < back;
  const t0 = inside ? back : lower.indexOf("<table", start);
  if (t0 < 0) return null;
  const t1 = lower.indexOf("</table>", t0);
  return { html: html.slice(t0, t1 + 8), start, end: t1 + 8 };
}

const VARIABLES = [
  [/^change in real gdp|^real gdp|^growth of real gdp/i, "real_gdp_growth"],
  [/^unemployment rate/i, "unemployment_rate"],
  [/^core pce inflation/i, "core_pce_inflation"],
  [/^pce inflation/i, "pce_inflation"],
  [/^federal funds rate/i, "federal_funds_rate"],
];
const variableOf = (label) => VARIABLES.find(([re]) => re.test(label))?.[1];
const periodOf = (h) => (/longer/i.test(h) ? "longer_run" : /^(19|20)\d\d$/.test(h.trim()) ? h.trim() : null);
const statOf = (h) => (/median/i.test(h) ? "median" : /central/i.test(h) ? "central_tendency" : /range/i.test(h) ? "range" : null);

function num(s) {
  const t = s.replace(/[−–]/g, "-").trim().replace(/^(-?)\./, "$10.");
  if (!/^-?\d+(\.\d+)?$/.test(t)) throw new Error(`not a number: ${JSON.stringify(s)}`);
  return t;
}
// "2.4 to 2.5", "2.2–2.4", "-1.3 to -0.5", "−0.5–0.1", "2.0" (all equal)
function interval(s) {
  const t = s.replace(/[−]/g, "-").trim();
  const m = t.match(/^(-?\d*\.?\d+)\s*(?:to|–|-|—)\s*(-?\d*\.?\d+)$/);
  if (m) return [num(m[1]), num(m[2])];
  return [num(t), num(t)];
}
// A section row ("Central tendency" / "Range" spanning the year columns).
function sectionOf(cells) {
  const vals = cells.filter((c) => !isEmpty(c));
  const stats = new Set(vals.map(statOf));
  return vals.length && stats.size === 1 && !stats.has(null) && !vals.some(periodOf) ? [...stats][0] : null;
}
const isEmpty = (s) => s === undefined || s === "" || /^(n\/?\.?a\.?|—|-)$/i.test(s.trim());

const projections = [];
const dots = [];
const notes = [];

for (const d of DATES) {
  const sepDate = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}`;

  // ---- Table 1 from the minutes addendum
  const epPath = join(ARCHIVE, "minutes-sep", `fomcminutes${d}ep.htm`);
  const table1Source = existsSync(epPath) ? "minutes" : "projection-materials";
  const html = readPage(existsSync(epPath) ? epPath : join(ARCHIVE, "projtabl", `fomcprojtabl${d}.htm`));
  const t = tableAfter(html, /Table 1[.:]\s*Economic projections/i);
  if (!t) throw new Error(`${d}: Table 1 not found`);
  const rows = grid(t.html);
  // Header: rows before the first row whose first cell is a variable or section label.
  let colStat = [], colPeriod = [];
  let bodyStart = 0;
  for (let i = 0; i < rows.length; i++) {
    const c = rows[i].cells;
    const first = c[0] ?? "";
    if (variableOf(first) || sectionOf(c)) { bodyStart = i; break; }
    c.forEach((h, j) => {
      if (j === 0 || !h) return;
      if (statOf(h)) colStat[j] = statOf(h);
      if (periodOf(h)) colPeriod[j] = periodOf(h);
    });
  }
  let sectionStat = null;
  const seen = new Set();
  for (const { cells } of rows.slice(bodyStart)) {
    const label = cells[0] ?? "";
    const sec = sectionOf(cells);
    if (sec) { sectionStat = sec; continue; }
    if (/^memo/i.test(label)) continue;
    const v = variableOf(label);
    if (!v) continue; // earlier-projection rows ("June projection") and notes
    for (let j = 1; j < cells.length; j++) {
      const stat = colStat[j] ?? sectionStat;
      const period = colPeriod[j];
      if (!stat || !period || isEmpty(cells[j])) continue;
      const key = `${v}|${period}`;
      const rec = projections.find((r) => r.sep_date === sepDate && r.variable === v && r.period === period)
        ?? (projections.push({ sep_date: sepDate, variable: v, period, source: table1Source, median: "", central_tendency_low: "", central_tendency_high: "", range_low: "", range_high: "" }), projections.at(-1));
      if (stat === "median") rec.median = num(cells[j]);
      else {
        const [lo, hi] = interval(cells[j]);
        if (rec[`${stat}_low`] !== "") throw new Error(`${d}: duplicate ${key} ${stat}`);
        rec[`${stat}_low`] = lo;
        rec[`${stat}_high`] = hi;
      }
      seen.add(key);
    }
  }
  if (seen.size === 0) throw new Error(`${d}: no Table 1 values parsed`);

  // ---- Dot plot from the accessible projection materials
  if (d >= "20120101") {
    const p = readPage(join(ARCHIVE, "projtabl", `fomcprojtabl${d}.htm`));
    const f2 = p.search(/Figure 2\./i);
    const f3 = p.search(/Figure 3\.?/i);
    if (f2 < 0) throw new Error(`${d}: Figure 2 not found`);
    // The rate table is the one in Figure 2 whose first column holds rates.
    let best = null;
    for (let from = f2; ; ) {
      const tb = tableAfter(p, /<table/i, from);
      if (!tb || (f3 > 0 && tb.start > f3)) break;
      const g = grid(tb.html);
      const rateRows = g.filter((r) => /^[−-]?\d+\.\d+$/.test(r.cells[0] ?? ""));
      if (!best || rateRows.length > best.rateRows.length) best = { g, rateRows };
      from = tb.end;
    }
    if (!best || best.rateRows.length < 5) throw new Error(`${d}: dot-plot table not found`);
    const header = best.g.find((r) => r.cells.some((c) => periodOf(c ?? "")));
    const periods = header.cells.map((c) => periodOf(c ?? ""));
    let n = 0;
    for (const { cells } of best.rateRows) {
      for (let j = 1; j < cells.length; j++) {
        if (!periods[j] || isEmpty(cells[j])) continue;
        if (!/^\d+$/.test(cells[j])) throw new Error(`${d}: bad count ${cells[j]}`);
        dots.push({ sep_date: sepDate, period: periods[j], rate: Number(num(cells[0])).toFixed(3), participants: cells[j] });
        n += +cells[j];
      }
    }
    notes.push(`${d}: ${n} dots`);
  }
}

// Order: date, variable (fixed order), period.
const VORDER = ["real_gdp_growth", "unemployment_rate", "pce_inflation", "core_pce_inflation", "federal_funds_rate"];
const pkey = (p) => (p === "longer_run" ? "9999" : p);
projections.sort((a, b) => a.sep_date.localeCompare(b.sep_date) || VORDER.indexOf(a.variable) - VORDER.indexOf(b.variable) || pkey(a.period).localeCompare(pkey(b.period)));
dots.sort((a, b) => a.sep_date.localeCompare(b.sep_date) || pkey(a.period).localeCompare(pkey(b.period)) || Number(b.rate) - Number(a.rate));

function csv(path, rows, cols) {
  writeFileSync(join(ROOT, path), [cols.join(","), ...rows.map((r) => cols.map((c) => r[c]).join(","))].join("\n") + "\n");
  console.log(`${path}: ${rows.length} rows`);
}
csv("data/projections.csv", projections, ["sep_date", "variable", "period", "median", "central_tendency_low", "central_tendency_high", "range_low", "range_high", "source"]);
csv("data/dot-plot.csv", dots, ["sep_date", "period", "rate", "participants"]);
if (process.argv.includes("--verbose")) console.log(notes.join("\n"));
