"""Sip Atlas 工作簿讀取、轉換與驗證的共用邏輯。

export-workbook.py 與 validate-data.py 共用這裡的規則，避免兩邊判斷不一致。
"""
from __future__ import annotations

import datetime as dt
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_WORKBOOK = ROOT / "content" / "sip-atlas.xlsx"
DEFAULT_DATA_DIR = ROOT / "data"

SCHEMA_VERSION = 2
TAXONOMY_SCHEMA_VERSION = 1
GLOSSARY_SCHEMA_VERSION = 1
CULTURE_SCHEMA_VERSION = 1

TAXONOMY_GROUPS = [
    "categories", "bases", "aromas", "glassware", "techniques", "units", "collections",
    "drinkFormats", "carbonation", "mouthfeel", "families", "allergenTypes",
]
MILESTONES = [(12, 4), (30, 10), (54, 18)]  # (總款數, 每類款數)
TASTE_AXES = [("sour", "酸 0–5"), ("sweet", "甜 0–5"), ("bitter", "苦 0–5"), ("spirit", "酒感 0–5")]
RATING_METHODS = {"recipe-estimate", "tasted"}
IMAGE_TYPES = {"illustration", "glassware"}

DONE = "已完成"
ALLERGEN_DONE = "已核對"
PUBLISHED = "已發佈"

SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
YOUTUBE_URL_RE = re.compile(r"^https://www\.youtube\.com/watch\?v=([A-Za-z0-9_-]{11})$")
YOUTUBE_ID_RE = re.compile(r"^[A-Za-z0-9_-]{11}$")
IBA_RECIPE_RE = re.compile(r"^https://iba-world\.com/iba-cocktail/[^/]+/?$")

SHEET_LIST = "54款製作清單"
SHEET_INGREDIENTS = "配方材料"
SHEET_STEPS = "調製步驟"
SHEET_TAXONOMY = "詞彙字典"
SHEET_GLOSSARY = "知識詞條"
SHEET_SOURCES = "來源清單"
SHEET_VIDEOS = "影片"
SHEET_ORIGINS = "起源地"


def use_utf8_output() -> None:
    # Windows 終端機預設 cp950，部分字元（例如 è）會讓 print 失敗
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")


class Report:
    """收集錯誤、警告、提示，最後統一輸出。"""

    def __init__(self) -> None:
        self.errors: list[tuple[str, str, str]] = []
        self.warnings: list[tuple[str, str, str]] = []
        self.infos: list[str] = []

    def error(self, item: str, field: str, reason: str) -> None:
        self.errors.append((item, field, reason))

    def warn(self, item: str, field: str, reason: str) -> None:
        self.warnings.append((item, field, reason))

    def info(self, message: str) -> None:
        self.infos.append(message)

    def print(self) -> None:
        for item, field, reason in self.errors:
            print(f"錯誤  {item}  {field}  {reason}")
        for item, field, reason in self.warnings:
            print(f"警告  {item}  {field}  {reason}")
        for message in self.infos:
            print(f"提示  {message}")
        print(f"結果：{len(self.errors)} 個錯誤、{len(self.warnings)} 個警告")


# ---------- 讀取工作簿 ----------

def clean(value):
    if isinstance(value, str):
        value = value.strip()
        return value or None
    return value


def read_sheet(wb, name: str, report: Report) -> list[dict]:
    if name not in wb.sheetnames:
        report.error("工作簿", name, "找不到工作表")
        return []
    rows = wb[name].iter_rows(values_only=True)
    header = next(rows, None)
    if not header:
        return []
    keys = [clean(h) for h in header]
    out = []
    for excel_row, values in enumerate(rows, start=2):
        record = {k: clean(v) for k, v in zip(keys, values) if k}
        if all(v is None for v in record.values()):
            continue
        record["_row"] = excel_row
        out.append(record)
    return out


def load_workbook(path: Path, report: Report) -> dict:
    import openpyxl

    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    try:
        return {
            "list": read_sheet(wb, SHEET_LIST, report),
            "ingredients": read_sheet(wb, SHEET_INGREDIENTS, report),
            "steps": read_sheet(wb, SHEET_STEPS, report),
            "taxonomy": read_sheet(wb, SHEET_TAXONOMY, report),
            "glossary": read_sheet(wb, SHEET_GLOSSARY, report),
            "sources": read_sheet(wb, SHEET_SOURCES, report),
            "videos": read_sheet(wb, SHEET_VIDEOS, report),
            "origins": read_sheet(wb, SHEET_ORIGINS, report),
        }
    finally:
        wb.close()


