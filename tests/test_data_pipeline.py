"""資料流程測試：工作簿 → JSON → 驗證。

只在暫存副本上修改工作簿，原檔不動。每次改工作簿後執行：
  python -m unittest tests/test_data_pipeline.py -v
"""
from __future__ import annotations

import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = ROOT / "scripts"
WORKBOOK = ROOT / "content" / "sip-atlas.xlsx"
DATA = ROOT / "data"
JSON_FILES = ("cocktails.json", "taxonomy.json", "glossary.json", "culture.json")
SEEDS = ("daiquiri", "negroni", "mojito")

sys.path.insert(0, str(SCRIPTS))
import sip_workbook as sw  # noqa: E402


def run(script: str, *args) -> tuple[int, str]:
    proc = subprocess.run(
        [sys.executable, str(SCRIPTS / script), *map(str, args)],
        capture_output=True, text=True, encoding="utf-8",
    )
    return proc.returncode, proc.stdout + proc.stderr


def error_lines(log: str) -> list[str]:
    return [line for line in log.splitlines() if line.startswith("錯誤")]


class PipelineTestCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.tmp = Path(tempfile.mkdtemp(prefix="sip-atlas-test-"))
        cls.workbook_hash = hashlib.sha256(WORKBOOK.read_bytes()).hexdigest()

    @classmethod
    def tearDownClass(cls) -> None:
        shutil.rmtree(cls.tmp, ignore_errors=True)
        after = hashlib.sha256(WORKBOOK.read_bytes()).hexdigest()
        assert after == cls.workbook_hash, "測試不應修改原工作簿"

    def copy_workbook(self, name: str, mutate=None, publish_seeds: bool = True, unpublish_all: bool = False) -> Path:
        """建立暫存副本：可把三款種子設為可發佈，再套用 mutate(ws, header, rows)。"""
        dst = self.tmp / f"{name}.xlsx"
        shutil.copy(WORKBOOK, dst)
        wb = openpyxl.load_workbook(dst)
        ws = wb[sw.SHEET_LIST]
        header = {cell.value: cell.column for cell in ws[1]}
        rows = {ws.cell(r, header["本站穩定 ID"]).value: r for r in range(2, ws.max_row + 1)}
        if unpublish_all:
            for r in rows.values():
                ws.cell(r, header["發佈"]).value = "待發佈"
        if publish_seeds:
            for cid in SEEDS:
                r = rows[cid]
                for col in ("配方校對", "短介校對", "風味校準"):
                    ws.cell(r, header[col]).value = sw.DONE
                ws.cell(r, header["過敏原審核"]).value = sw.ALLERGEN_DONE
                ws.cell(r, header["發佈"]).value = sw.PUBLISHED
                if not ws.cell(r, header["風味校準日"]).value:
                    ws.cell(r, header["風味校準日"]).value = "2026-12-18"
        if mutate:
            mutate(wb, ws, header, rows)
        wb.save(dst)
        return dst

    def export(self, workbook: Path, name: str) -> tuple[int, str, Path]:
        out = self.tmp / f"out-{name}"
        shutil.rmtree(out, ignore_errors=True)
        code, log = run("export-workbook.py", "--workbook", workbook, "--out", out)
        return code, log, out

    def assert_export_fails(self, name: str, mutate, needle: str, workbook_needle: str | None = None) -> None:
        workbook = self.copy_workbook(name, mutate)
        code, log, out = self.export(workbook, name)
        self.assertNotEqual(code, 0, log)
        self.assertTrue(any(needle in line for line in error_lines(log)), log)
        self.assertFalse(out.exists(), "失敗時不應寫出任何檔案")
        code, log = run("validate-data.py", "--workbook", workbook)
        self.assertNotEqual(code, 0)
        self.assertIn(workbook_needle or needle, log)


