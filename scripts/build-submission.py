"""產生繳交用的 dist/project/，只放網站執行需要的檔案。

步驟：工作簿輸出 JSON → 驗證資料 → 複製檔案 → 檢查路徑與引用。任何一步失敗就停止並回傳 1。
用法：python scripts/build-submission.py [--out dist/project]
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT = ROOT / "dist" / "project"

PAGES = ["index.html", "library.html", "cocktail.html", "favorites.html", "finder.html", "basics.html",
         "culture.html"]
# Bootstrap 與 Leaflet 的授權要求散布時附上 LICENSE。
EXTRA_FILES = ["vendor/bootstrap/LICENSE", "vendor/leaflet/LICENSE"]
TEXT_SUFFIXES = {".html", ".css", ".js", ".json", ".svg"}
ASSET_SUFFIXES = r"html|js|mjs|json|css|svg|webp|png|jpe?g|gif|ico|woff2?"
EXTERNAL_SCHEMES = {"http", "https", "mailto", "tel", "data"}

# 部署後不該出現的本機或站台根目錄寫法。
ABSOLUTE_PATTERNS = [
    (re.compile(r"""(?:href|src|action)\s*=\s*["']\s*/(?!/)"""), "以 / 開頭的屬性"),
    (re.compile(r"""url\(\s*["']?/(?!/)"""), "以 / 開頭的 url()"),
    (re.compile(r"""\b(?:fetch|import)\s*\(\s*["'`]/(?!/)"""), "以 / 開頭的 fetch/import"),
    (re.compile(r"""from\s+["']/"""), "以 / 開頭的 import"),
    (re.compile(r"file:/", re.I), "file: 網址"),
    (re.compile(r"\b[A-Za-z]:[\\/](?:Users|sip|Program)", re.I), "Windows 磁碟路徑"),
    (re.compile(r"\b(?:localhost|127\.0\.0\.1)\b"), "本機網址"),
]


def run_step(label: str, args: list[str]) -> None:
    print(f"== {label}", flush=True)
    result = subprocess.run([sys.executable, *args], cwd=ROOT)
    if result.returncode != 0:
        raise SystemExit(f"{label}失敗（結束碼 {result.returncode}），停止打包。")


def collect_files() -> list[str]:
    """從各頁的引用、JS 的 import 鏈與資料推導檔案，尚未接上頁面的模組和資料不放。"""
    files = list(PAGES) + list(EXTRA_FILES)
    scripts: list[str] = []
    for page in PAGES:
        parser = RefParser()
        parser.feed((ROOT / page).read_text(encoding="utf-8"))
        for ref in parser.refs:
            target = classify(ref)
            if target and not target.endswith(".html"):
                files.append(target)
                if target.endswith(".js") and not target.startswith("vendor/"):
                    scripts.append(target)
                if target.endswith(".css"):
                    files += css_assets(target, (ROOT / target).read_text(encoding="utf-8"))

    seen: set[str] = set()
    while scripts:
        rel = scripts.pop()
        if rel in seen:
            continue
        seen.add(rel)
        text = (ROOT / rel).read_text(encoding="utf-8")
        for match in re.finditer(r"""(?:from|import)\s*\(?\s*["']([^"']+)["']""", text):
            scripts.append(resolve(ROOT, os.path.dirname(rel), match.group(1)) or match.group(1))
        # data.js 以 fetchJson("名稱.json") 讀 data/ 下的檔案。
        for match in re.finditer(r"""fetchJson\(\s*["']([\w.-]+\.json)["']""", text):
            files.append(f"data/{match.group(1)}")
    files += sorted(seen)

    doc = json.loads((ROOT / "data/cocktails.json").read_text(encoding="utf-8"))
    for cocktail in doc["cocktails"]:
        if cocktail.get("status") != "published":
            continue
        src = (cocktail.get("image") or {}).get("src")
        if src:
            files.append(src)
        # 插畫載入失敗時改用杯型圖，所以每款都要帶。
        if cocktail.get("glass"):
            files.append(f"images/glassware/{cocktail['glass']}.svg")
    return sorted(set(files))


def css_assets(rel: str, text: str) -> list[str]:
    """樣式表 url() 與 @import 指到的檔案，路徑換成相對於網站根目錄。"""
    found = []
    for match in re.finditer(r"""url\(\s*["']?([^"')]+)["']?\s*\)|@import\s+["']([^"']+)["']""", text):
        target = classify(match.group(1) or match.group(2))
        if target:
            found.append(os.path.normpath(os.path.join(os.path.dirname(rel), target)).replace("\\", "/"))
    return found


def copy_files(files: list[str], out: Path) -> list[str]:
    errors = []
    if out.exists():
        shutil.rmtree(out)
    for rel in files:
        source = ROOT / rel
        if not exact_case_exists(ROOT, rel):
            errors.append(f"來源缺檔或大小寫不符：{rel}")
            continue
        target = out / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
    return errors


def exact_case_exists(base: Path, rel: str) -> bool:
    """Windows 不分大小寫，所以逐層比對實際檔名。"""
    current = base
    for part in Path(rel).parts:
        if part in ("", "."):
            continue
        if part == "..":
            return False
        try:
            names = os.listdir(current)
        except (FileNotFoundError, NotADirectoryError):
            return False
        if part not in names:
            return False
        current = current / part
    return current.is_file()


class RefParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[str] = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("href", "src", "action", "poster") and value:
                self.refs.append(value)
            elif name == "srcset" and value:
                self.refs += [part.strip().split(" ")[0] for part in value.split(",") if part.strip()]


def classify(ref: str) -> str | None:
    """回傳 None 表示不是本站檔案引用（外部網址、錨點）。"""
    ref = ref.strip()
    if not ref or ref.startswith("#"):
        return None
    parts = urlsplit(ref)
    if parts.scheme.lower() in EXTERNAL_SCHEMES or ref.startswith("//"):
        return None
    return parts.path


def resolve(out: Path, from_dir: str, path: str) -> str | None:
    joined = os.path.normpath(os.path.join(from_dir, path)).replace("\\", "/")
    if joined.startswith("..") or os.path.isabs(joined):
        return None
    return joined


def check_ref(out: Path, owner: str, from_dirs: list[str], path: str, errors: list[str], used: set[str]) -> None:
    if path.startswith(("/", "\\")):
        errors.append(f"{owner}：絕對路徑 {path}")
        return
    for from_dir in from_dirs:
        rel = resolve(out, from_dir, path)
        if rel and exact_case_exists(out, rel):
            used.add(rel)
            return
    errors.append(f"{owner}：引用不存在或大小寫不符 {path}")


def check_output(out: Path) -> tuple[list[str], list[str], set[str]]:
    errors: list[str] = []
    externals: set[str] = set()
    used: set[str] = set(PAGES)
    all_files = sorted(p.relative_to(out).as_posix() for p in out.rglob("*") if p.is_file())

    for rel in all_files:
        path = out / rel
        if rel.startswith("vendor/") and path.suffix == ".css":
            for target in css_assets(rel, path.read_text(encoding="utf-8")):
                check_ref(out, rel, [""], target, errors, used)
        if path.suffix not in TEXT_SUFFIXES or rel.startswith("vendor/"):
            continue
        text = path.read_text(encoding="utf-8")
        for pattern, label in ABSOLUTE_PATTERNS:
            for match in pattern.finditer(text):
                line = text.count("\n", 0, match.start()) + 1
                errors.append(f"{rel}:{line}：{label}")
        here = os.path.dirname(rel)

        if path.suffix == ".html":
            parser = RefParser()
            parser.feed(text)
            for ref in parser.refs:
                target = classify(ref)
                if target is None:
                    if ref.startswith(("http:", "https:", "//")):
                        externals.add(ref.split("?")[0])
                    continue
                check_ref(out, rel, [here], target, errors, used)

        elif path.suffix == ".css":
            for target in css_assets(rel, text):
                check_ref(out, rel, [""], target, errors, used)

        elif path.suffix == ".js":
            for match in re.finditer(r"""(?:from|import)\s*\(?\s*["']([^"']+)["']""", text):
                check_ref(out, rel, [here], match.group(1), errors, used)
            # 其他字串：頁面連結相對於頁面，assetUrl 相對於根目錄，fetchJson 的檔名相對於 data/。
            for match in re.finditer(rf"""["'`]([^"'`$\s{{}}]+\.(?:{ASSET_SUFFIXES}))(?:[?#][^"'`]*)?["'`]""", text):
                target = classify(match.group(1))
                if target:
                    check_ref(out, rel, [here, "", "data"], target, errors, used)
            # 動態組出的路徑在下方用資料逐款檢查。

    doc = json.loads((out / "data/cocktails.json").read_text(encoding="utf-8"))
    for cocktail in doc["cocktails"]:
        owner = f"data/cocktails.json#{cocktail.get('id')}"
        src = (cocktail.get("image") or {}).get("src")
        if src:
            check_ref(out, owner, [""], src, errors, used)
        if cocktail.get("glass"):
            check_ref(out, owner, [""], f"images/glassware/{cocktail['glass']}.svg", errors, used)

    unused = [f for f in all_files if f not in used and not f.endswith("LICENSE")]
    if unused:
        errors.append("沒有被任何頁面或資料引用的檔案：" + "、".join(unused))
    return errors, sorted(externals), set(all_files)


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description="產生繳交用的網站資料夾")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args()
    out = args.out.resolve()

    run_step("工作簿輸出 JSON", ["scripts/export-workbook.py"])
    run_step("驗證資料", ["scripts/validate-data.py"])

    print("== 複製網站檔案")
    files = collect_files()
    errors = copy_files(files, out)
    if errors:
        print("\n".join(errors))
        return 1

    print("== 檢查路徑與引用")
    errors, externals, all_files = check_output(out)
    if errors:
        print("\n".join(errors))
        print(f"檢查失敗：{len(errors)} 個問題")
        return 1

    total = sum((out / f).stat().st_size for f in all_files)
    print(f"輸出：{out}")
    print(f"檔案數：{len(all_files)}，總大小：{total:,} bytes（{total / 1024:.1f} KiB）")
    if externals:
        print("外部資源（需要網路）：" + "、".join(externals))
    return 0


if __name__ == "__main__":
    sys.exit(main())