# ---------- 欄位轉換 ----------

def split_multi(value) -> list[str]:
    if value is None:
        return []
    seen = []
    for part in str(value).split("|"):
        part = part.strip()
        if part and part not in seen:
            seen.append(part)
    return seen


def to_text(value):
    if value is None:
        return None
    return str(value)


def to_date(value):
    """回傳 ISO 日期字串；無法辨識時原樣回傳字串，留給驗證報錯。"""
    if value is None:
        return None
    if isinstance(value, dt.datetime):
        return value.date().isoformat()
    if isinstance(value, dt.date):
        return value.isoformat()
    return str(value)


def to_int_or_raw(value):
    """整數或可視為整數的值轉成 int；其他值原樣保留，留給驗證報錯。"""
    if value is None or isinstance(value, bool):
        return value
    if isinstance(value, int):
        return value
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, str) and re.fullmatch(r"-?\d+", value):
        return int(value)
    return value


def to_number_or_raw(value):
    if value is None or isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return int(value) if float(value).is_integer() else value
    if isinstance(value, str):
        try:
            number = float(value)
        except ValueError:
            return value
        return int(number) if number.is_integer() else number
    return value


def to_bool_or_raw(value):
    if isinstance(value, bool):
        return value
    if value is None:
        return False
    text = str(value).strip().lower()
    if text == "true":
        return True
    if text == "false":
        return False
    return value


def domain_of(url: str) -> str:
    return urlparse(url).netloc or url


class SourceResolver:
    """依 data-mapping.md「來源」一節把網址轉成 {title, url, checkedAt}。"""

    def __init__(self, workbook: dict, report: Report) -> None:
        self.report = report
        self.listed = {}
        for row in workbook["sources"]:
            url = to_text(row.get("網址"))
            if not url:
                continue
            if url in self.listed:
                report.error("來源清單", url, f"網址重複（第 {row['_row']} 列）")
            self.listed[url] = {"title": to_text(row.get("來源名稱")), "checkedAt": to_date(row.get("核對日期"))}
        self.iba = {}
        for row in workbook["list"]:
            url = to_text(row.get("IBA 個別酒譜"))
            if url:
                self.iba[url] = {
                    "title": f"IBA — {row.get('官方酒名')}",
                    "checkedAt": to_date(row.get("配方核對日期")),
                }

    def resolve(self, url: str, owner: str, field: str) -> dict:
        if url in self.iba:
            found = self.iba[url]
        elif url in self.listed:
            found = self.listed[url]
        else:
            self.report.warn(owner, field, f"網址不在「來源清單」，title 改用網域：{url}")
            return {"title": domain_of(url), "url": url, "checkedAt": None}
        return {"title": found["title"], "url": url, "checkedAt": found["checkedAt"]}

    def resolve_many(self, value, owner: str, field: str) -> list[dict]:
        return [self.resolve(url, owner, field) for url in split_multi(value)]


def build_taxonomy(workbook: dict, report: Report) -> dict:
    taxonomy = {"schemaVersion": TAXONOMY_SCHEMA_VERSION}
    for group in TAXONOMY_GROUPS:
        taxonomy[group] = []
    for row in workbook["taxonomy"]:
        group = to_text(row.get("群組"))
        item_id = to_text(row.get("穩定 ID"))
        if group not in taxonomy:
            report.warn("詞彙字典", f"第 {row['_row']} 列", f"未知群組「{group}」，不輸出")
            continue
        taxonomy[group].append({
            "id": item_id,
            "labelZh": to_text(row.get("中文標籤")),
            "labelEn": to_text(row.get("英文標籤")),
        })
    return taxonomy


def rows_by_cocktail(rows: list[dict], sheet: str, known_ids: set, report: Report) -> dict:
    grouped: dict[str, list] = {}
    for row in rows:
        cid = to_text(row.get("酒款 ID"))
        if cid not in known_ids:
            report.error(sheet, f"第 {row['_row']} 列", f"酒款 ID「{cid}」不在 54款製作清單")
            continue
        grouped.setdefault(cid, []).append(row)
    for cid, items in grouped.items():
        orders = [to_int_or_raw(r.get("順序")) for r in items]
        if any(not isinstance(o, int) or isinstance(o, bool) for o in orders):
            report.error(cid, f"{sheet}.順序", "順序必須是整數")
            continue
        if len(set(orders)) != len(orders):
            report.error(cid, f"{sheet}.順序", "順序重複")
        items.sort(key=lambda r: to_int_or_raw(r.get("順序")))
    return grouped


