"""從 content/sip-atlas.xlsx 產生 data/cocktails.json、taxonomy.json、glossary.json、culture.json。

只輸出「發佈＝已發佈」的酒款。任何錯誤都不寫檔，避免留下一半更新的資料。
用法：python scripts/export-workbook.py [--workbook 路徑] [--out 資料夾]
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import sip_workbook as sw  # noqa: E402


def write_json_files(out_dir: Path, files: dict[str, dict]) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    temps = []
    try:
        for name, doc in files.items():
            fd, tmp = tempfile.mkstemp(dir=out_dir, suffix=".tmp")
            with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as fh:
                json.dump(doc, fh, ensure_ascii=False, indent=2)
                fh.write("\n")
            temps.append((tmp, out_dir / name))
        for tmp, target in temps:
            os.replace(tmp, target)
    finally:
        for tmp, _ in temps:
            if os.path.exists(tmp):
                os.remove(tmp)


def main() -> int:
    sw.use_utf8_output()
    parser = argparse.ArgumentParser(description="工作簿轉網站 JSON")
    parser.add_argument("--workbook", type=Path, default=sw.DEFAULT_WORKBOOK)
    parser.add_argument("--out", type=Path, default=sw.DEFAULT_DATA_DIR)
    args = parser.parse_args()

    report = sw.Report()
    workbook = sw.load_workbook(args.workbook, report)
    ctx = sw.prepare(workbook, report)

    cocktails = []
    for row in workbook["list"]:
        if row.get("發佈") != sw.PUBLISHED:
            continue
        cocktail = sw.build_cocktail(row, ctx)
        sw.publish_gate(row, cocktail, report)
        cocktails.append(cocktail)

    published_ids = {c["id"] for c in cocktails}
    glossary = sw.build_glossary(workbook, ctx, published_ids)
    culture = sw.build_culture(workbook, ctx, published_ids)
    cocktails_doc = {"schemaVersion": sw.SCHEMA_VERSION, "cocktails": cocktails}
    sw.check_dataset(cocktails_doc, ctx["taxonomy"], glossary, culture, sw.ROOT, report)

    if not cocktails:
        report.info("工作簿沒有「發佈＝已發佈」的酒款，cocktails.json 輸出空陣列")

    report.print()
    if report.errors:
        print(f"輸出失敗：請修正上列錯誤，{args.out} 未更動")
        return 1

    write_json_files(args.out, {
        "cocktails.json": cocktails_doc,
        "taxonomy.json": ctx["taxonomy"],
        "glossary.json": glossary,
        "culture.json": culture,
    })
    print(f"已輸出 {len(cocktails)} 款酒、{len(glossary['entries'])} 筆知識詞條、{len(culture['videos'])} 支影片、{len(culture['origins'])} 個起源地到 {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
