"""驗證網站資料。

預設檢查 data/*.json 是否符合 spec 第 6.2 節；有錯誤時回傳 1。
--workbook 直接讀工作簿，逐款列出草稿距離可發佈還缺什麼（不要求已發佈）。
用法：
  python scripts/validate-data.py [--data 資料夾]
  python scripts/validate-data.py --workbook [路徑] [--milestone 12]
"""
from __future__ import annotations

import argparse
import copy
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import sip_workbook as sw  # noqa: E402

STATUS_COLUMNS = [
    ("配方校對", sw.DONE),
    ("短介校對", sw.DONE),
    ("風味校準", sw.DONE),
    ("過敏原審核", sw.ALLERGEN_DONE),
]


def validate_data_dir(data_dir: Path) -> int:
    report = sw.Report()
    docs = {}
    for name in ("cocktails.json", "taxonomy.json", "glossary.json", "culture.json"):
        path = data_dir / name
        try:
            docs[name] = json.loads(path.read_text(encoding="utf-8"))
        except FileNotFoundError:
            report.error(name, "檔案", f"找不到 {path}，請先執行 python scripts/export-workbook.py")
        except json.JSONDecodeError as exc:
            report.error(name, "檔案", f"JSON 格式錯誤：{exc}")
    if not report.errors:
        sw.check_dataset(docs["cocktails.json"], docs["taxonomy.json"], docs["glossary.json"], docs["culture.json"],
                         sw.ROOT, report)
    report.print()
    return 1 if report.errors else 0


def validate_workbook(path: Path, milestone: int) -> int:
    workbook_report = sw.Report()
    workbook = sw.load_workbook(path, workbook_report)
    ctx = sw.prepare(workbook, workbook_report)
    tx = sw.taxonomy_ids(ctx["taxonomy"])
    sw.check_taxonomy(ctx["taxonomy"], workbook_report)

    for row in workbook["glossary"]:
        eid = sw.to_text(row.get("詞條 ID"))
        for cid in sw.split_multi(row.get("關聯酒款 IDs（| 分隔）")):
            if cid not in ctx["known_ids"]:
                workbook_report.error(eid, "知識詞條.關聯酒款", f"「{cid}」不在 54款製作清單")
        ctx["resolver"].resolve_many(row.get("來源 URL（| 分隔）"), eid, "知識詞條.來源")

    culture = sw.build_culture(workbook, ctx, ctx["known_ids"])
    sw.check_culture(culture, ctx["known_ids"], workbook_report)

    drafts = [r for r in workbook["list"] if (sw.to_int_or_raw(r.get("累計里程碑")) or 0) <= milestone]
    print(f"檢查工作簿 {path.name}：累計里程碑 {milestone} 以內的 {len(drafts)} 款")
    ready = 0
    for row in drafts:
        report = sw.Report()
        ctx["report"] = report
        ctx["resolver"].report = report
        cocktail = sw.build_cocktail(row, ctx)

        missing_status = [
            f"{col}（目前「{row.get(col)}」）" for col, done in STATUS_COLUMNS if row.get(col) != done
        ]
        if row.get("圖像類型") == "illustration" and row.get("視覺審核") != sw.DONE:
            missing_status.append(f"視覺審核（目前「{row.get('視覺審核')}」）")

        # 假設審核都完成，檢查內容本身還缺什麼
        simulated = copy.deepcopy(cocktail)
        simulated["status"] = "published"
        simulated["rating"]["status"] = "calibrated"
        simulated["allergens"]["status"] = "reviewed"
        sw.check_cocktail(simulated, tx, sw.ROOT, report, require_published=True)

        cid = cocktail["id"]
        if not missing_status and not report.errors:
            ready += 1
            state = "可發佈" if row.get("發佈") != sw.PUBLISHED else "已發佈"
            print(f"\n[{cid}] 內容與審核都齊全（{state}）")
        else:
            print(f"\n[{cid}]")
            if missing_status:
                print("  待完成審核：" + "、".join(missing_status))
            for _, field, reason in report.errors:
                print(f"  缺／錯  {field}  {reason}")
        for _, field, reason in report.warnings:
            print(f"  警告  {field}  {reason}")

    others = [r for r in workbook["list"] if (sw.to_int_or_raw(r.get("累計里程碑")) or 0) > milestone]
    started = sum(1 for r in others if r.get("中文名"))
    print(f"\n其他里程碑 {len(others)} 款不在這次檢查範圍（其中 {started} 款已有中文名）")
    print(f"\n{ready}/{len(drafts)} 款準備好發佈")

    print("\n工作簿整體：")
    workbook_report.print()
    return 0 if ready == len(drafts) and not workbook_report.errors else 1


def main() -> int:
    sw.use_utf8_output()
    parser = argparse.ArgumentParser(description="驗證 Sip Atlas 資料")
    parser.add_argument("--data", type=Path, default=sw.DEFAULT_DATA_DIR, help="要驗證的 JSON 資料夾")
    parser.add_argument("--workbook", type=Path, nargs="?", const=sw.DEFAULT_WORKBOOK,
                        help="改為檢查工作簿草稿，可指定路徑")
    parser.add_argument("--milestone", type=int, default=12, choices=[m for m, _ in sw.MILESTONES],
                        help="--workbook 檢查的累計里程碑")
    args = parser.parse_args()
    if args.workbook:
        return validate_workbook(args.workbook, args.milestone)
    return validate_data_dir(args.data)


if __name__ == "__main__":
    sys.exit(main())
