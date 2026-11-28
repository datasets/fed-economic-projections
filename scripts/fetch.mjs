// Download the Federal Reserve Board pages this dataset is built from into
// archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// 1. Index pages: the FOMC meeting calendar (2021 on) and the historical
//    materials pages for 2007-2020. Every Summary of Economic Projections (SEP)
//    date is read from these: projection-materials links (fomcprojtabl*) on the
//    calendar, and SEP compilation/key links (FOMC<date>SEP*) on the historical
//    pages.
// 2. For each SEP date:
//    - fomcminutes<date>ep.htm: the SEP as published with the minutes
//      (Table 1, October 2007 to September 2020);
//    - fomcprojtabl<date>.htm: the accessible projection materials released on
//      the meeting day (January 2012 on), which carry the "dot plot" table
//      and, from December 2020, Table 1.
// 3. The Board's website policy page (licence terms).
//
// Already-downloaded files are kept (delete a file to fetch it again). Requests
// are spaced out and identified.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const BASE = "https://www.federalreserve.gov";
const HEADERS = { "User-Agent": "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)" };
const DELAY_MS = 1500;
// Frozen snapshot: SEPs up to and including this date.
export const LAST_SEP = "20260916";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sources = [];

async function get(url, file, { optional = false } = {}) {
  const path = join(ARCHIVE, file);
  mkdirSync(dirname(path), { recursive: true });
  if (!existsSync(path)) {
    await sleep(DELAY_MS);
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) {
      if (optional && res.status === 404) { console.log(`${file}  404 (skipped)`); return null; }
      throw new Error(`${url}: HTTP ${res.status}`);
    }
    writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  }
  const buf = readFileSync(path);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  sources.push({ file, url, bytes: buf.length, sha256 });
  console.log(`${file}  ${buf.length} bytes`);
  return buf.toString("latin1");
}

await get(`${BASE}/disclaimer.htm`, "pages/disclaimer.htm");

const dates = new Set();
const cal = await get(`${BASE}/monetarypolicy/fomccalendars.htm`, "index/fomccalendars.htm");
for (const m of cal.matchAll(/fomcprojtabl?e?(\d{8})\.(?:htm|pdf)/g)) dates.add(m[1]);
for (let y = 2007; y <= 2020; y++) {
  const h = await get(`${BASE}/monetarypolicy/fomchistorical${y}.htm`, `index/fomchistorical${y}.htm`);
  for (const m of h.matchAll(/FOMC(\d{8})SEP(?:compilation|key|material)/g)) dates.add(m[1]);
}
const list = [...dates].filter((d) => d <= LAST_SEP).sort();
console.log(`${list.length} SEP dates, ${list[0]} to ${list.at(-1)}`);

const linkMap = {};
for (const d of list) {
  // The SEP addendum to the minutes exists up to September 2020; from
  // December 2020 the full SEP (with Table 1) is in the projection materials.
  const ep = await get(`${BASE}/monetarypolicy/fomcminutes${d}ep.htm`, `minutes-sep/fomcminutes${d}ep.htm`, { optional: true });
  if (!ep && d < "20201201") throw new Error(`${d}: SEP addendum missing`);
  if (d >= "20120101") {
    // The accessible page's file name does not always carry the meeting date
    // (December 2012 is fomcprojtabl20121217.htm; March 2022 is
    // fomcprojtable20220316.htm), so take the link from the calendar (2021 on)
    // or from that meeting's press conference page (2012-2020).
    const linkRe = /\/monetarypolicy\/(fomcprojtabl?e?\d{8}\.htm)/;
    let src = d >= "20210101" ? cal.match(new RegExp(`/monetarypolicy/(fomcprojtabl?e?${d}\\.htm)`)) : null;
    if (!src) {
      const pc = await get(`${BASE}/monetarypolicy/fomcpresconf${d}.htm`, `index/presconf/fomcpresconf${d}.htm`);
      src = pc.match(linkRe);
    }
    if (!src) throw new Error(`${d}: no projection-materials link found`);
    await get(`${BASE}/monetarypolicy/${src[1]}`, `projtabl/fomcprojtabl${d}.htm`);
    linkMap[d] = src[1];
  }
}

writeFileSync(
  join(ARCHIVE, "sources.json"),
  JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), last_sep: LAST_SEP, sep_dates: list, projection_pages: linkMap, files: sources }, null, 2) + "\n",
);
