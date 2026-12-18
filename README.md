# Sip Atlas｜經典調酒風味圖鑑

結合風味推薦、IBA 經典調酒圖鑑、調酒知識、調酒文化與收藏的靜態網站。

**正式網址：https://drchao.nuk.edu.tw/~a1126150/project/**

## 目前狀態
共七頁、54 款酒（三個 IBA 分類各 18 款）、54 張酒款插畫、41 條知識詞條、53 支影片、8 個起源地。酒款故事目前 0 篇。

正式網址目前還是 12 款版本，54 款版本在 `dist/project/`，待上傳。

課程要求對應的頁面與行號見 [docs/course-requirements.md](docs/course-requirements.md)。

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
網站放在老師提供的個人空間，資料夾名稱 `project`，首頁 `index.html`。GitHub 只作備份，不使用 GitHub Pages。

1. 執行 `python scripts/build-submission.py`
   - 先從工作簿輸出 JSON 並驗證，有錯就停止
   - 只把網站執行需要的檔案複製到 `dist/project/`（尚未接上頁面的模組和資料不放）
   - 檢查沒有絕對路徑、檔名大小寫和引用一致、沒有連到未包含的檔案，最後列出檔案數和總大小
2. 內容有更新時，把整個 `dist/project/` 資料夾重新上傳到個人空間

`dist/` 由腳本產生，不進 git。

## 資料夾
| 位置 | 內容 |
|---|---|
| `content/sip-atlas.xlsx` | 唯一資料來源 |
| `data/` | 腳本產生的 JSON |
| `art/originals/` | ChatGPT 產生的原圖 |
| `images/cocktails/` | 網頁使用的 WebP |
| `docs/` | 規格、設計、任務、參考圖 |

## 資料來源
| 內容 | 來源 |
|---|---|
| 酒譜、分類 | IBA（國際調酒師協會）官方網站，每款詳情頁附原頁連結與核對日期 |
| 四軸風味分數 | 本站依配方估計，不是 IBA 評分，也不是實測數值 |
| 知識詞條 | 來源列在調酒知識頁最下方 |
| 影片 | YouTube 影片，內嵌播放 |
| 起源地 | Wikipedia 與 The Spirits Business，連結列在起源地圖下方 |
| 地圖 | Leaflet，底圖來自 OpenStreetMap |
| 字體 | Google Fonts |
| 版面元件 | Bootstrap 5.3.9，檔案放在 `vendor/` |

資料統一整理在 `content/sip-atlas.xlsx`，再由腳本轉成 JSON。

## AI 使用範圍
| 工具 | 用在哪裡 |
|---|---|
| ChatGPT | 生成酒款插畫原圖，再由腳本轉成網頁用的 WebP |
| Claude Design | 製作頁面原型與版面 |
| Claude Code | 撰寫網頁、JavaScript、資料腳本、測試與文件 |
| Claude | 依 IBA 配方與所列來源，起草酒款文案、風味分數與知識詞條，再由作者複核 |

沒有使用 Codex。

網站執行時不呼叫 AI。風味推薦是固定的計算公式，同樣的偏好會得到同樣的結果。

## 測試紀錄
### 54 款版本：2026-12-19，本機的 `dist/project/`
以電腦版 Chrome（無頭模式）自動操作。

- 資料流程測試 22 項：21 項通過、1 項略過。略過的是「空白分數輸出為 null」，因為 54 款都已填分數，工作簿沒有空白列可測
- JavaScript 測試 34 項全部通過
- 七頁在 360、390、768、992、1024、1200、1440px 寬，沒有水平捲動或壞圖
- 54 款酒的直達網址都能開啟並顯示插畫；圖鑑 5 頁，最後一頁 6 款
- 影片的分類按鈕、清單展開與收合、選片後回到播放器、切換頁籤時停止，在上述寬度（1024px 除外）與 844×390 手機橫向都正常
- 53 支影片逐一播放：本機 48 支成功；其餘 5 支在本機被 YouTube 拒絕，改在正式網址的頁面內嵌測試，5 支都能播放
- 風味探索的一組偏好，計算過程見課程要求對照表
- 上述頁面操作期間沒有未處理的 JavaScript 錯誤

### 12 款版本：2026-12-19，正式網址
下列項目當時測過，54 款版本沒有重測：

- 搜尋、篩選、重新整理、瀏覽器上一頁與下一頁
- 收藏、重新整理後保留、兩個分頁同步、清空、瀏覽器無法儲存時的提示
- 下拉選單的鍵盤與觸控操作；輪播的按鈕與滑動，且不會自動播放
- 起源地圖的底圖與說明視窗
- 插畫讀取失敗時改顯示杯型圖

### 沒測
- 54 款版本在正式網址的狀況，上傳後要再檢查
- 實體手機和平板。手機寬度與觸控是用 Chrome 模擬
- Safari、Firefox、Edge
- 螢幕閱讀器，以及只用鍵盤走完全站
- 風味探索的其他偏好組合沒有逐一操作，計算規則由推薦測試檢查
- 瀏覽器的 200% 縮放
- 文字對比的逐項量測
- 完全斷網時的備用展示，以及報告教室的電腦、網路與投影機

## 已知限制
- Paloma 沒有 IBA 官方影片，所以影片是 53 支
- 用本機預覽或備用展示時，Clover Club、Sidecar、Moscow Mule、Bee’s Knees、Caipirinha 的影片會被 YouTube 拒絕內嵌播放，要按「在 YouTube 觀看」
- 酒款故事還沒有內容，詳情頁不顯示故事區塊；依規格要有獨立來源才發布
- 54 款酒中只有 8 款有起源地
- 收藏只存在目前的瀏覽器，換裝置或清除瀏覽資料就會消失
- 影片、地圖底圖與網路字體需要連線；影片若被 YouTube 下架就無法播放
- 網站內容靠 JavaScript 讀取，停用 JavaScript 時看不到酒款
- 過敏原資訊依配方整理，實際成分會因品牌不同，不能當作安全保證
- 插畫由 AI 生成，與實際成品可能不同
