"""把 content/expansion-42.json 併入 content/sip-atlas.xlsx。只需執行一次。

python scripts/merge-expansion.py --dry-run   只檢查，不寫檔
python scripts/merge-expansion.py             寫入，並先備份原檔
"""
import argparse
import copy
import json
import shutil
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
MAIN = "54款製作清單"


def fail(message):
    sys.exit(f"停止，沒有寫入任何檔案：{message}")


def headers(sheet):
    return {cell.value: cell.column for cell in sheet[1] if cell.value}


def last_row(sheet):
    return max(r for r in range(1, sheet.max_row + 1) if sheet.cell(r, 1).value is not None)


def copy_style(target, source):
    for name in ("font", "fill", "border", "alignment", "protection"):
        setattr(target, name, copy.copy(getattr(source, name)))
    target.number_format = source.number_format


def append_rows(sheet, rows):
    start = last_row(sheet)
    for offset, values in enumerate(rows, 1):
        for column, value in enumerate(values, 1):
            cell = sheet.cell(start + offset, column, value)
            copy_style(cell, sheet.cell(start, column))
        sheet.row_dimensions[start + offset].height = sheet.row_dimensions[start].height
    if sheet.auto_filter.ref:
        sheet.auto_filter.ref = sheet.dimensions


def extend_validation(sheet, column, end):
    for rule in sheet.data_validations.dataValidation:
        for area in list(rule.sqref.ranges):
            if area.min_col == column == area.max_col and area.max_row < end:
                rule.add(f"{sheet.cell(area.max_row + 1, column).coordinate}:{sheet.cell(end, column).coordinate}")


def snapshot(book, new_ids):
    """記下所有既有內容，寫入後用來確認沒有被動到。"""
    content = {}
    for sheet in book:
        id_column = headers(sheet).get("本站穩定 ID") if sheet.title == MAIN else None
        for row in sheet.iter_rows():
            if id_column and row[id_column - 1].value in new_ids:
                continue
            for cell in row:
                if cell.value is not None:
                    content[(sheet.title, cell.row, cell.column)] = cell.value
                if cell.comment:
                    content[(sheet.title, cell.row, cell.column, "comment")] = cell.comment.text
    return content


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workbook", type=Path, default=ROOT / "content/sip-atlas.xlsx")
    parser.add_argument("--data", type=Path, default=ROOT / "content/expansion-42.json")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    data = json.loads(args.data.read_text(encoding="utf-8"))
    drinks = data["drinks"]
    new_ids = {drink["id"] for drink in drinks}
    book = openpyxl.load_workbook(args.workbook)

    needed = (MAIN, "配方材料", "調製步驟", "詞彙字典", "知識詞條", "插畫製作表")
    missing = [name for name in needed if name not in book.sheetnames]
    if missing:
        fail(f"找不到工作表 {missing}")

    sheet = book[MAIN]
    columns = headers(sheet)
    unknown = sorted(set(drinks[0]["row"]) - set(columns))
    if unknown:
        fail(f"{MAIN} 找不到欄位 {unknown}")
    rows = {sheet.cell(r, columns["本站穩定 ID"]).value: r for r in range(2, sheet.max_row + 1)}
    if new_ids - set(rows):
        fail(f"{MAIN} 找不到酒款 {sorted(new_ids - set(rows))}")
    filled = [i for i in new_ids if sheet.cell(rows[i], columns["中文名"]).value]
    if filled:
        fail(f"這些酒款已有內容，不覆蓋：{sorted(filled)}")
    for name in ("配方材料", "調製步驟", "插畫製作表"):
        existing = {book[name].cell(r, 1).value for r in range(2, book[name].max_row + 1)}
        if existing & new_ids:
            fail(f"{name} 已有這些酒款：{sorted(existing & new_ids)}")
    for drink in drinks:
        name = sheet.cell(rows[drink["id"]], columns["官方酒名"]).value
        if name != drink["nameEn"]:
            fail(f"{drink['id']} 的官方酒名不同：{name} / {drink['nameEn']}")

    before = snapshot(book, new_ids)

    sample = rows["negroni"]
    for drink in drinks:
        r = rows[drink["id"]]
        for header, value in drink["row"].items():
            cell = sheet.cell(r, columns[header])
            cell.value = value
            copy_style(cell, sheet.cell(sample, columns[header]))
        sheet.row_dimensions[r].height = sheet.row_dimensions[sample].height

    append_rows(book["配方材料"], [[d["id"], n, *item] for d in drinks for n, item in enumerate(d["ingredients"], 1)])
    append_rows(book["調製步驟"], [[d["id"], n, text] for d in drinks for n, text in enumerate(d["steps"], 1)])

    dictionary = book["詞彙字典"]
    known = {(dictionary.cell(r, 1).value, dictionary.cell(r, 2).value) for r in range(2, dictionary.max_row + 1)}
    additions = [[*item, f"{data['checkedAt']} 增補：54 款擴充使用的杯型。"] for item in data["dictionary"] if tuple(item[:2]) not in known]
    append_rows(dictionary, additions)

    glossary = book["知識詞條"]
    order = [cell.value for cell in glossary[1] if cell.value]
    bad = set(data["glossary"][0]) - set(order)
    if bad:
        fail(f"知識詞條找不到欄位 {sorted(bad)}")
    terms = {glossary.cell(r, 1).value for r in range(2, glossary.max_row + 1)}
    if terms & {item["詞條 ID"] for item in data["glossary"]}:
        fail("知識詞條已有相同 ID")
    append_rows(glossary, [[item.get(header) for header in order] for item in data["glossary"]])

    art = book["插畫製作表"]
    art_order = [cell.value for cell in art[1] if cell.value]
    art_rows = []
    for drink in drinks:
        values = {
            "酒款 ID": drink["id"], "中文名": drink["row"]["中文名"], "檔名": f"{drink['id']}.png",
            "杯型 ID": drink["row"]["杯型 ID"], **drink["art"],
            "圖像 alt（依成圖再核對）": drink["row"]["圖像 alt"],
            "參考圖": "illustration-reference.png", "提示詞版本": "sip-atlas-art-v1.2", "狀態": "draft",
        }
        if set(values) - set(art_order):
            fail(f"插畫製作表找不到欄位 {sorted(set(values) - set(art_order))}")
        art_rows.append([values.get(header) for header in art_order])
    append_rows(art, art_rows)
    extend_validation(art, art_order.index("狀態") + 1, last_row(art))

    after = snapshot(book, new_ids)
    changed = [key for key, value in before.items() if after.get(key) != value]
    if changed:
        fail(f"既有內容被改動：{changed[:5]}")

    print(f"酒款 {len(drinks)}、材料 {sum(len(d['ingredients']) for d in drinks)} 列、步驟 {sum(len(d['steps']) for d in drinks)} 列、"
          f"杯型 {len(additions)}、詞條 {len(data['glossary'])}、插畫 {len(art_rows)} 列；既有內容 {len(before)} 格未變動")
    if args.dry_run:
        print("dry-run：沒有寫檔")
        return
    backup = args.workbook.with_name(args.workbook.stem + ".before-42.xlsx")
    if backup.exists():
        fail(f"備份檔已存在 {backup.name}")
    shutil.copy2(args.workbook, backup)
    book.save(args.workbook)
    print(f"已寫入 {args.workbook.name}，原檔備份為 {backup.name}")


if __name__ == "__main__":
    main()