def build_cocktail(row: dict, ctx: dict) -> dict:
    """依 data-mapping.md 把一列酒款轉成 JSON 物件（不判斷是否可發佈）。"""
    report: Report = ctx["report"]
    resolver: SourceResolver = ctx["resolver"]
    cid = to_text(row.get("本站穩定 ID"))
    name_en = to_text(row.get("官方酒名"))

    category_label = to_text(row.get("IBA 類別"))
    category = None
    if category_label:
        category = ctx["category_by_label"].get(category_label)
        if category is None:
            report.error(cid, "IBA 類別", f"「{category_label}」不在詞彙字典 categories")
            category = category_label

    story_text = to_text(row.get("文化故事"))
    story_sources = resolver.resolve_many(row.get("故事來源 URL"), cid, "story.sources")
    story = {"text": story_text, "sources": story_sources} if story_text else None
    if not story_text and story_sources:
        report.warn(cid, "story", "有故事來源但沒有故事文字，story 輸出 null")

    image_type = to_text(row.get("圖像類型"))
    glass = to_text(row.get("杯型 ID"))
    if image_type == "glassware":
        glass_label = ctx["glass_label"].get(glass)
        image = {
            "src": f"images/glassware/{glass}.svg",
            "alt": f"{glass_label}示意圖" if glass_label else None,
            "type": "glassware",
        }
    else:
        image = {"src": to_text(row.get("預定圖片路徑")), "alt": to_text(row.get("圖像 alt")), "type": image_type}

    recipe_url = to_text(row.get("IBA 個別酒譜"))
    ingredients = []
    for ing in ctx["ingredients"].get(cid, []):
        ingredients.append({
            "name": to_text(ing.get("繁中材料名")),
            "amount": to_number_or_raw(ing.get("用量")),
            "unit": to_text(ing.get("單位 ID")),
            "note": to_text(ing.get("備註")) or "",
            "optional": to_bool_or_raw(ing.get("選用 true/false")),
        })
    steps = [to_text(s.get("繁中調製步驟")) for s in ctx["steps"].get(cid, [])]

    return {
        "id": cid,
        "nameEn": name_en,
        "nameZh": to_text(row.get("中文名")),
        "aliases": split_multi(row.get("搜尋別名 IDs／文字")),
        "ibaCategory": category,
        "bases": split_multi(row.get("主要基酒")),
        "collections": split_multi(row.get("主題選集 IDs")),
        "featuredRank": to_int_or_raw(row.get("精選排序")),
        "intro": to_text(row.get("酒款簡介")),
        "flavorNote": to_text(row.get("風味短介")),
        "taste": {axis: to_int_or_raw(row.get(col)) for axis, col in TASTE_AXES},
        "aromas": split_multi(row.get("香氣 IDs")),
        "drinkFormat": to_text(row.get("長短飲")),
        "carbonation": to_text(row.get("氣泡")),
        "mouthfeel": split_multi(row.get("口感 IDs")),
        "families": split_multi(row.get("家族 IDs")),
        "allergens": {
            "status": "reviewed" if row.get("過敏原審核") == ALLERGEN_DONE else "draft",
            "contains": split_multi(row.get("已知含有 IDs")),
            "check": split_multi(row.get("選用／需確認 IDs")),
            "notes": to_text(row.get("過敏原備註")) or "",
            "sources": resolver.resolve_many(row.get("過敏原來源 URL"), cid, "allergens.sources"),
        },
        "rating": {
            "status": "calibrated" if row.get("風味校準") == DONE else "draft",
            "notes": to_text(row.get("四軸評分依據")) or "",
            "method": to_text(row.get("評分方式")),
            "reviewedAt": to_date(row.get("風味校準日")),
        },
        "ingredients": ingredients,
        "steps": steps,
        "glass": glass,
        "techniques": split_multi(row.get("技法 IDs")),
        "garnish": to_text(row.get("裝飾")),
        "story": story,
        "recipeSource": resolver.resolve(recipe_url, cid, "recipeSource") if recipe_url else None,
        "image": image,
        "status": "published" if row.get("發佈") == PUBLISHED else "draft",
    }


