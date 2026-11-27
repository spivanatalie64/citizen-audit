# Case 1: Health Care Authority -- CHIP reporting
## Source inventory and retrieved figures

Assembled: November 20, 2026. Public sources only. Nothing was filed, sent, or published in the making of this inventory.

**How to read this file.** Section A holds figures actually retrieved from a primary source that was opened, each with its URL. Section B holds figures and claims that appear in press reporting or in a legislative staff email quoted by the press; they are recorded because they define the public timeline, but they are **not** primary data and are not treated as verified. Section C lists what could not be retrieved. The final section states what reconciliation arithmetic the retrieved record supports today, what it does not, and what document would close each remaining gap.

**A note on "reported."** The federal expenditure figures in Section A2 come from the CMS-21 Financial Management Reports (FMR) and MACPAC's Exhibit 33, both of which are drawn from the Medicaid and CHIP Budget Expenditure System (MBES). MBES is a living system: the published reports are snapshots of the data **as it stood on the report creation date**, after any corrections the state had made by then. They show what Washington's CHIP reporting says *now*. They do not preserve what Washington's reports said *when first filed*. That distinction is the center of this case, and it is why the core reconciliation cannot yet be computed (see final section).

---

## Downloads inventory (all in `downloads/`)

| File | Source | Contents |
|---|---|---|
| `macpac-ex34-2020-2022.pdf`, `macpac-ex34-2021-2023.pdf`, `macpac-ex34-2022-2024.pdf`, `macpac-ex34-2023-2025.pdf` (+ `.xlsx` of the 2023--2025 edition) | MACPAC MACStats, Exhibit 34 | Federal CHIP allotments by state and FFY, four editions (Dec 2021, Dec 2022, Dec 2023, Dec 2024 / Feb 2026 update) |
| `macpac-ex33-fy2020.pdf`, `macpac-ex33-fy2022.pdf`, `macpac-ex33-fy2023.pdf`, `macpac-ex33-fy2024.pdf` (+ `.xlsx` FY2024) | MACPAC MACStats, Exhibit 33 | CHIP spending by state (MBES), FFY2020, 2022, 2023, 2024 |
| `macstats-dec2022.pdf` | MACPAC MACStats Data Book, December 2022 | Full book; Exhibit 33 FFY2021 Washington row extracted from p. 90 |
| `taggs-wa-chip-fy2020.html` ... `taggs-wa-chip-fy2027.html` | HHS TAGGS (Tracking Accountability in Government Grants System) | Award detail pages for Washington CHIP awards 2005WA5021 through 2705WA5021 |
| `taggs-wa-actions.txt` | Derived from the TAGGS pages above | Extracted action dates, types, amounts, and issue-year subtotals per award |
| `cms21-expend2020.zip` ... `cms21-expend2024.zip`, extracted under `cms21/` | Medicaid.gov, CMS-21 Annual CHIP Expenditures Reports | "CHIP FMR Net Expenditures" workbooks (XLSX + PDF) per FFY, with a sheet per state |
| `cms21-wa-extract.txt` | Derived from the CMS-21 workbooks | Washington sheets (MCHIP, MCHIP 20%, CHIP) extracted as text |
| `cms21-annual-page.html` | Medicaid.gov | The CMS-21 annual reports index page, as retrieved |
| `court-decl-wawd-2-25-cv-00127-doc14.pdf` | U.S. District Court, W.D. Wash., Case 2:25-cv-00127-JCC, Document 14, filed 01/21/2025 (via archive.org) | Declaration including a table of SFY2025 **forecasted** HCA physical-health expenditures, with a CHIP (Children) line |

---

## Section A -- Primary figures retrieved

### A1. Washington's federal CHIP allotments, FFY2020--FFY2027

Two primary sources, which agree where both exist:

- **MACPAC Exhibit 34, "Federal CHIP Allotments"** (MACPAC analysis of MBES data). Index of all exhibits: https://www.macpac.gov/publication/macstats-compiled/ -- Exhibit 34 (FYs 2020--2022 edition): https://www.macpac.gov/wp-content/uploads/2022/10/EXHIBIT-34.-Federal-CHIP-Allotments-FYs-2020–2022-millions.pdf
- **HHS TAGGS award records.** Washington's CHIP grant awards are numbered `<FFY>05WA5021`, Assistance Listing 93.767, grantee of record "Social and Health Services, Washington State Department of" (DSHS), Olympia, WA. Award detail URL pattern (each award retrieved individually): `https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=2005WA5021&arg_ProgOfficeCode=227` (substitute the award number). TAGGS records each award action (NEW / SUPPLEMENT) with a date and exact dollar amount; CHIP awards carry a two-year period of performance.

| FFY | MACPAC Exhibit 34 (millions) | TAGGS award total (exact) | Notes |
|---|---|---|---|
| 2020 | $251.2M | **$251,249,534** | Single NEW action, 10/1/2019. Sources agree. |
| 2021 | $247.6M (Dec 2021 ed.) / $247.7M (Dec 2022 ed.) | **$247,704,817** | NEW $112,402,763 (10/1/2020) + supplement $135,235,996 (1/13/2021) + supplement $66,058 (2/3/2022). The two MACPAC editions differ by rounding/vintage. |
| 2022 | $262.5M (Dec 2022 ed.) / $263.5M (Dec 2023 and Dec 2024 eds.) | **$263,497,047** | NEW $262,382,482 (10/1/2021) + supplements $69,991 (4/21/2022) and $1,044,574 (3/3/2023). The later MACPAC editions reflect the March 2023 supplement; the Dec 2022 edition predates it. |
| 2023 | $250.7M (Dec 2023 ed.) / $250.2M (Dec 2024 and Feb 2026 eds.) | not fully retrievable (see gaps) | The TAGGS page for award 2305WA5021, as retrieved, lists only a NEW action of $38,006,913 (4/21/2023) and an offsetting -$38,006,913 in a later issue year -- plainly not the full action history for a ~$250M award. FFY2023 also had two statutory semi-annual allotments, which complicates the award record. The MACPAC figure is the usable primary number; the edition-to-edition change ($250.7M to $250.2M) is unexplained in the exhibits themselves. |
| 2024 | $263.8M (Dec 2024 ed.) / $263.6M (Feb 2026 ed.) | **$263,590,840** net | NEW $263,599,200 (1/1/2024) + supplements +$705,393 (9/6/2024) and -$507,260 (5/9/2024) = issue-FY2024 subtotal $263,797,333; then a -$206,493 supplement (1/15/2025) brings the net to $263,590,840 -- which is what the Feb 2026 MACPAC edition shows. |
| 2025 | $135.5M (Feb 2026 ed.) | **$135,543,946** | Single listed action dated 1/1/2025 for award 2505WA5021. Sources agree. **This is the first reduced allotment in the primary record.** |
| 2026 | not published (Feb 2026 MACPAC edition ends at FY2025) | **$143,360,177** | NEW action, 10/6/2025, award 2605WA5021. |
| 2027 | not published | **$132,985,207** | NEW action, 10/1/2026, award 2705WA5021. This is presumably the "about $133 million" figure in current press/staff discussion. |

