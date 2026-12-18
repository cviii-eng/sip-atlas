# 執行順序

「誰」欄：你＝人工確認，CD＝Claude Design，GPT＝ChatGPT，CC＝Claude Code。

| 順序 | 誰 | 做什麼 | 完成條件 |
|---|---|---|---|
| 1 | 你 | 複核 daiquiri、negroni、mojito 的工作簿資料，改好審核狀態與「已發佈」 | 三款都通過 |
| 2 | CD | 圖鑑、風味探索、詳情三頁，390px 與 1440px | 你確認視覺方向 |
| 2 | CC | `01-data-pipeline.md`，可與設計同時做 | 三款輸出成 JSON 且驗證通過 |
| 2 | GPT | 三款種子插畫，見 `../illustrations.md` | 與母圖並排後風格一致 |
| 3 | CC | `02-core-flow.md` | 圖鑑 → 詳情 → 收藏可操作 |
| 4 | CC | `03-deploy.md` | 繳交資料夾可用 |
| 5 | CC | `04-finder.md` | 推薦結果與理由正確 |
| 6 | CD | 首頁、知識、收藏三頁 | 沿用同一套元件 |
| 7 | CC | `05-home-basics.md` | 六頁都能使用 |
| 8 | 你、GPT | 複核其餘 9 款與插畫 | 12 款通過審核 |
| 9 | CC | `06-twelve-drinks.md` | 12 款上線 |
| 10 | Codex 或新的 CC 對話 | `07-review.md` | 問題已修正並重測 |
| 11 | CC | `09-course-components.md` | 課程要求的元件、影片與地圖可用 |
| 12 | CC | `08-delivery.md` | 可以繳交 |

完成 12 款後，有時間再以同樣方式擴充到 30、54 款。

## 第 1 步怎麼複核

在 `content/sip-atlas.xlsx` 對照 IBA 原頁看三款的材料、步驟、分數、文案，修改後調整這些欄位：

| 欄位 | 改成 |
|---|---|
| 配方校對、風味校準、短介校對 | 已完成 |
| 風味校準日 | 當天日期 |
| 過敏原審核 | 已核對 |
| 發佈 | 已發佈 |

`圖像類型` 先保持 `glassware`，插畫通過後再改。

## 每次怎麼交代 Claude Code

```text
請執行 docs/tasks/01-data-pipeline.md。
先讀文件並列出計畫，等我確認再動手。
```

每個任務開新的對話，完成並確認後 commit。

## Claude Design 完成後
1. 確認三頁的手機版和桌機版
2. 匯出 standalone HTML 或 .zip，另存 390px 與 1440px 截圖
3. 放進 `docs/references/prototype/`
4. 請 Claude Code 執行任務 02。它會先列出元件對照表，你確認後才寫成 Bootstrap 頁面

原型只供版面參考，資料和行為以 `spec.md` 為準。