def publish_gate(row: dict, cocktail: dict, report: Report) -> None:
    """data-mapping.md「狀態」一節：標成已發佈時必須成立的條件。"""
    cid = cocktail["id"]
    for col in ("配方校對", "短介校對", "風味校準"):
        if row.get(col) != DONE:
            report.error(cid, col, f"已發佈但為「{row.get(col)}」，須為「{DONE}」")
    if row.get("過敏原審核") != ALLERGEN_DONE:
        report.error(cid, "過敏原審核", f"已發佈但為「{row.get('過敏原審核')}」，須為「{ALLERGEN_DONE}」")
    if row.get("圖像類型") == "illustration" and row.get("視覺審核") != DONE:
        report.error(cid, "視覺審核", f"圖像類型為 illustration 但為「{row.get('視覺審核')}」，須為「{DONE}」")


def prepare(workbook: dict, report: Report) -> dict:
    """建立轉換需要的索引，並做工作簿層級的檢查（重複 id、孤兒材料列）。"""
    taxonomy = build_taxonomy(workbook, report)
    seen: dict[str, int] = {}
    for row in workbook["list"]:
        cid = to_text(row.get("本站穩定 ID"))
        if not cid:
            report.error(SHEET_LIST, f"第 {row['_row']} 列", "缺本站穩定 ID")
            continue
        if cid in seen:
            report.error(cid, "本站穩定 ID", f"重複（第 {seen[cid]} 列與第 {row['_row']} 列）")
        else:
            seen[cid] = row["_row"]
    known = set(seen)
    return {
        "report": report,
        "taxonomy": taxonomy,
        "resolver": SourceResolver(workbook, report),
        "category_by_label": {c["labelZh"]: c["id"] for c in taxonomy["categories"]},
        "glass_label": {g["id"]: g["labelZh"] for g in taxonomy["glassware"]},
        "ingredients": rows_by_cocktail(workbook["ingredients"], SHEET_INGREDIENTS, known, report),
        "steps": rows_by_cocktail(workbook["steps"], SHEET_STEPS, known, report),
        "known_ids": known,
    }


def build_glossary(workbook: dict, ctx: dict, published_ids: set) -> dict:
    report: Report = ctx["report"]
    entries = []
    skipped_links = 0
    for row in workbook["glossary"]:
        if row.get("複核狀態（不輸出）") != DONE:
            continue
        eid = to_text(row.get("詞條 ID"))
        related = []
        for cid in split_multi(row.get("關聯酒款 IDs（| 分隔）")):
            if cid not in ctx["known_ids"]:
                report.error(eid, "relatedCocktailIds", f"「{cid}」不在 54款製作清單")
            elif cid in published_ids:
                related.append(cid)
            else:
                skipped_links += 1
        entries.append({
            "id": eid,
            "group": to_text(row.get("群組")),
            "nameZh": to_text(row.get("中文名稱")),
            "nameEn": to_text(row.get("英文名稱")),
            "summary": to_text(row.get("白話短介")),
            "relatedCocktailIds": related,
            "sources": ctx["resolver"].resolve_many(row.get("來源 URL（| 分隔）"), eid, "sources"),
        })
    pending = sum(1 for r in workbook["glossary"] if r.get("複核狀態（不輸出）") != DONE)
    if pending:
        report.info(f"知識詞條有 {pending} 筆未標「{DONE}」，不輸出")
    if skipped_links:
        report.info(f"知識詞條略過 {skipped_links} 個未發佈酒款的關聯")
    return {"schemaVersion": GLOSSARY_SCHEMA_VERSION, "entries": entries}


def build_culture(workbook: dict, ctx: dict, published_ids: set) -> dict:
    report: Report = ctx["report"]
    skipped = 0

    def rows(sheet: str, key: str):
        nonlocal skipped
        for row in workbook[key]:
            cid = to_text(row.get("酒款 ID"))
            if cid not in ctx["known_ids"]:
                report.error(str(cid), f"{sheet}.酒款 ID", f"第 {row['_row']} 列不在 54款製作清單")
            elif cid in published_ids:
                yield cid, row
            else:
                skipped += 1

    videos = []
    for cid, row in rows(SHEET_VIDEOS, "videos"):
        url = to_text(row.get("YouTube 網址"))
        match = YOUTUBE_URL_RE.match(url or "")
        if not match:
            report.error(cid, f"{SHEET_VIDEOS}.YouTube 網址", f"必須是 https://www.youtube.com/watch?v=<影片 id>：{url}")
        videos.append({
            "cocktailId": cid,
            "youtubeId": match.group(1) if match else None,
            "ibaUrl": to_text(row.get("IBA 原頁")),
            "checkedAt": to_date(row.get("核對日期")),
        })
    origins = [{
        "cocktailId": cid,
        "place": to_text(row.get("地點")),
        "note": to_text(row.get("說明")),
        "lat": to_number_or_raw(row.get("緯度")),
        "lng": to_number_or_raw(row.get("經度")),
        "sources": ctx["resolver"].resolve_many(row.get("來源 URL（| 分隔）"), cid, f"{SHEET_ORIGINS}.來源"),
    } for cid, row in rows(SHEET_ORIGINS, "origins")]
    if skipped:
        report.info(f"影片與起源地略過 {skipped} 筆未發佈酒款")
    return {"schemaVersion": CULTURE_SCHEMA_VERSION, "videos": videos, "origins": origins}