**Timing finding (from primary data alone):** the allotment did **not** fall in FFY2024. FFY2024's allotment was $263.6M -- in line with prior years. The drop first appears in the **FFY2025** allotment ($135.5M), followed by $143.4M (FFY2026) and $133.0M (FFY2027). Any account that dates the funding cut itself to FFY2024 is, on this record, describing the January 2024 *notice* of a coming reduction, not a reduction that had yet taken effect in the award amounts.

### A2. What Washington reported to CMS: CHIP expenditures, FFY2020--FFY2024

Source: **CMS-21 Annual CHIP Expenditures Reports** (Medicaid Financial Management Report -- Net CHIP Expenditures), published by CMS at https://www.medicaid.gov/medicaid/data-systems/macbis/macbis-financial-medicaid-budget-expenditure-system-mbes/quarterly-chip-expenditures-report-cms-21/cms-21-annual-chip-expenditures-reports -- files at `https://www.medicaid.gov/medicaid/data-and-systems/downloads/fmr-chip-expend<YYYY>.zip`. Each workbook has three Washington sheets: "MCHIP" (Medicaid-expansion CHIP), "MCHIP 20%" (federal-share adjustment lines; total computable is $0 by construction), and "CHIP" (separate CHIP, including administration). Cross-checked against **MACPAC Exhibit 33** (Exhibit 33 FY2020: https://www.macpac.gov/wp-content/uploads/2015/01/EXHIBIT-33.-CHIP-Spending-by-State-FY-2020-millions.pdf ; other years in `downloads/`): the two sources agree to rounding in every year, as expected -- both are MBES.

Washington totals (exact dollars, summed across the three sheets):

| FFY | Total computable | Federal share | State share | Report created |
|---|---|---|---|---|
| 2020 | $208,889,629 | $234,122,685 | **-$25,233,056** | Sep 21, 2021 |
| 2021 | $280,213,451 | $179,993,465 | $100,219,986 | Jul 19, 2022 |
| 2022 | $240,330,349 | $224,832,463 | $15,497,886 | Aug 11, 2023 |
| 2023 | $219,179,772 | $148,237,182 | $70,942,590 | May 29, 2024 |
| 2024 | $200,894,675 | $128,809,923 | $72,084,752 | May 21, 2025 |

Component detail (total computable; federal / state):

| FFY | Medicaid-expansion CHIP (MCHIP) | Separate CHIP incl. admin | Sec. 2105(g) federal adjustment (MCHIP 20% sheet) |
|---|---|---|---|
| 2020 | $16,122,940 (13,852,903 / 2,270,037) | $192,766,689 (148,406,390 / 44,360,299) | +$71,863,392 federal |
| 2021 | $37,871,011 (30,614,924 / 7,256,087) | $242,342,440 (152,858,299 / 89,484,141) | -$3,479,758 federal |
| 2022 | $28,114,705 (19,492,302 / 8,622,403) | $212,215,644 (144,291,519 / 67,924,125) | +$61,048,642 federal |
| 2023 | $16,334,707 (11,291,484 / 5,043,223) | $202,845,065 (139,213,189 / 63,631,876) | -$2,267,491 federal |
| 2024 | $15,642,986 (10,264,943 / 5,378,043) | $185,251,689 (120,849,830 / 64,401,859) | -$2,304,850 federal |

Notes on this series:

- The negative FFY2020 **state** share is real in the source: MACPAC's Exhibit 33 footnote lists Washington among the states shown with negative state CHIP spending for FY2020, a product of the large positive Sec. 2105(g) federal adjustment that year.
- Exhibit 33 breaks out administration separately (WA: $5.0M FFY2020; $7.6M FFY2021; $7.8M FFY2022; $5.7M FFY2023; $8.9M FFY2024); the CMS-21 "CHIP" sheet total above includes it.
- FFY2025: no CMS-21 annual report and no Exhibit 33 yet published as of November 20, 2026 (the Medicaid.gov index lists reports through 2024; a 2025 file request returns the site's not-found page). See gaps.
- **Critical caveat:** these are the *current* MBES figures. HCA has acknowledged (Section B) that it underreported CHIP spending for 2020--2025. If corrections have already been posted into MBES, these snapshots include them silently; if they have not, these snapshots still carry the error. The public files do not say which. The originally-filed figures are not in any public source retrieved.

### A3. What Washington spent: state-side figures

Retrieved, but thin:

- **SFY2025 forecast (not actuals).** Declaration filed January 21, 2025 in Case 2:25-cv-00127-JCC (W.D. Wash.), Document 14, table "FY 2025 HCA PH Forecasted Expenditures ($s in Thousands)": **CHIP (Children) -- federal $105,594K / state $55,974K / total $161,569K.** Scope limits stated in the document itself: state fiscal year 2025, **forecasted**, and physical-health services only (the behavioral-health side of HCA's programs is excluded). URL: https://archive.org/download/gov.uscourts.wawd.343943/gov.uscourts.wawd.343943.14.0.pdf (local copy in `downloads/`).
- **Located but not yet retrieved in usable form:** OFM's Medical Assistance Expenditure Forecast (produced each February and October; workgroup includes OFM, HCA, and legislative fiscal staff) is the state's own expenditure series for medical assistance and is the natural state-side source for CHIP actuals by SFY: https://ofm.wa.gov/data-research/health-care/medical-assistance-expenditure-forecast/ . No CHIP-specific actuals table was extracted from it in this pass. Washington's fiscal data portal (fiscal.wa.gov) likewise publishes agency expenditure data, but CHIP is not a standalone line in the public reports located; HCA expenditure data is compiled from AFRS accounting codes (see the JLARC review of HCA's budget structure, https://leg.wa.gov/jlarc/reports/2021/HCA/f_3/default.html , which documents that HCA uses combinations of codes to compile data for state and federal reporting).

**Bottom line for Section 3 of the assignment:** apart from the SFY2025 forecast above, no state-published CHIP expenditure actuals by state fiscal year were retrieved. This is a genuine gap, listed in Section C.

---

## Section B -- Press and staff figures (NOT independently retrieved as primary data)

Original reporting: **Axios Seattle** (Melissa Santos), "Scoop: Accounting error could cost Washington state $654M, staff says," November 10, 2026 -- article existence confirmed via the author's Muck Rack page (https://muckrack.com/melissasantos1/articles); the Axios page itself was not retrieved in this pass. **The Center Square**'s version was retrieved in full via syndication: https://www.brushwoodmedianetwork.com/washington/news-washington/watch-washington-senate-staff-estimates-654m-health-care-authority-error/ (also syndicated by Omak Chronicle and Nisqually Valley News). The direct thecentersquare.com URL was not retrieved.

Timeline and figures as reported there:

1. **January 2024** -- CMS alerted HCA that it had been drawing down too much federal money based on reported expenditures, and that yearly federal funding would be reduced by roughly $100M ongoing. (Source for this: a nonpartisan Senate staff email, below, as paraphrased by The Center Square. The CMS letter/email itself is not public in any source retrieved.)
2. **The staff email, dated October 28, 2026** (obtained by The Center Square): total impact estimated at **$654M through the four-year outlook / through FY2031**, composed of roughly **$100M to be reimbursed for prior years** plus **a little over $100M per year ongoing** through FY2031. The email paraphrases the federal position as: the feds had been awarding roughly **$250M/yr** and Washington "haven't been spending up to that level."
3. **The staff claim about spending:** Washington's actual CHIP spending was **not** reduced -- taxpayers still footing roughly $250M/yr -- but HCA "failed to properly account for what was being spent." (This is a claim in the staff email as reported; no state expenditure series retrieved in Section A3 confirms or refutes the ~$250M/yr actual-spending figure.)
4. **The non-notification:** HCA did not forward the January 2024 alert; the Legislature and the Governor's budget office continued to assume roughly $250M/yr in federal CHIP funding until nonpartisan staff surfaced the issue "about a month" before November 6, 2026 (Sen. Chris Gildon, R-Puyallup, ranking member, Senate Ways & Means, in an interview with The Center Square published November 6, 2026).
5. **HCA's admission:** HCA acknowledged to Axios (spokesperson Katie Pope, by email) that HCA **underreported CHIP spending to the federal government from 2020 to 2025**.
6. **HCA/OFM counter-figure:** HCA (Katie Pope, on record to both Axios and The Center Square) states the $654M assertion is "inaccurate"; HCA and OFM estimate a potential **$54M shortfall in federal CHIP funding for state fiscal year 2027** if the CMS allocation is not corrected, that HCA is working with CMS to correct the allotment, and that "there may be little or no impact" in future years. Pope also stated the staff memo "has a number of errors," beginning with its assumptions about the federal award.

None of the figures in items 1--6 -- $654M, ~$100M reimbursement, ~$100M/yr ongoing, ~$250M/yr actual spending, $54M SFY2027 -- could be recomputed from the primary sources in Section A. They are recorded here as the claims to be tested, not as findings.

---

## Section C -- Gaps (explicitly not retrieved)

1. **Originally-filed CMS-21 reports, FFY2020--FFY2025.** The quarterly CMS-21 submissions as Washington first filed them -- the documents that would show the underreporting directly -- are not published. Public FMR/MBES products are current snapshots only.
2. **The January 2024 CMS communication** to HCA (letter or email) notifying it of the over-draw / coming reduction. Not public in any retrieved source.
3. **FFY2025 reported expenditures.** CMS-21 annual report for FFY2025 not yet published; MACPAC Exhibit 33 for FY2025 not yet published.
4. **FFY2023 TAGGS action history.** The award page as retrieved is incomplete (see A1); the FFY2023 allotment currently rests on MACPAC alone.
5. **State-side CHIP actuals by state fiscal year** (AFRS-based), any year. Only an SFY2025 *forecast* for the physical-health side was retrieved (A3).
6. **Any CMS determination on repayment** -- whether the federal government has issued a disallowance, deferral, or repayment demand for prior-year CHIP draws. No such document was found in public sources.
7. **HCA's corrected figures.** HCA says it is working with CMS to correct the allotment; no corrected expenditure series has been published by HCA or OFM that was retrieved in this pass.
8. **The October 28, 2026 staff email itself.** Known only through The Center Square's quotations/paraphrase; the email is a legislative record, not a published document.

---

## Reconciliation: what can and cannot be computed today

### Can be computed from the retrieved record

- **The full allotment series, FFY2020--FFY2027** (A1), from two independent primary sources that agree: MACPAC Exhibit 34 and HHS TAGGS. Including the finding that the reduction first lands in the FFY2025 award, not FFY2024.
- **Allotment vs. federal share actually claimed, by year** (A1 vs. A2). Example: in FFY2022 Washington claimed $224.8M federal against a $263.5M allotment; in FFY2024, $128.8M federal claimed against a $263.6M allotment. The pattern the staff email describes -- federal awards running well ahead of reported federal draws -- is visible in the current public data.
- **The current reported expenditure series, FFY2020--FFY2024** (A2), in exact dollars, cross-validated between CMS-21 FMR workbooks and MACPAC Exhibit 33.
- **Consistency checks on the press figures:** the "~$133 million today" figure matches the FFY2027 allotment in TAGGS ($132,985,207). The "~$250M/yr" historical award figure matches the FFY2020--FFY2024 allotments ($247.7M--$263.6M).

### Cannot be computed yet

- **The size of the underreporting, by year.** Requires (reported-as-first-filed) minus (actual). Neither term is public: the as-filed CMS-21s are not published (gap 1), and no state actuals series was retrieved (gap 5). The current MBES snapshot cannot substitute for the as-filed figures, because it may already contain corrections.
- **Whether ~$100M is owed back to the federal government.** No CMS determination document is public (gap 6); the $100M exists only as a staff estimate reported by the press.
- **The $654M total.** It is a projection built on the staff email's assumptions (repayment + reduced allotments held flat through FY2031). Its inputs are not public, and one input is already in tension with primary data: TAGGS shows the FFY2026 allotment *rising* to $143.4M rather than staying at the reduced level. The HCA/OFM $54M SFY2027 figure is likewise not recomputable from public data.
- **When the state knew, internally.** The notification timeline (Jan 2024 CMS flag; Oct 2026 surfacing) currently rests entirely on the staff email as quoted by the press and on HCA's public statements.

### Documents that would close each gap

- **PRA request to HCA** for: (1) Washington's CMS-21 quarterly expenditure reports as originally submitted for FFY2020--FFY2025, plus all amended/corrected submissions; (2) the January 2024 CMS communication(s) regarding CHIP allotments/drawdowns, and HCA's responses; (3) HCA's internal reconciliation or workpapers quantifying the 2020--2025 underreporting. Closes gaps 1, 2, 7 and makes the underreporting computable year by year.
- **PRA request to OFM** for records showing when OFM and the Governor's budget office were notified of the CMS flag and the reduced allotments. Closes the notification-timeline question.
- **PRA request to the Senate Ways & Means Committee / Senate fiscal staff** (or request via a member) for the October 28, 2026 staff email and its underlying calculation. Closes gap 8 and makes the $654M auditable.
- **FOIA to CMS** for the January 2024 notification and any disallowance/deferral determinations on Washington CHIP awards 2005WA5021--2705WA5021. Closes gaps 2 and 6 from the federal side.
- **OFM Medical Assistance Expenditure Forecast workbooks** (February and October editions, 2024--2026) and/or HCA's AFRS-based CHIP expenditure reports by state fiscal year. Closes gap 5 -- the "what Washington actually spent" leg, independent of federal reporting.
- **Time alone** closes gap 3: CMS-21 FFY2025 annual report and MACPAC Exhibit 33 FY2025, when published.

---

## Senate-side record, pulled from public postings

Added November 20, 2026. Purpose: assemble the Senate side of this case from the places the Legislature and the fiscal agencies actually post material, instead of relying on the Senate Public Records center to pull it together. Method: targeted searches of leg.wa.gov, app.leg.wa.gov committee schedules, tvw.org, fiscal.wa.gov, ofm.wa.gov, and hca.wa.gov, plus the open web, for any posted copy, excerpt, or derivative of the October 28, 2026 Senate Ways & Means nonpartisan staff analysis and its figures ($654M total through FY2031; ~$100M prior-years; a little over $100M/yr ongoing).

**Headline finding: the staff email's math is not publicly posted anywhere reachable.** No legislative, fiscal-agency, or executive-branch posting located in this hunt contains the October 28, 2026 staff email, its calculation, or any staff workpaper behind the $654M figure. The only public trace of the email is press quotation and paraphrase. Every figure attributed to "Senate staff" in public traces back to two news organizations that were given or shown the email -- Axios Seattle and The Center Square -- and to on-record interviews with two senators. The absence is itself recorded here as a finding: as of November 20, 2026, a member of the public cannot check the $654M arithmetic from any document the Legislature has posted.

### What was found, item by item

1. **The Center Square article (the email's only public window), syndicated copy downloaded.**
   URL: https://www.brushwoodmedianetwork.com/washington/news-washington/watch-washington-senate-staff-estimates-654m-health-care-authority-error/ (local copy: `downloads/senate-centersquare-brushwood.html`; also syndicated by Omak Chronicle and Nisqually Valley News; the direct thecentersquare.com URL was again not retrieved).
   What it is: Carleen Johnson, The Center Square, reporting on the staff email the outlet obtained, with a November 6, 2026 interview with Sen. Chris Gildon (R-Puyallup), ranking member, Senate Ways & Means.
   Figures it contains (all attributed to the staff email or to Gildon): $654M total through the four-year outlook / through FY2031; ~$100M to be reimbursed for prior years; a little over $100M/yr ongoing through FY2031; ~$100M/yr reduction in federal funding per the January 2024 CMS alert; ~$250M/yr in historical federal awards and in assumed funding; HCA/OFM counter-figure of $54M SFY2027; HCA's statement that "the memo from legislative staff that you reference has a number of errors," beginning with its assumptions about the federal award. One verbatim quote from the email itself: the federal position rendered as "Ok, all these years we've been awarding you $250 million a year for this program and you haven't been spending up to that level, we're going to reduce your grant."
   What it does not contain: the email itself, any table, or any year-by-year calculation.

2. **Axios Seattle, "Scoop: Accounting error could cost Washington state $654M, staff says" (Melissa Santos, November 10, 2026) -- existence and key points confirmed, full text not retrieved.**
   Confirmed via the author's Muck Rack index: https://muckrack.com/melissasantos1/articles (article indexed under the headline above). The Muck Rack excerpt confirms: HCA spokesperson Katie Pope's emailed admission that HCA underreported CHIP spending to the federal government from 2020 to 2025. Secondary reporting on the Axios piece adds one Senate-side figure not in The Center Square's account: Senate Ways & Means Chair June Robinson (D-Everett) told Axios lawmakers might need to allocate approximately **$100M in the upcoming two-year budget** to address the issue, and characterized the $654M as a rough estimate of potential obligations over several years, not an immediate bill. The Axios page itself and its Muck Rack redirect were access-blocked (403) in this hunt; no local copy.

3. **Post Millennial version (via newshangover.com mirror), downloaded.**
   URL: https://newshangover.com/conservative/25394-years-of-chip-accounting-errors-slash-washington-s-federal-funding-and-the-real-bill-may-just-be-coming-due (local copy: `downloads/senate-postmillennial-newshangover.html`).
   What it is: A derivative summary of the Axios and Center Square reporting. Figures: $654M through 2031; ~$100M prior-year repayments; allotment "fell from roughly $250 million annually to about $133 million"; Robinson's ~$100M upcoming-budget figure. It also records HCA's stated basis for disputing the staff math: that staff "used inappropriate comparisons and incorrectly assumed the reduced federal allocation would remain unchanged," and that federal allotments are recalculated annually. No new documents.

4. **Seattle Red, "Washington CHIP accounting error could cost state $654M" -- text visible via search index; page itself blocked to direct download (403), no local copy.**
   URL: https://seattlered.com/healthcare/washington-health-care-authority-chip-accounting-error-654-million
   Notable because it states the staff position in its sharpest form: "Senate staff estimate that the Centers for Medicare and Medicaid Services began reducing Washington's CHIP allotment in federal fiscal year 2024" and that the estimate "includes past federal overpayments, accounting adjustments and federal funding Washington could lose in the years ahead." The FFY2024 timing claim is the one the primary record in Section A1 contradicts (the award amounts first fall in FFY2025). Also notes HCA "hasn't provided its own estimate covering the same period."

5. **OFM news release on the November 2026 revenue forecast, downloaded -- an official posting that does NOT mention CHIP.**
   URL: https://ofm.wa.gov/news-publications/november-forecast-shows-little-change-in-state-revenue-projections/ (local copy: `downloads/ofm-nov2026-forecast-release.html`).
   What it is: OFM's release on the ERFC November 16, 2026 forecast (2025--27 revenue $76.45B, +$195M vs. September; FY2028 flagged as the hard year). It contains no mention of CHIP, HCA, or the allotment reduction. Recorded because the Governor's November 16, 2026 statement on the same forecast (https://governor.wa.gov/news/2026/governor-ferguson-statement-november-revenue-forecast) likewise discusses the ~$4B FY2028 shortfall and "massive cuts to health care" federally without mentioning the CHIP reporting error -- i.e., as of mid-November 2026 the executive branch's own posted budget materials do not carry the Senate staff figure at all.

### Where else was looked, and what was (not) there

- **Senate Ways & Means committee page, leg.wa.gov** (https://leg.wa.gov/about-the-legislature/committees/senate/wm): no posted materials on CHIP; the page showed no upcoming meetings (interim). Committee agendas/documents system (app.leg.wa.gov/committeeschedules): no Ways & Means agenda on CHIP or HCA located for October--November 2026.
- **TVW (tvw.org):** no Senate Ways & Means hearing on CHIP/HCA in November 2026; the committee's indexed events are session hearings. (A Joint Legislative-Executive Committee on Budget Transparency and Fiscal Sustainability meeting is scheduled November 23, 2026 -- after this hunt; not yet a record.)
- **fiscal.wa.gov:** site search for CHIP allotment material returns only prior budget documents (and the unrelated housing "CHIP" program); no posting of the staff estimate or any CHIP allotment analysis.
- **OFM (ofm.wa.gov):** the Medical Assistance Expenditure Forecast page (https://ofm.wa.gov/data-research/health-care/medical-assistance-expenditure-forecast/) describes the forecast (produced each February and October by a workgroup including Senate and House fiscal analysts) but the retrieved page lists no October 2026 forecast document with CHIP figures; no OFM posting referencing the staff estimate was located.
- **HCA (hca.wa.gov):** no news release or posted statement on the CHIP underreporting located on hca.wa.gov; HCA's position exists publicly only as emailed statements to reporters (Katie Pope), quoted in the press items above.
- **Senator-side postings:** no news release from Sen. Gildon, the Senate Republican Caucus, Sen. Robinson, or the Senate Democratic Caucus on this subject was located; both senators' positions are public only through the Axios and Center Square interviews.
- **ERFC (November 16, 2026 forecast):** a revenue forecast; federal CHIP allotments are not Near General Fund revenue and do not appear in it. The "$654M through the four-year outlook" framing borrows the outlook's time window, but no ERFC or OFM outlook document located carries the figure.

### Bottom line for the Senate side

The public, posted record of the Senate staff analysis consists of: one obtained email that no public body has posted; two news articles quoting and paraphrasing it (items 1--2); on-record senator interviews inside those articles (Gildon: "$650 million blunder," ~$100M needed next session even on the narrowest reading; Robinson: ~$100M in the upcoming biennial budget, $654M a "rough estimate"); and derivative coverage (items 3--4). The calculation itself -- the only thing that would let anyone verify $100M + ~$100M/yr = $654M against the allotments in Section A1 -- exists, as far as this hunt can determine, only in the email and whatever workpapers sit behind it, neither of which is posted anywhere. That is why gap 8 in Section C stands, and why the documents-that-would-close-it list still names the staff email and its underlying calculation.

---

## The record through OFM and other state postings

Added November 20, 2026. Purpose: test the correction that the record underneath the October 28, 2026 Senate staff email IS posted by the state, scattered through the Office of Financial Management (OFM) and other state postings, and pull together whatever is actually there. Method: OFM's Medical Assistance Expenditure Forecast (MAEF) page and its complete Wayback Machine file inventory; OFM's public Agency Budget Requests (ABR) API, full HCA decision-package lists for four budget sessions; Caseload Forecast Council (CFC) SCHIP monitoring files and the November 2026 forecast summary and narratives; the 2026 Legislative Budget Notes; OFM and Governor's-office November 2026 forecast postings; TVW and legislative committee-schedule searches for any hearing or briefing on the CHIP reporting issue. Figures below come only from documents actually opened and downloaded in this hunt or the earlier hunts in this file.

**Headline finding: the correction is half right. The caseload leg of the record is posted and complete. The expenditure leg -- the actual MAEF forecast documents with CHIP dollar lines -- is produced twice a year and has never been posted.** OFM publishes the forecast's charter, its flow chart, and its process description. It does not publish the forecast. No OFM, HCA, ERFC, or Governor's-office posting located in this hunt mentions the CHIP allotment reduction, the underreporting, a repayment, or any figure near $100M/yr or $654M.

### 1. The MAEF documents: they exist, OFM does not post them (target 1)

- **OFM's Medical Assistance Expenditure Forecast page.** URL: https://ofm.wa.gov/data-research/health-care/medical-assistance-expenditure-forecast/ (Wayback snapshot of June 17, 2026 saved as `downloads/ofm-maef-page-wayback-20260617.html`; the live ofm.wa.gov site returns HTTP 403 to automated fetchers, which is itself recorded as a wall below). What the page says, in OFM's words: the forecast "helps the state estimate medical services provided through Medicaid (Apple Health)"; its inputs are Caseload Forecast Council data and OFM's official accounting system (AFRS); it "is used by both the governor and the Legislature to inform the budget for Health Care Authority"; "The forecast is produced in February and October each year." The producing body is the Medical Assistance Expenditure Forecast Workgroup (OFM, HCA, Senate and House fiscal analysts, Office of the State Actuary as needed), coordinated by OFM's Forecasting and Research Division.
- **What the page links: exactly two documents.** (a) The forecast flow chart: https://ofm.wa.gov/wp-content/uploads/sites/default/files/public/dataresearch/healthcare/medicalassistance/expenditure_forecast_flow_chart.pdf (b) The MAEFW charter project summary: https://ofm.wa.gov/wp-content/uploads/sites/default/files/public/dataresearch/healthcare/medicalassistance/MAEFW_charter_project_summary.pdf. No February or October forecast document, workbook, or expenditure table is linked, for any year.
- **The complete file inventory confirms it.** A Wayback Machine CDX inventory of OFM's medicalassistance uploads directory (both the current /wp-content/uploads/ path and the pre-migration /sites/default/files/ path) contains exactly three files, ever: the flow chart PDF, the charter project summary PDF, and a charter PNG. No forecast document was ever posted in that directory.
- **Corroboration that the documents exist but circulate privately:** HCA's own 2027-29 budget request (item 2 below) describes its caseload appropriations as placeholders "going to be finalized in the October medical assistance caseload forecast" -- the forecast is a real, dated work product that budget writers use; it simply is not published.
- **Precise statement of the wall:** the February and October MAEF editions for 2024, 2025, and 2026 exist as workgroup documents. They are not publicly downloadable from OFM or anywhere else located. OFM posts the forecast's governance (charter, flow chart, membership) and none of its numbers. Gap 5 in Section C therefore cannot be closed from state postings; the MAEF workbooks remain a public-records-request item (already in the OFM request draft).

### 2. OFM's Agency Budget Requests system: every HCA package checked, none is about CHIP (target 3)

OFM posts agency budget requests through a public API at abr.ofm.wa.gov. The full decision-package lists were pulled for four sessions and filtered to agency 107 (HCA): 2025-27 original (4,394 packages statewide, 122 HCA), 2026 supplemental (2,128 / 81), 2027 supplemental (974 / 37), 2027-29 original (3,352 / 94). No HCA package in any session concerns CHIP, Title XXI, allotments, or the reporting error. The closest items:

- **"93-Mandatory Caseload Adjustments," HCA 2027-29 request** (decision package key 92019; summary PDF downloaded as `downloads/abr-hca-2027-29-mandatory-caseload-adjustments.pdf`; URL: https://abr.ofm.wa.gov/api/public/decision-package/summary/92019). A $0 placeholder in both fiscal years: HCA "submits a placeholder request for the 2027-2029 biennial to align budget appropriations to accommodate the projected Apple Health caseload levels that are going to be finalized in the October medical assistance caseload forecast." It contains no CHIP line and no figures at all -- the numbers were, by design, to come from the (unpublished) October 2026 MAEF.
- **"ZS-Restore Program Integrity Savings"** appears in all four sessions (keys 77937, 82748, 92015, 92025). As recorded in Section A3, these packages restate the February 2026 MAEF; they are about program-integrity savings assumptions, not CHIP.
- The standard attachment **"Federal Funding Estimates, State Match and Additional Reporting Requirements"** is present for HCA in every session (attachment IDs 32042, 36013, 40561, 40677). It is a routine federal-funds reporting form filed by all agencies, not a CHIP document.
- HCA's 2027-29 request does carry HR1 (federal reconciliation law) packages -- caseload impacts, work requirements, rural transformation -- showing the agency did request money for known federal changes in the same cycle. The CHIP allotment loss has no package.

### 3. Caseload Forecast Council: the SCHIP caseload record is posted and complete (target 2)

- **CFC SCHIP monitoring files** (page: https://cfc.wa.gov/medical-services/adult-caretakers-children/state-childrens-health-insurance-program; local copies `downloads/cfc-schip-monitoring.xlsx` and `downloads/cfc-schip-monitoring.pdf`). Monthly SCHIP caseload: actuals plus the February 2026, June 2026, and November 2026 forecast vintages, running through June 2029. Data source stated in the document: HCA ProviderOne. Key figures extracted from the workbook: actual caseload January 2024: 49,366; July 2024: 50,216; January 2025: 58,302; July 2025: 58,141; January 2026: 62,892 actual against a February 2026 forecast of 64,796; July 2026: 60,756 actual; latest actual, August 2026: 61,416. The November 2026 current forecast in the monitoring PDF puts July 2026 at 60,249 (variance +507, +0.8% against actual) rising to 64,430 by January 2027. Definition on the page: SCHIP "provides medical services to children above 200% and below 300% of the Federal Poverty Level (FPL) who are not eligible for SSI."
- **What this leg proves:** SCHIP caseload grew roughly 24% between January 2024 (49,366) and August 2026 (61,416). The program kept enrolling and serving more children throughout the exact years of the underreporting. That is consistent with the staff email's claim that state spending continued at roughly the old level while federal reporting lagged -- but caseload is not dollars, and no state posting located converts this caseload into CHIP expenditures. The reporting failure is invisible in the caseload record because the caseload record was never the problem.
- **CFC November 2026 Forecast Summary and Narratives** (local copies `downloads/cfc-forecast-summary.pdf`, `downloads/cfc-forecast-narratives.pdf`): full-text search finds zero mentions of SCHIP or CHIP. SCHIP is tracked in CFC's monitoring reports only; it does not appear as a category in the adopted forecast summary the Governor's budget is built on. The Council adopted the November forecast on November 12, 2026.

### 4. Legislative Budget Notes: one caseload row, nothing else (targets 2-3)

- **2026 Legislative Budget Notes** (fiscal.wa.gov; URL: https://fiscal.wa.gov/statebudgets/2026proposals/Documents/co/2026LBNo.pdf; local copy `downloads/fiscal-2026-legislative-budget-notes.pdf`, ~20.8 MB). Full-text search of the entire document finds exactly one SCHIP mention: a row in an HCA caseload table reading "State Children's Health Insurance Program (SCHIP)" with values 55,587; 64,443; 67,443; 69,190; 68,043; 63,220; 49,327; 56,892; 55,941; 59,018 across the table's fiscal-year columns (the year headers did not survive the PDF's text layer, so the values are recorded without year attribution; the dip to 49,327 matches the SFY2024 monthly actuals in the CFC monitoring file). The HCA section otherwise contains standard budget items. There is no allotment, underreporting, reimbursement, or federal-funding-shortfall content anywhere in the document.

### 5. Any state posting mentioning the allotment cut, ~$100M/yr, or $654M (target 3): none found

- **OFM news release on the November 2026 forecast** (https://ofm.wa.gov/news-publications/november-forecast-shows-little-change-in-state-revenue-projections/; local copy `downloads/ofm-nov2026-forecast-release.html`): no mention of CHIP or HCA's reporting error (also recorded in the Senate-side section above).
- **Governor Ferguson's statement on the November revenue forecast, November 16, 2026** (https://governor.wa.gov/news/2026/governor-ferguson-statement-november-revenue-forecast): projects an approximately $4 billion shortfall in the first year of the next budget and cites "billions of dollars in federal cuts, including massive cuts to health care." It does not mention CHIP, the allotment reduction, or the reporting error.
- **ERFC November 16, 2026 forecast:** a revenue forecast (2025-27 revenue $76.45B; 2027-29 $82.5B). Federal CHIP allotments are not Near General Fund revenue and do not appear in it.
- OFM Director K.D. Chapman-See's November 16, 2026 memo directing agencies to find reductions of up to 15% is documented in press coverage; the memo itself was not located as a state posting in this hunt.
- Net result: as of November 20, 2026, the only dollar figure any state body has put on this matter in public remains HCA's ~$54M SFY2027 counter-figure, and it exists publicly only as quoted to reporters. No state posting carries the $654M, the ~$100M/yr ongoing figure, or the ~$100M prior-years figure.

### 6. Dating OFM's knowledge (target 4): no state posting does it

- Searches of TVW and the legislative committee-schedules system found no Senate Ways & Means or Health Care committee hearing, work session, or briefing on the CHIP reporting issue in 2024-2026, and no posted briefing document, timeline, or testimony from OFM, HCA, or ERFC addressing when the state knew. (The Joint Legislative-Executive Committee on Budget Transparency and Fiscal Sustainability meeting scheduled November 23, 2026 is after this hunt and is not yet a record.)
- The notification timeline therefore still rests entirely on the staff email as quoted by the press: CMS alerted HCA in January 2024; HCA did not forward the alert to budget writers or OFM; the Governor's budget office and the Legislature continued assuming roughly $250M/yr; nonpartisan Senate staff surfaced it in October 2026 (Sen. Gildon, November 6, 2026: budget writers "didn't know anything about it up until just like a month ago, when non-partisan staff brought it to our attention").
- One structural fact from the MAEF page is worth recording next to that timeline, labeled as structure and not as knowledge: Senate and House fiscal analysts are members of the MAEF workgroup, which met on the February and October forecast cycle throughout 2024-2026 with HCA and OFM staff, reviewing medical assistance financial data and federal percentages. Legislative fiscal staff had a standing seat at the expenditure-forecast table for the whole period. Nothing posted shows the CMS flag itself was ever brought to that table -- which is consistent with HCA's failure being precisely that it never told the room.

### 7. Reconstruction verdict: what the state postings add, and what still cannot be built

**Can now be reconstructed from public postings (state + federal combined):**
- The allotment leg, complete: federal award amounts FFY2020-FFY2027 (Section A1), including the timing correction (the cut first appears in the FFY2025 award) and the FFY2026 partial rebound to $143.4M.
- The caseload leg, complete: monthly SCHIP caseload actuals and three forecast vintages (this section, item 3), showing service volume growing ~24% from January 2024 to August 2026 -- the demand side never fell; only the federal reporting did.
- The process record: who produces the expenditure forecast, on what cycle, from what inputs, and the demonstrated fact that its outputs are never published (item 1).

**Still cannot be reconstructed from any posting:**
- The expenditure leg: actual CHIP dollars spent by state fiscal year, split federal/state. The MAEF workbooks that contain exactly this are produced every February and October and are not posted anywhere. Gap 5 stands, closable only by records request.
- The size of the underreporting by year (needs as-first-filed CMS-21s against actuals; neither side is posted). Gaps 1 and 2 stand.
- The $654M build-up, the ~$100M prior-years component, and the ~$100M/yr ongoing component: no state posting carries any of them; the arithmetic exists only in the unposted staff email and its workpapers. Gap 8 stands.
- The date OFM first knew: no state posting dates it. The timeline remains a press-quoted email plus one senator's on-record statement.

## 2026-11-23 -- HCA portal pushback + Case 1 intent (Natalie's words)
- HCA Public Disclosure (Emma Charles, Supervisor) replied 2026-11-23 07:13 PT to the Nov 21 PRR: confirmed receipt ("We have received your request"), asked her to resubmit via the new GovQA portal (hcawa.govqa.us) and to narrow the request.
- GovQA chain verified 2026-11-23: GovQA (formerly WebQA Inc.) -> acquired by Granicus Aug 26, 2021 -> Granicus owned by Vista Equity Partners (acquired Granicus 2016). Vista founder Robert F. Smith: Oct 2020 DOJ non-prosecution agreement, admitted offshore tax evasion 2000-2015 (Belize Excelsior Trust / Nevis Flash Holdings), $139M paid, $182M deduction claims abandoned; cooperated against Robert Brockman (Vista's seed backer; largest individual tax fraud case; died 2022; estate settled $750M Dec 2025).
- Natalie's reply SENT from her Gmail 2026-11-23 ~08:00 PT (thread reply, verified in Sent; copy at case1/hca-portal-decline-reply-2026-11-23.txt): declines the portal and Granicus/GovQA terms, holds the request as filed by email Nov 21, pins the RCW 42.56.520 five-business-day clock to Nov 21 receipt (Thanksgiving state holidays Nov 26-27 fall inside the window), declines to narrow substance, restates native-format + fee-notice terms.
- Her stated intent for Case 1 (2026-11-23, her words in substance): she genuinely thinks the CHIP underreporting was a mistake; she is not filing a lawsuit; she would only consider one if the records showed intentional fraud, which she says is easy to distinguish from an accident. Purpose: get the records, look at them, scan them in, publish them, and explain every detail to the "T."
- HCA replied 2026-11-23 08:11 PT (Emma Charles): "All public disclosure requests will be processed via GOVQA as that is HCA's process. Would you like us to create the request in the portal on your behalf, or would you like to withdraw your request? Please confirm how you would like to proceed." -- i.e., portal-or-withdraw ultimatum, nine minutes after her decline. Draft response prepared (not yet sent at time of logging): does not withdraw; treats "we'll create it on your behalf" as HCA's internal tracking only, no registration/login/terms acceptance by her, delivery by email; states that refusal to process unless portal is used is a denial under the Act and asks them to state it plainly in writing if that is their position.
- Second reply SENT from her Gmail 2026-11-23 ~08:19 PT (verified in Sent; copy at case1/hca-portal-decline-reply2-2026-11-23.txt): does not withdraw; portal entry on her behalf = HCA internal tracking only, no registration/login/terms by her, delivery by email in requested formats; refusal to process unless portal = denial requiring written exemption statement; escalation demand added at her direction ("If they can't help, escalate me"): escalate to HCA Public Records Officer, then Director's office; wants name/title of final decision-maker and the decision in writing over their name; correspondence to be published in the audit.
- ESCALATION SENT 2026-11-23 ~08:45 PT from her Gmail (approved on the card this time; verified in Sent; copy at case1/hca-escalation-pro-director-2026-11-23.txt). TO Zachariah Robinson, HCA Public Records Officer per RCW 42.56.580 (zach.robinson@hca.wa.gov; WSR 26-01-015, filed 2025-12-04; also SOS State Records Officer Directory 2025-12-10). CC Ryan Moran, HCA Director (Ryan.Moran@hca.wa.gov -- NOTE: Sue Birch left in 2025; Moran appointed by Gov. Ferguson, effective 2025-08-18) and PublicDisclosure@hca.wa.gov. Letter quotes Emma Charles's two messages verbatim, cites HCA's own public disclosure page (agency accepts requests by portal, secure voicemail, EMAIL, in-person, mail, or fax), includes at her direction her statement that as a transgender woman whose care/benefits run through DSHS and HCA she must vet companies in the chain given federal hostility to trans medical care, and asks for confirmation of processing as filed + the 42.56.520 response, or a written portal-only position over the PRO's/Director's name with statutory authority. Two earlier send attempts (08:41, 08:43) were declined at the approval card and did NOT go out.
- RESOLVED 2026-11-23 08:46 PT: Zachariah Robinson (JD, Records Officer, Division of Legal Services) replied ONE minute after the escalation landed: "Hi Natalie, I will get your request opened. Apologize for the inconvenience." Director Moran and Public Disclosure cc'd. The portal-or-withdraw position is overridden; the request will be opened/processed as filed by email. Still owed: the substantive RCW 42.56.520 response (production, or time estimate with basis, or denial with exemption log) within five business days of the Nov 21 receipt (~Dec 1 with the Nov 26-27 state holidays).

## 2026-11-23 ~11:07 AM PT -- HCA acknowledgment received
- HCA (via GovQA mailer hcawa@govqa.us; agency-side entry only, no account/terms accepted by Natalie) acknowledged the PRR and assigned request number **P000382-112326**.
- Acknowledgment states receipt date as **November 23, 2026** (Natalie's email was sent Nov 21; Robinson opened it Nov 23). Records requested restated accurately: CMS-21 as filed and as corrected FFY2020-FFY2025, the January 2024 CMS notification and HCA's records about it, and reconciliation workpapers.
- Letter is boilerplate: request forwarded to relevant departments to locate records and determine volume/costs; she will be contacted about availability/copies; "monitor progress" portal link is boilerplate -- delivery/updates also promised by email ("you'll receive an email when your request has been completed").
- PDF saved: case1/records/hca-acknowledgment-P000382-112326-2026-11-23.pdf
- Still owed: substantive RCW 42.56.520 response -- production, time estimate with basis, or denial with exemption log.

## 2026-11-23 11:21 AM PT -- HCA formal acknowledgment letter (signed Emma Charles)
- Second GovQA-mailed letter, signed **Emma Charles, Division of Legal Services** -- the same supervisor who issued the portal-or-withdraw ultimatum at 08:11, now signing the acknowledgment that processes the request as filed.
- The three items enumerated exactly as requested (CMS-21 as filed + as corrected FFY2020-FFY2025; Jan 2024 CMS notification + HCA's records about it; reconciliation workpapers). "If the item(s) listed above is not correct, please respond to this email."
- **HCA's RCW 42.56.520 time estimate: "We estimate that we will respond on or before January 15, 2027."** -- a ~7.5-week runway for a discrete set of filings. Noted for the record; challengeable if Natalie chooses.
- PDF saved: case1/records/hca-acknowledgment-letter-emma-charles-2026-11-23.pdf

## OFM PRR acknowledgment -- Nov 23, 2026
- OFM (Office of Financial Management) acknowledged the Nov 21 OFM request (when did the Governor's budget office learn of the CHIP underreporting + Medical Assistance Expenditure Forecast workbooks, Feb/Oct 2024-2026).
- GovQA reference F000315-112326. Public Records Officer: Tina Lymath, 360-870-8731, publicdiscloure@ofm.wa.gov (spelling as in their letter).
- Estimated production date: December 18, 2026 -- nearly a month ahead of HCA's Jan 15, 2027 estimate.
- Accepted as filed by email; no portal ultimatum. Letter dates receipt Nov 23 (request was emailed Nov 21; GovQA opened it Nov 23 -- same pattern as HCA).
- Fees: standard OFM schedule; they confirm they will notify of any fee and require payment/down payment before production, matching her ask to be told before charges.
- Copy: records/ofm-acknowledgment-F000315-112326-2026-11-23.pdf
- OFM follow-up (Nov 23, 2:27 PM, from publicdisclosure@ofm.wa.gov): "I have logged your request into our public records portal so you may see communication from there. Please be sure to check your messages." Agency-side internal logging only -- OFM accepted the request as filed, gave the Dec 18 estimate, and is communicating by email; no registration, login, or terms were demanded of Natalie, unlike HCA's initial portal-or-withdraw position. No action needed.
- Receipt-date corrections sent Nov 23 and verified in her Gmail Sent folder: to HCA/Charles (14:03, P000382-112326 thread) and to OFM/Lymath (14:25, F000315-112326 thread). Both requests stand as filed Nov 21, 2026.
- OFM confirmed the date fix (Nov 23, 2:30 PM, GovQA thread): "Thank you. I have updated the date for the 21st. I appreciate you pointing that out." F000315-112326 now carries the correct November 21 receipt date. Natalie also sent a thank-you to Lymath (14:31, verified in Sent) for processing the request as filed and the Dec 18 estimate.