class CurrentWorkbookTests(PipelineTestCase):
    """目前的工作簿與 data/ 是否一致且通過驗證。"""

    def test_export_succeeds_and_matches_committed_data(self):
        code, log, out = self.export(WORKBOOK, "current")
        self.assertEqual(code, 0, log)
        for name in JSON_FILES:
            with self.subTest(file=name):
                fresh = json.loads((out / name).read_text(encoding="utf-8"))
                current = json.loads((DATA / name).read_text(encoding="utf-8"))
                self.assertEqual(fresh, current, f"data/{name} 與工作簿不同步，請重新執行 export-workbook.py")

    def test_data_dir_validates(self):
        code, log = run("validate-data.py", "--data", DATA)
        self.assertEqual(code, 0, log)

    def test_published_ingredients_and_steps_follow_workbook_order(self):
        doc = json.loads((DATA / "cocktails.json").read_text(encoding="utf-8"))
        wb = openpyxl.load_workbook(WORKBOOK, read_only=True, data_only=True)
        ingredients = list(wb[sw.SHEET_INGREDIENTS].iter_rows(values_only=True))[1:]
        steps = list(wb[sw.SHEET_STEPS].iter_rows(values_only=True))[1:]
        wb.close()
        for c in doc["cocktails"]:
            with self.subTest(id=c["id"]):
                expected_ing = [r[2] for r in sorted((r for r in ingredients if r[0] == c["id"]), key=lambda r: int(r[1]))]
                expected_steps = [r[2] for r in sorted((r for r in steps if r[0] == c["id"]), key=lambda r: int(r[1]))]
                self.assertEqual([i["name"] for i in c["ingredients"]], expected_ing)
                self.assertEqual(c["steps"], expected_steps)

    def test_published_sources_have_title_and_date(self):
        doc = json.loads((DATA / "cocktails.json").read_text(encoding="utf-8"))
        for c in doc["cocktails"]:
            sources = [c["recipeSource"], *c["allergens"]["sources"], *((c["story"] or {}).get("sources") or [])]
            for s in sources:
                with self.subTest(id=c["id"], url=s["url"]):
                    self.assertTrue(s["title"])
                    self.assertTrue(s["checkedAt"])


class ExportBehaviourTests(PipelineTestCase):
    def test_no_published_outputs_empty_array_with_notice(self):
        workbook = self.copy_workbook("none", publish_seeds=False, unpublish_all=True)
        code, log, out = self.export(workbook, "none")
        self.assertEqual(code, 0, log)
        doc = json.loads((out / "cocktails.json").read_text(encoding="utf-8"))
        self.assertEqual(doc, {"schemaVersion": 2, "cocktails": []})
        self.assertIn("cocktails.json 輸出空陣列", log)

    def test_three_seeds_export_exactly_three(self):
        workbook = self.copy_workbook("seeds", unpublish_all=True)
        code, log, out = self.export(workbook, "seeds")
        self.assertEqual(code, 0, log)
        doc = json.loads((out / "cocktails.json").read_text(encoding="utf-8"))
        self.assertEqual([c["id"] for c in doc["cocktails"]], list(SEEDS))
        code, log = run("validate-data.py", "--data", out)
        self.assertEqual(code, 0, log)

    def test_zero_score_stays_zero(self):
        workbook = self.copy_workbook("zero")
        code, log, out = self.export(workbook, "zero")
        self.assertEqual(code, 0, log)
        negroni = next(c for c in json.loads((out / "cocktails.json").read_text(encoding="utf-8"))["cocktails"]
                       if c["id"] == "negroni")
        self.assertIs(type(negroni["taste"]["sour"]), int)
        self.assertEqual(negroni["taste"]["sour"], 0)

    def test_blank_score_becomes_null(self):
        report = sw.Report()
        workbook = sw.load_workbook(WORKBOOK, report)
        ctx = sw.prepare(workbook, report)
        blank = next((r for r in workbook["list"] if r.get("酸 0–5") is None), None)
        if blank is None:
            self.skipTest("工作簿沒有空白分數的列")
        taste = sw.build_cocktail(blank, ctx)["taste"]
        self.assertIsNone(taste["sour"])