# ---------- 驗證（spec 6.2） ----------

def is_int(value) -> bool:
    return isinstance(value, int) and not isinstance(value, bool)


def is_nonempty_str(value) -> bool:
    return isinstance(value, str) and value.strip() != ""


def is_iso_date(value) -> bool:
    if not isinstance(value, str) or not DATE_RE.match(value):
        return False
    try:
        dt.date.fromisoformat(value)
    except ValueError:
        return False
    return True


def is_https_url(value) -> bool:
    if not isinstance(value, str):
        return False
    parsed = urlparse(value)
    return parsed.scheme == "https" and bool(parsed.netloc) and " " not in value


def check_source(source, item: str, field: str, report: Report) -> None:
    if not isinstance(source, dict):
        report.error(item, field, "來源必須是 {title, url, checkedAt}")
        return
    if not is_nonempty_str(source.get("title")):
        report.error(item, f"{field}.title", "缺來源名稱")
    if not is_https_url(source.get("url")):
        report.error(item, f"{field}.url", f"不是有效的 https 網址：{source.get('url')}")
    if not is_iso_date(source.get("checkedAt")):
        report.error(item, f"{field}.checkedAt", f"缺核對日期或不是 YYYY-MM-DD：{source.get('checkedAt')}")


def check_safe_relative_path(src, item: str, field: str, report: Report) -> bool:
    if not is_nonempty_str(src):
        report.error(item, field, "缺圖片路徑")
        return False
    if urlparse(src).scheme or src.startswith(("/", "\\")) or ".." in Path(src).parts or "\\" in src:
        report.error(item, field, f"必須是站內相對路徑：{src}")
        return False
    return True


def taxonomy_ids(taxonomy: dict) -> dict[str, set]:
    return {group: {i.get("id") for i in taxonomy.get(group, []) if isinstance(i, dict)} for group in TAXONOMY_GROUPS}


def check_taxonomy(taxonomy: dict, report: Report) -> None:
    for group in TAXONOMY_GROUPS:
        items = taxonomy.get(group)
        if not isinstance(items, list):
            report.error("taxonomy", group, "缺字典群組")
            continue
        seen = set()
        for item in items:
            iid = item.get("id") if isinstance(item, dict) else None
            if not is_nonempty_str(iid):
                report.error("taxonomy", group, "有字典項目缺 id")
                continue
            if iid in seen:
                report.error("taxonomy", f"{group}.{iid}", "id 重複")
            seen.add(iid)
            if not is_nonempty_str(item.get("labelZh")):
                report.error("taxonomy", f"{group}.{iid}", "缺中文標籤")


def check_ids_in(values, allowed: set, item: str, field: str, report: Report, required: bool = False) -> None:
    if not isinstance(values, list):
        report.error(item, field, "必須是陣列")
        return
    if required and not values:
        report.error(item, field, "至少要有一個")
    if len(set(values)) != len(values):
        report.error(item, field, "有重複值")
    for value in values:
        if value not in allowed:
            report.error(item, field, f"「{value}」不在詞彙字典")


