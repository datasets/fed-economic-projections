As late as September 2021, the Fed's policymakers expected interest rates to stay near zero through 2022; by the end of 2022 they were above 4%. Every set of economic projections the US Federal Reserve has published since 2007, for growth, unemployment, inflation and interest rates, with the dot plots.

## Coverage and sources

What the Federal Reserve's policymakers expected for the US economy and interest rates, from every Summary of Economic Projections (SEP) published by the Federal Open Market Committee (FOMC): 76 releases, from October 2007 to September 2026. For each release it gives the median, central tendency and range of the participants' projections for real GDP growth, the unemployment rate, PCE inflation, core PCE inflation and the federal funds rate, for each projection year and the longer run, plus the "dot plot" (how many participants put the funds rate at each level). Economic projections and rate levels are percentages; participants are counts. Source: the Board of Governors of the Federal Reserve System.

This is a frozen snapshot, taken on 2026-11-28, of every SEP up to and including 16 September 2026. The next SEP is due on 9 December 2026 and is not included.

## What stands out

As of the September 2021 SEP, half of the Fed's policymakers projected an appropriate end-2022 federal funds rate midpoint of 0.125%: 9 of the 18 participants chose that level (the middle of a 0 to 0.25% range, the target range set in the Board's [16 December 2008 FOMC statement](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081216b.htm)), and none put it above 0.625%. The median was 0.3%. Fifteen months later, in the December 2022 SEP, all 19 participants put the end-2022 rate at 4.375%. Inflation projections also rose sharply: in December 2020 the median participant expected PCE inflation of 1.8% in 2021, and the highest projection was 2.3%; by December 2021 their own estimate for 2021 was 5.3%.

Projections are conditional: each participant projects the economy under what they judge to be appropriate policy, not what they expect the Committee to do. A projection that changes is not necessarily a forecast error, but large revisions like these show how quickly the outlook can move.

## Data

### data/projections.csv

Table 1 of each SEP: one row per release, variable and period (1,460 rows).

- `sep_date`: the last day of the FOMC meeting the projections were made for.
- `variable`: `real_gdp_growth`, `unemployment_rate`, `pce_inflation`, `core_pce_inflation` or `federal_funds_rate`.
- `period`: the projection year (such as `2026`) or `longer_run`.
- `median`: the middle projection (the average of the two middle ones when the number is even). Published from September 2015 only.
- `central_tendency_low`, `central_tendency_high`: the range of projections after dropping the three highest and three lowest.
- `range_low`, `range_high`: the lowest and highest projection of any participant.
- `source`: `minutes` or `projection-materials`, the page the row was read from (see below).

Definitions, as given in the Board's notes to Table 1: GDP growth and both inflation measures are percent changes from the fourth quarter of the previous year to the fourth quarter of the year shown. The unemployment rate is the average civilian rate in the fourth quarter. The federal funds rate is the midpoint of the appropriate target range (or the appropriate target level) at the end of the year. The longer-run value is the rate each variable would be expected to converge to under appropriate policy and with no further shocks.

### data/dot-plot.csv

Figure 2 of each SEP from January 2012: one row per release, period and funds-rate level that at least one participant chose (1,581 rows).

- `sep_date`, `period`: as above.
- `rate`: the funds-rate level, percent (three decimals: midpoints such as 4.375).
- `participants`: how many participants chose it.

Summing `participants` over a release and period gives the number of participants who submitted a projection for that period (usually 16 to 19).

## Coverage and caveats

- **What changed over time.** The first SEPs (October 2007 to October 2008) cover the current year and two or three subsequent years and have no longer-run projections; longer-run projections start in January 2009. Medians and the federal funds rate in Table 1 start in September 2015. Before that, the funds-rate path is only in the dot plot (from January 2012); there is no funds-rate projection at all before 2012. The median, central tendency and range for the funds rate before September 2015 are not filled in from the dots, but can be computed from `dot-plot.csv`.
- **Dot plot rounding.** From January 2012 to June 2014 the Board's chart shows each year-end target rounded to the nearest quarter point (0.25, 0.50 and so on); from September 2014 it shows the midpoint of the target range or the target level, rounded to the nearest eighth (0.125, 0.375 and so on). In September 2015 there was one negative projection (-0.125%) in each of 2015 and 2016.
- **Earlier projections are left out.** Each published Table 1 repeats the previous SEP's numbers ("June projection" and so on) for comparison. Those repeat rows are dropped here; each projection appears once, under the release it was made for.
- **No March 2020 SEP.** The scheduled March 2020 meeting was brought forward to an unscheduled meeting on 15 March, and no projections were submitted (the Board's own charts note "March 2020 when no projections were submitted"), so 2020 has three releases.
- **Release timing.** Until January 2011 the SEP was first published with the minutes, about three weeks after the meeting. From April 2011 the projection table was released on the meeting day, with the Chair's press conference, and the full SEP followed with the minutes. `sep_date` is always the meeting date, not the publication date.
- **Two source pages, same table.** For October 2007 to September 2020, Table 1 is read from the SEP addendum to the FOMC minutes. From December 2020 the Board no longer publishes the SEP as a separate minutes page, so Table 1 is read from the projection materials released on the meeting day. The dot plot is always read from the projection materials. The numbers in both pages are the Board's own; nothing is recalculated.
- **No outcomes.** The dataset does not include what actually happened (realised GDP growth, unemployment, inflation and funds rate). The December SEP's projection for the current year is close to the outcome but is still a projection, made before the fourth-quarter data are in, and the data are revised later.
- **Participants vary.** The number of participants changes with vacancies on the Board and at the Reserve Banks; some participants do not submit longer-run or final-year projections.

## Source and licence

Source: Board of Governors of the Federal Reserve System, Summary of Economic Projections. Projection materials (accessible versions), linked from the FOMC meeting calendars, https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm, and the SEP addendum to the FOMC minutes, linked from the historical materials pages, https://www.federalreserve.gov/monetarypolicy/fomc_historical.htm. Every page used, with its address and checksum, is listed in `archive/PROVENANCE.md`; `scripts/fetch.mjs` downloads them and `scripts/build.mjs` rebuilds the CSVs from them.

Licence: public domain. The Board's website policy (https://www.federalreserve.gov/disclaimer.htm) says: "Unless otherwise indicated, information on Board's website is in the public domain and may be copied and distributed without permission. Please cite to the Board as the source of the information." Please cite: Board of Governors of the Federal Reserve System, Summary of Economic Projections. This dataset is a reformatting of the Board's tables and is not an official Board product.
