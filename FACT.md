# Fact check: fed-economic-projections

Claim (README "What stands out"): As of the September 2021 SEP, 9 of the 18 participants put the end-2022 federal funds rate at 0.125% and none above 0.625%; the median was 0.3%. In the December 2022 SEP all 19 participants put the end-2022 rate at 4.375% (median 4.4%). In December 2020 the median projection for 2021 PCE inflation was 1.8% (highest 2.3%); in December 2021 the median estimate for 2021 was 5.3%.

Also in README: 76 releases, 1,460 rows in projections.csv, 1,581 rows in dot-plot.csv.

Recompute (run in the dataset root):

```sh
node -e 'const fs=require("fs");const rd=f=>fs.readFileSync(f,"utf8").trim().split("\n").slice(1).map(l=>l.split(","));const P=rd("data/projections.csv"),D=rd("data/dot-plot.csv");const p=(d,v,y)=>P.find(r=>r[0]==d&&r[1]==v&&r[2]==y);const dots=(d,y)=>D.filter(r=>r[0]==d&&r[1]==y).map(r=>r[2]+"x"+r[3]).join(" ");const tot=(d,y)=>D.filter(r=>r[0]==d&&r[1]==y).reduce((a,r)=>a+ +r[3],0);console.log({sep2021_09_ffr2022_median:p("2021-09-22","federal_funds_rate","2022")[3],sep2021_09_dots2022:dots("2021-09-22","2022"),sep2021_09_n:tot("2021-09-22","2022"),sep2022_12_ffr2022_median:p("2022-12-14","federal_funds_rate","2022")[3],sep2022_12_dots2022:dots("2022-12-14","2022"),sep2022_12_n:tot("2022-12-14","2022"),sep2020_12_pce2021:p("2020-12-16","pce_inflation","2021").slice(3,8).join(" "),sep2021_12_pce2021:p("2021-12-15","pce_inflation","2021").slice(3,8).join(" "),releases:new Set(P.map(r=>r[0])).size,projection_rows:P.length,dot_rows:D.length})'
```

Output:

```
{
  sep2021_09_ffr2022_median: '0.3',
  sep2021_09_dots2022: '0.625x3 0.375x6 0.125x9',
  sep2021_09_n: 18,
  sep2022_12_ffr2022_median: '4.4',
  sep2022_12_dots2022: '4.375x19',
  sep2022_12_n: 19,
  sep2020_12_pce2021: '1.8 1.7 1.9 1.2 2.3',
  sep2021_12_pce2021: '5.3 5.3 5.4 5.3 5.5',
  releases: 76,
  projection_rows: 1460,
  dot_rows: 1581
}
```

Columns of the pce strings: median, central_tendency_low, central_tendency_high, range_low, range_high.

Things to check against the archived pages: `archive/projtabl/fomcprojtabl20210922.htm` (Table 1 federal funds rate 2022 median 0.3; Figure 2 table, 2022 column: 3 at 0.625, 6 at 0.375, 9 at 0.125), `archive/projtabl/fomcprojtabl20221214.htm` (Figure 2, 2022 column: 19 at 4.375), `archive/projtabl/fomcprojtabl20201216.htm` and `archive/projtabl/fomcprojtabl20211215.htm` (Table 1 PCE inflation 2021). The 0 to 0.25% target range is sourced to the Board's 16 December 2008 FOMC statement, https://www.federalreserve.gov/newsevents/pressreleases/monetary20081216b.htm (the CSVs cannot establish historical policy settings). Licence quote: https://www.federalreserve.gov/disclaimer.htm, section "Copyright/trademark".