class FailureTests(PipelineTestCase):
    def test_duplicate_id_fails(self):
        def mutate(wb, ws, h, rows):
            ws.cell(rows["mojito"], h["本站穩定 ID"]).value = "daiquiri"
        self.assert_export_fails("dup", mutate, "id 重複", workbook_needle="本站穩定 ID  重複")

    def test_unknown_aroma_fails(self):
        def mutate(wb, ws, h, rows):
            ws.cell(rows["negroni"], h["香氣 IDs"]).value = "herbal|citrus|banana"
        self.assert_export_fails("aroma", mutate, "「banana」不在詞彙字典")

    def test_score_six_fails(self):
        def mutate(wb, ws, h, rows):
            ws.cell(rows["mojito"], h["甜 0–5"]).value = 6
        self.assert_export_fails("six", mutate, "taste.sweet")

    def test_publish_gate_requires_review(self):
        def mutate(wb, ws, h, rows):
            ws.cell(rows["negroni"], h["過敏原審核"]).value = "待複核"
        self.assert_export_fails("gate", mutate, "過敏原審核", workbook_needle="過敏原審核（目前「待複核」）")

    def test_missing_glassware_svg_fails(self):
        taxonomy = json.loads((DATA / "taxonomy.json").read_text(encoding="utf-8"))
        missing = [g["id"] for g in taxonomy["glassware"] if not (ROOT / f"images/glassware/{g['id']}.svg").exists()]
        if not missing:
            self.skipTest("所有杯型都有 SVG")

        # 三款種子已改用插畫，此處維持原測試前提：以杯型圖發佈的酒款
        def mutate(wb, ws, h, rows):
            ws.cell(rows["daiquiri"], h["圖像類型"]).value = "glassware"
            ws.cell(rows["daiquiri"], h["杯型 ID"]).value = missing[0]
        self.assert_export_fails("nosvg", mutate, "杯型 SVG不存在")

    def test_published_illustration_needs_fallback_glassware_svg(self):
        taxonomy = json.loads((DATA / "taxonomy.json").read_text(encoding="utf-8"))
        missing = [g["id"] for g in taxonomy["glassware"] if not (ROOT / f"images/glassware/{g['id']}.svg").exists()]
        if not missing:
            self.skipTest("所有杯型都有 SVG")

        def mutate(wb, ws, h, rows):
            r = rows["daiquiri"]
            self.assertEqual(ws.cell(r, h["圖像類型"]).value, "illustration")
            ws.cell(r, h["杯型 ID"]).value = missing[0]
        self.assert_export_fails("nofallback", mutate, "後備杯型 SVG不存在")

    def test_missing_illustration_fails(self):
        def mutate(wb, ws, h, rows):
            r = rows["daiquiri"]
            ws.cell(r, h["圖像類型"]).value = "illustration"
            ws.cell(r, h["視覺審核"]).value = sw.DONE
            ws.cell(r, h["預定圖片路徑"]).value = "images/cocktails/__missing-test__.webp"
        self.assert_export_fails("noillu", mutate, "插畫檔不存在")

    def test_unlisted_source_warns_and_fails_for_published(self):
        def mutate(wb, ws, h, rows):
            ws.cell(rows["negroni"], h["過敏原來源 URL"]).value = "https://example.org/not-listed"
        workbook = self.copy_workbook("unlisted", mutate)
        code, log, _ = self.export(workbook, "unlisted")
        self.assertNotEqual(code, 0)
        self.assertIn("警告  negroni  allergens.sources", log)
        self.assertTrue(any("checkedAt" in line for line in error_lines(log)), log)

    def edit_culture(self, sheet: str, column: str, value):
        def mutate(wb, ws, h, rows):
            target = wb[sheet]
            header = {cell.value: cell.column for cell in target[1]}
            target.cell(2, header[column]).value = value
        return mutate

    def test_unknown_video_cocktail_fails(self):
        self.assert_export_fails("video-id", self.edit_culture(sw.SHEET_VIDEOS, "酒款 ID", "no-such-drink"),
                                 "不在 54款製作清單")

    def test_bad_youtube_url_fails(self):
        self.assert_export_fails("video-url", self.edit_culture(sw.SHEET_VIDEOS, "YouTube 網址", "https://example.org/x"),
                                 "YouTube 網址")

    def test_bad_coordinates_fail(self):
        self.assert_export_fails("origin-lat", self.edit_culture(sw.SHEET_ORIGINS, "緯度", 95), "origins.lat")
        self.assert_export_fails("origin-lng", self.edit_culture(sw.SHEET_ORIGINS, "經度", None), "origins.lng")

    def test_origin_without_source_fails(self):
        self.assert_export_fails("origin-src", self.edit_culture(sw.SHEET_ORIGINS, "來源 URL（| 分隔）", None),
                                 "origins.sources")

    def test_culture_skips_unpublished_cocktails(self):
        workbook = self.copy_workbook("culture-skip", unpublish_all=True)
        code, log, out = self.export(workbook, "culture-skip")
        self.assertEqual(code, 0, log)
        culture = json.loads((out / "culture.json").read_text(encoding="utf-8"))
        for key in ("videos", "origins"):
            self.assertEqual({e["cocktailId"] for e in culture[key]}, set(SEEDS))

    def test_validate_rejects_tampered_json(self):
        bad = self.tmp / "tampered"
        workbook = self.copy_workbook("tamper-src", unpublish_all=True)
        code, log, out = self.export(workbook, "tamper-src")
        self.assertEqual(code, 0, log)
        shutil.copytree(out, bad)
        doc = json.loads((bad / "cocktails.json").read_text(encoding="utf-8"))
        doc["cocktails"][1]["id"] = doc["cocktails"][0]["id"]
        doc["cocktails"][2]["taste"]["sour"] = 6
        doc["cocktails"][0]["aromas"].append("banana")
        doc["cocktails"][0]["status"] = "draft"
        (bad / "cocktails.json").write_text(json.dumps(doc, ensure_ascii=False), encoding="utf-8")
        code, log = run("validate-data.py", "--data", bad)
        self.assertEqual(code, 1)
        for needle in ("id 重複", "taste.sour", "banana", "正式資料只能有 published"):
            self.assertIn(needle, log)


if __name__ == "__main__":
    unittest.main(verbosity=2)
