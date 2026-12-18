# Sip Atlas 專案規則

## 先讀
- `docs/spec.md`：產品、資料契約、推薦規則、驗收
- `docs/design.md`：色票、字體、元件、RWD、插畫
- `docs/data-mapping.md`：工作簿欄位如何對應 JSON
- `docs/tasks/`：分階段任務。一次只做被指定的那一份

## 技術
- 靜態多頁網站：HTML、Bootstrap 5.3（固定同一版本）、原生 JavaScript ES modules、JSON、localStorage
- 不加框架、打包工具、後端或 API key
- 所有路徑用相對路徑，要能在老師個人空間的 `/~student/project/` 子目錄運作
- 顏色、間距、字體只用 `css/style.css` 的 `--atlas-*` 變數

## 資料
- `content/sip-atlas.xlsx` 是唯一資料來源。`data/*.json` 由腳本產生，不手改
- 不修改工作簿裡的配方、分數、審核狀態。發現問題就列出來
- 不補造配方、分數、過敏原、故事或來源。缺資料就回報
- 空白分數是 `null`，和 0 不同
- 酒款 id 上線後不改

## 工作方式
- 先列計畫，等使用者確認再動手
- 不做任務範圍外的功能
- 程式註解只寫必要原因，不逐行說明
- 用 `textContent` 和 DOM API 顯示資料，不把網址參數插進 HTML
- 完成後實際執行檢查，分開回報「測過」和「沒測」
- 使用者確認後才 commit，一個任務一個 commit

## 指令
- 安裝：`python -m pip install -r requirements.txt`
- 本機預覽：`python -m http.server 8000`，開 http://localhost:8000/
- 備用預覽（Node）：`node scripts/serve.mjs [資料夾] [埠]`，開 http://127.0.0.1:8000/
- 輸出資料：`python scripts/export-workbook.py`
- 驗證資料：`python scripts/validate-data.py`
- 轉換插畫：`python scripts/optimize-images.py`（首頁主圖加 `--hero`）
- 產生繳交資料夾：`python scripts/build-submission.py`（輸出 `dist/project/`）
- 資料流程測試：`python -m unittest tests/test_data_pipeline.py -v`
- 推薦測試：`node --test tests/recommend.test.mjs`
- 搜尋測試：`node --test tests/search.test.mjs`
- 詞條連結測試：`node --test tests/glossary.test.mjs`
- 探索頁還原測試：`node --test tests/finder-state.test.mjs`
