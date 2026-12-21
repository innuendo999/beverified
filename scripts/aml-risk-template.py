#!/usr/bin/env python3
"""Builds src/assets/files/aml-risk-assessment-template.xlsx from src/_data/amlRiskAssessment.yml.
Run after changing the data file, then recalculate (LibreOffice) so previewers show the formula results."""
import yaml, pathlib
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule

root = pathlib.Path(__file__).resolve().parent.parent
d = yaml.safe_load((root / "src/_data/amlRiskAssessment.yml").read_text())
F = lambda **k: Font(name="Arial", size=k.pop("size", 10), **k)
NAVY, EDIT = PatternFill("solid", fgColor="0B1730"), PatternFill("solid", fgColor="EEF3FC")
LINE = Border(bottom=Side(style="thin", color="D5DCE8"))
WRAP = Alignment(wrap_text=True, vertical="top")
wb = Workbook()

def sheet(name, widths):
    ws = wb.create_sheet(name)
    ws.sheet_view.showGridLines = False
    for i, w in enumerate(widths): ws.column_dimensions["ABCDEFGHIJ"[i]].width = w
    ws.page_setup.orientation, ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = "landscape", 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    return ws

def put(ws, ref, v, font=None, fill=None):
    c = ws[ref]; c.value = v; c.font = font or F(); c.alignment = WRAP
    if fill: c.fill = fill
    return c

wb.remove(wb.active)
ws = sheet("How to use", [100])
for i, t in enumerate(["AML risk assessment template", f"BeVerified, beverified.org/guide/aml-risk-assessment/. Sources checked on {d['checked']:%-d %B %Y}. Not legal advice.", None,
    "1. Fill in Business overview: what you sell, to whom, where and how.",
    "2. In Risk assessment, replace each line with a risk from your own business. Edit the pale blue cells. Risk left is worked out for you.",
    "3. Write a next step, an owner and a date for every line where the risk left is High.",
    "4. Record who approved the assessment and the next review date in Sign-off.", None,
    "How Risk left works: strong controls lower the risk by one level. Partial or weak controls leave it where it was.",
    "The three levels are our simplification. The EU and US guidance we read sets no fixed scale, so change it if your method differs, and write down why.",
    "Worked example shows a made-up firm with made-up figures."], 1):
    put(ws, f"A{i}", t, F(size=16, bold=True) if i == 1 else F())
ws = sheet("Business overview", [38, 70])
put(ws, "A1", "Business overview", F(size=14, bold=True))
for i, t in enumerate(["Legal entity and licences", "Products and services, with volume and value for the last 12 months", "Customer types and numbers", "Countries where customers live and where money goes", "How customers join: online, in person, through partners", "What is outsourced, and to whom", "Changes planned in the next 12 months", "Data period used in this assessment"], 3):
    put(ws, f"A{i}", t, F(bold=True)).border = LINE; put(ws, f"B{i}", None, F(), EDIT).border = LINE; ws.row_dimensions[i].height = 42

HEAD = ["Area", "Risk", "Evidence", "Risk before controls", "Controls in place", "Control rating", "Risk left", "Next step", "Owner", "Due date"]
def table(ws, title, rows, blanks):
    put(ws, "A1", title, F(size=14, bold=True))
    for k, h in enumerate(HEAD): put(ws, f"{'ABCDEFGHIJ'[k]}3", h, F(bold=True, color="FFFFFF"), NAVY)
    last = 3 + len(rows) + blanks
    for r in range(4, last + 1):
        row = rows[r - 4] if r - 4 < len(rows) else [None] * 10
        for k in range(10):
            c = put(ws, f"{'ABCDEFGHIJ'[k]}{r}", row[k], F(), None if k == 6 else EDIT); c.border = LINE
        ws[f"G{r}"] = f'=IF(OR(D{r}="",F{r}=""),"",IF(F{r}="Strong",IF(D{r}="High","Medium","Low"),D{r}))'
        ws[f"G{r}"].font = F(bold=True); ws[f"J{r}"].number_format = "d mmm yyyy"; ws.row_dimensions[r].height = 58
    for col, vals in (("D", d["levels"]), ("F", d["controls"])):
        dv = DataValidation(type="list", formula1=f'"{",".join(vals)}"', allow_blank=True); ws.add_data_validation(dv); dv.add(f"{col}4:{col}{last}")
    ws.conditional_formatting.add(f"G4:G{last}", CellIsRule(operator="equal", formula=['"High"'], font=Font(color="FFFFFF", bold=True), fill=PatternFill("solid", fgColor="0B1220")))
    ws.freeze_panes = "C4"; ws.print_title_rows = "3:3"
W = [18, 36, 36, 13, 34, 13, 11, 34, 16, 13]
table(sheet("Risk assessment", W), "Risk assessment", [[r["area"], r["risk"], r["evidence"]] + [None] * 7 for r in d["template"]], 13)
table(sheet("Worked example", W), "Worked example: " + d["example"]["firm"][0].lower() + d["example"]["firm"][1:] + " (made up)",
      [[r["area"], r["risk"], r["evidence"], r["inherent"], r["why"], r["control"], None, r["action"], None, None] for r in d["example"]["rows"]], 0)
ws = wb["Worked example"]; ws.delete_cols(9, 2)
ws = sheet("Sign-off", [38, 50])
put(ws, "A1", "Sign-off", F(size=14, bold=True))
for i, t in enumerate(["Drawn up by (name, role)", "Approved by (name, role or body)", "Approval date", "Next yearly review date", "Events that trigger an earlier update", "What changed since the last version"], 3):
    put(ws, f"A{i}", t, F(bold=True)).border = LINE; c = put(ws, f"B{i}", None, F(), EDIT); c.border = LINE; ws.row_dimensions[i].height = 32
    if "date" in t: c.number_format = "d mmm yyyy"
out = root / "src/assets/files/aml-risk-assessment-template.xlsx"
for s in wb.worksheets[1:]: s["A1"].alignment = Alignment(wrap_text=False, vertical="center"); s.row_dimensions[1].height = 24
wb.properties.creator, wb.properties.title = "BeVerified", "AML risk assessment template"
wb.save(out); print(out)