def check_cocktail(c: dict, tx: dict[str, set], root: Path, report: Report, require_published: bool) -> None:
    cid = c.get("id") if is_nonempty_str(c.get("id")) else "(缺 id)"
    if require_published and c.get("status") != "published":
        report.error(cid, "status", "正式資料只能有 published")
    elif c.get("status") not in ("draft", "published"):
        report.error(cid, "status", f"未知狀態：{c.get('status')}")

    for field in ("nameEn", "nameZh", "intro", "flavorNote", "garnish"):
        if not is_nonempty_str(c.get(field)):
            report.error(cid, field, "必填，不可空白" + ("（無裝飾請填「無」）" if field == "garnish" else ""))
    aliases = c.get("aliases")
    if not isinstance(aliases, list) or not all(is_nonempty_str(a) for a in aliases):
        report.error(cid, "aliases", "必須是字串陣列")

    category = c.get("ibaCategory")
    if category is not None and category not in tx["categories"]:
        report.error(cid, "ibaCategory", f"「{category}」不在詞彙字典 categories")

    check_ids_in(c.get("bases"), tx["bases"], cid, "bases", report, required=True)
    check_ids_in(c.get("collections"), tx["collections"], cid, "collections", report)
    check_ids_in(c.get("aromas"), tx["aromas"], cid, "aromas", report)
    check_ids_in(c.get("mouthfeel"), tx["mouthfeel"], cid, "mouthfeel", report)
    check_ids_in(c.get("families"), tx["families"], cid, "families", report)
    check_ids_in(c.get("techniques"), tx["techniques"], cid, "techniques", report, required=True)

    if c.get("drinkFormat") is not None and c.get("drinkFormat") not in tx["drinkFormats"]:
        report.error(cid, "drinkFormat", f"「{c.get('drinkFormat')}」不在詞彙字典 drinkFormats")
    if c.get("carbonation") not in tx["carbonation"]:
        report.error(cid, "carbonation", f"「{c.get('carbonation')}」不在詞彙字典 carbonation")
    if c.get("glass") not in tx["glassware"]:
        report.error(cid, "glass", f"「{c.get('glass')}」不在詞彙字典 glassware")

    rank = c.get("featuredRank")
    if rank is not None and not (is_int(rank) and rank > 0):
        report.error(cid, "featuredRank", f"必須是正整數或空白：{rank}")

    taste = c.get("taste") if isinstance(c.get("taste"), dict) else {}
    for axis, _ in TASTE_AXES:
        value = taste.get(axis)
        if value is not None and not (is_int(value) and 0 <= value <= 5):
            report.error(cid, f"taste.{axis}", f"必須是 0–5 整數或空白：{value}")

    rating = c.get("rating") if isinstance(c.get("rating"), dict) else {}
    if rating.get("status") not in ("draft", "calibrated"):
        report.error(cid, "rating.status", f"未知狀態：{rating.get('status')}")
    if rating.get("method") not in RATING_METHODS:
        report.error(cid, "rating.method", f"必須是 recipe-estimate 或 tasted：{rating.get('method')}")
    if rating.get("reviewedAt") is not None and not is_iso_date(rating.get("reviewedAt")):
        report.error(cid, "rating.reviewedAt", f"不是 YYYY-MM-DD：{rating.get('reviewedAt')}")
    if rating.get("status") == "calibrated":
        for axis, _ in TASTE_AXES:
            if not is_int(taste.get(axis)):
                report.error(cid, f"taste.{axis}", "已校準但分數空白")
        if not is_nonempty_str(rating.get("notes")):
            report.error(cid, "rating.notes", "已校準但缺評分依據")
        if not is_iso_date(rating.get("reviewedAt")):
            report.error(cid, "rating.reviewedAt", "已校準但缺風味校準日")

    allergens = c.get("allergens") if isinstance(c.get("allergens"), dict) else {}
    if c.get("status") == "published" and allergens.get("status") != "reviewed":
        report.error(cid, "allergens.status", "已發佈酒款的過敏原必須已核對")
    check_ids_in(allergens.get("contains"), tx["allergenTypes"], cid, "allergens.contains", report)
    check_ids_in(allergens.get("check"), tx["allergenTypes"], cid, "allergens.check", report)
    overlap = set(allergens.get("contains") or []) & set(allergens.get("check") or [])
    if overlap:
        report.error(cid, "allergens", f"同一過敏原不能同時是已知含有與需確認：{', '.join(sorted(overlap))}")
    sources = allergens.get("sources")
    if not isinstance(sources, list):
        report.error(cid, "allergens.sources", "必須是陣列")
        sources = []
    if (allergens.get("contains") or allergens.get("check")) and not sources:
        report.error(cid, "allergens.sources", "列了過敏原但沒有來源")
    for i, source in enumerate(sources):
        check_source(source, cid, f"allergens.sources[{i}]", report)

    ingredients = c.get("ingredients")
    if not isinstance(ingredients, list) or not ingredients:
        report.error(cid, "ingredients", "材料不可為空")
        ingredients = []
    for i, ing in enumerate(ingredients, start=1):
        field = f"ingredients[{i}]"
        if not is_nonempty_str(ing.get("name")):
            report.error(cid, f"{field}.name", "缺材料名")
        amount = ing.get("amount")
        if amount is not None and (isinstance(amount, bool) or not isinstance(amount, (int, float)) or amount <= 0):
            report.error(cid, f"{field}.amount", f"必須是正數或空白：{amount}")
        if ing.get("unit") is not None and ing.get("unit") not in tx["units"]:
            report.error(cid, f"{field}.unit", f"「{ing.get('unit')}」不在詞彙字典 units")
        if amount is None and not is_nonempty_str(ing.get("note")):
            report.error(cid, f"{field}.note", "未定量材料要在備註說明份量")
        if not isinstance(ing.get("optional"), bool):
            report.error(cid, f"{field}.optional", f"必須是 true 或 false：{ing.get('optional')}")

    steps = c.get("steps")
    if not isinstance(steps, list) or not steps or not all(is_nonempty_str(s) for s in steps):
        report.error(cid, "steps", "步驟不可為空")

    story = c.get("story")
    if story is not None:
        if not isinstance(story, dict) or not is_nonempty_str(story.get("text")):
            report.error(cid, "story.text", "故事物件缺文字")
        elif not story.get("sources"):
            report.error(cid, "story.sources", "有故事文字就必須有來源")
        else:
            for i, source in enumerate(story["sources"]):
                check_source(source, cid, f"story.sources[{i}]", report)

    if c.get("recipeSource") is None:
        report.error(cid, "recipeSource", "缺 IBA 個別酒譜")
    else:
        check_source(c.get("recipeSource"), cid, "recipeSource", report)

    image = c.get("image") if isinstance(c.get("image"), dict) else {}
    if image.get("type") not in IMAGE_TYPES:
        report.error(cid, "image.type", f"必須是 illustration 或 glassware：{image.get('type')}")
    if not is_nonempty_str(image.get("alt")):
        report.error(cid, "image.alt", "缺替代文字")
    src = image.get("src")
    if check_safe_relative_path(src, cid, "image.src", report):
        if image.get("type") == "glassware" and src != f"images/glassware/{c.get('glass')}.svg":
            report.error(cid, "image.src", f"杯型示意圖應為 images/glassware/{c.get('glass')}.svg")
        if not (root / src).is_file():
            kind = "杯型 SVG" if image.get("type") == "glassware" else "插畫檔"
            report.error(cid, "image.src", f"{kind}不存在：{src}")
    # 插畫載入失敗時網頁改用杯型 SVG，已發佈的插畫酒款也要有這個檔
    if image.get("type") == "illustration" and c.get("status") == "published":
        fallback = f"images/glassware/{c.get('glass')}.svg"
        if not (root / fallback).is_file():
            report.error(cid, "glass", f"後備杯型 SVG不存在：{fallback}")


