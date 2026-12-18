# Sip Atlas｜經典調酒風味圖鑑

結合風味推薦、IBA 經典調酒圖鑑、調酒知識、調酒文化與收藏的靜態網站。

## 目前狀態
已有：規格、設計規範、54 款製作清單、29 條已複核的知識詞條、資料轉換與驗證腳本、推薦與搜尋模組及測試、5 個杯型示意圖、12 款插畫 WebP、12 支 IBA 影片與 8 個起源地、七頁網站。網站已發佈 12 款，三個 IBA 分類各 4 款。
尚未完成：上傳到老師的個人空間。

## 第一次使用
1. 安裝 VS Code、Python 3、Node.js、Git
2. 用 VS Code 開啟這個資料夾，安裝 Claude Code 擴充功能
3. 在終端機執行 `python -m pip install -r requirements.txt`
4. 執行下方「測試」的五組指令，應全部通過
5. 從 `docs/tasks/00-overview.md` 開始

## 測試
| 測試 | 指令 |
|---|---|
| 資料流程（工作簿 → JSON → 驗證） | `python -m unittest tests/test_data_pipeline.py -v` |
| 推薦 | `node --test tests/recommend.test.mjs` |
| 搜尋 | `node --test tests/search.test.mjs` |
| 知識詞條連結 | `node --test tests/glossary.test.mjs` |
| 探索頁還原 | `node --test tests/finder-state.test.mjs` |

四組 JS 測試也可用 `npm test` 一次執行。

## 本機預覽
`python -m http.server 8000`，再開 http://localhost:8000/

直接點兩下 HTML 會讀不到 JSON。

### 報告當天的備用展示
個人空間連不上時，用電腦上的 Node.js 直接展示繳交版本，不需安裝套件：

1. 先執行 `python scripts/build-submission.py`，確認 `dist/project/` 是最新的
2. 執行 `node scripts/serve.mjs dist/project`
3. 開 http://127.0.0.1:8000/ ，結束時按 Ctrl+C

埠被占用時在最後加其他號碼，例如 `node scripts/serve.mjs dist/project 8080`。不加參數時展示專案根目錄。只有本機能連線；字體、影片與地圖底圖仍需要網路。

## 繳交
最後上傳到老師提供的個人空間，資料夾名稱 `project`，首頁 `index.html`，網址形如 `/~student/project/`。GitHub 只作備份，不使用 GitHub Pages。

1. 執行 `python scripts/build-submission.py`
   - 先從工作簿輸出 JSON 並驗證，有錯就停止
   - 只把網站執行需要的檔案複製到 `dist/project/`（尚未接上頁面的模組和資料不放）
   - 檢查沒有絕對路徑、檔名大小寫和引用一致、沒有連到未包含的檔案，最後列出檔案數和總大小
2. 把整個 `dist/project/` 資料夾上傳到個人空間

`dist/` 由腳本產生，不進 git。

## 資料夾
| 位置 | 內容 |
|---|---|
| `content/sip-atlas.xlsx` | 唯一資料來源 |
| `data/` | 腳本產生的 JSON |
| `art/originals/` | ChatGPT 產生的原圖 |
| `images/cocktails/` | 網頁使用的 WebP |
| `docs/` | 規格、設計、任務、參考圖 |
