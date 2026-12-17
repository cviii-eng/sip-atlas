# 01 資料轉換與驗證

## 目標
從 `content/sip-atlas.xlsx` 產生網站用的 JSON。這次不做頁面。

## 工作
1. 寫 `scripts/export-workbook.py`，依 `docs/data-mapping.md` 輸出 `data/cocktails.json`、`taxonomy.json`、`glossary.json`
2. 寫 `scripts/validate-data.py`，檢查 spec 第 6.2 節列出的規則，有錯時印出 id、欄位、原因並回傳非零代碼
3. 在 `validate-data.py` 加上 `--workbook`，直接檢查 12 款草稿缺什麼，不要求已發佈
4. 執行 `node --test tests/recommend.test.mjs`，確認 12 個測試通過。`js/recommend.js` 已提供，不另外重寫

## 不做
- 不修改工作簿
- 不把草稿輸出成已發佈資料

## 驗收
- 沒有已發佈酒款時，輸出空陣列並清楚提示
- 三款種子標為已發佈後，JSON 正好 3 款，材料、步驟順序與工作簿相同
- 空白分數輸出 `null`，0 保持 0
- 用暫存副本故意放入重複 id、未知香氣、分數 6，各自會失敗
- 已發佈酒款缺少杯型 SVG 或插畫檔時，驗證失敗