def check_dataset(cocktails_doc, taxonomy: dict, glossary: dict, culture: dict, root: Path, report: Report) -> None:
    check_taxonomy(taxonomy, report)
    tx = taxonomy_ids(taxonomy)

    if not isinstance(cocktails_doc, dict) or cocktails_doc.get("schemaVersion") != SCHEMA_VERSION:
        report.error("cocktails.json", "schemaVersion", f"必須是 {SCHEMA_VERSION}")
    cocktails = cocktails_doc.get("cocktails") if isinstance(cocktails_doc, dict) else None
    if not isinstance(cocktails, list):
        report.error("cocktails.json", "cocktails", "必須是陣列")
        cocktails = []

    seen_ids: set = set()
    ranks: dict[int, str] = {}
    for c in cocktails:
        cid = c.get("id")
        if not is_nonempty_str(cid) or not SLUG_RE.match(cid):
            report.error(str(cid), "id", "必須是小寫 ASCII slug")
        elif cid in seen_ids:
            report.error(cid, "id", "id 重複")
        seen_ids.add(cid)
        check_cocktail(c, tx, root, report, require_published=True)
        rank = c.get("featuredRank")
        if is_int(rank):
            if rank in ranks:
                report.error(cid, "featuredRank", f"與 {ranks[rank]} 的精選排序 {rank} 衝突")
            ranks.setdefault(rank, cid)

    check_glossary(glossary, seen_ids, report)
    check_culture(culture, seen_ids, report)
    check_milestone(cocktails, tx, report)


def check_glossary(glossary: dict, published_ids: set, report: Report) -> None:
    entries = glossary.get("entries") if isinstance(glossary, dict) else None
    if not isinstance(entries, list):
        report.error("glossary.json", "entries", "必須是陣列")
        return
    seen = set()
    for entry in entries:
        eid = entry.get("id")
        if not is_nonempty_str(eid) or not SLUG_RE.match(eid):
            report.error(str(eid), "id", "詞條 id 必須是小寫 ASCII slug（作為錨點）")
        elif eid in seen:
            report.error(eid, "id", "詞條 id 重複")
        seen.add(eid)
        for field in ("group", "nameZh", "nameEn", "summary"):
            if not is_nonempty_str(entry.get(field)):
                report.error(str(eid), field, "必填，不可空白")
        for cid in entry.get("relatedCocktailIds") or []:
            if cid not in published_ids:
                report.error(str(eid), "relatedCocktailIds", f"「{cid}」不是已發佈酒款")
        for i, source in enumerate(entry.get("sources") or []):
            check_source(source, str(eid), f"sources[{i}]", report)


def check_culture(culture: dict, published_ids: set, report: Report) -> None:
    if not isinstance(culture, dict) or culture.get("schemaVersion") != CULTURE_SCHEMA_VERSION:
        report.error("culture.json", "schemaVersion", f"必須是 {CULTURE_SCHEMA_VERSION}")
        return
    for key in ("videos", "origins"):
        entries = culture.get(key)
        if not isinstance(entries, list):
            report.error("culture.json", key, "必須是陣列")
            continue
        seen = set()
        for entry in entries:
            cid = str(entry.get("cocktailId"))
            if cid not in published_ids:
                report.error(cid, f"{key}.cocktailId", "不是已發佈酒款")
            if cid in seen:
                report.error(cid, f"{key}.cocktailId", "同一款重複")
            seen.add(cid)
            if key == "videos":
                check_video(entry, cid, report)
            else:
                check_origin(entry, cid, report)


def check_video(entry: dict, cid: str, report: Report) -> None:
    youtube_id = entry.get("youtubeId")
    if not isinstance(youtube_id, str) or not YOUTUBE_ID_RE.match(youtube_id):
        report.error(cid, "videos.youtubeId", f"不是有效的 YouTube 影片 id：{youtube_id}")
    iba_url = entry.get("ibaUrl")
    if not isinstance(iba_url, str) or not IBA_RECIPE_RE.match(iba_url):
        report.error(cid, "videos.ibaUrl", f"不是 IBA 酒譜頁：{iba_url}")
    if not is_iso_date(entry.get("checkedAt")):
        report.error(cid, "videos.checkedAt", f"缺核對日期或不是 YYYY-MM-DD：{entry.get('checkedAt')}")


def check_origin(entry: dict, cid: str, report: Report) -> None:
    for field in ("place", "note"):
        if not is_nonempty_str(entry.get(field)):
            report.error(cid, f"origins.{field}", "必填，不可空白")
    for field, limit in (("lat", 90), ("lng", 180)):
        value = entry.get(field)
        if isinstance(value, bool) or not isinstance(value, (int, float)) or abs(value) > limit:
            report.error(cid, f"origins.{field}", f"必須是 -{limit} 到 {limit} 的數字：{value}")
    sources = entry.get("sources")
    if not isinstance(sources, list) or not sources:
        report.error(cid, "origins.sources", "至少一個來源")
        return
    for i, source in enumerate(sources):
        check_source(source, cid, f"origins.sources[{i}]", report)


def check_milestone(cocktails: list, tx: dict[str, set], report: Report) -> None:
    total = len(cocktails)
    if total == 0:
        report.info("目前沒有已發佈酒款")
        return
    per_category: dict = {}
    for c in cocktails:
        per_category[c.get("ibaCategory")] = per_category.get(c.get("ibaCategory"), 0) + 1
    summary = "、".join(f"{k}: {v}" for k, v in sorted(per_category.items(), key=lambda kv: str(kv[0])))
    for milestone, each in MILESTONES:
        if total == milestone:
            wrong = [k for k in tx["categories"] if per_category.get(k, 0) != each]
            if wrong:
                report.warn("cocktails.json", "里程碑", f"已發佈 {total} 款，但各類應為 {each} 款（{summary}）")
            else:
                report.info(f"已發佈 {total} 款，符合 {milestone} 款里程碑（各類 {each}）")
            return
    next_milestone = next((m for m, _ in MILESTONES if m > total), None)
    if next_milestone:
        report.info(f"已發佈 {total} 款（{summary}），尚未達到 {next_milestone} 款里程碑")
    else:
        report.warn("cocktails.json", "里程碑", f"已發佈 {total} 款，超過 54 款上限")
