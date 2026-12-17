# 02 圖鑑、詳情、收藏

## 前置
- 01 完成，三款種子已發佈
- `docs/references/prototype/` 有確認過的設計。沒有時依 `design.md` 實作並告知使用者

## 先整理原型
1. 讀原型的 HTML、畫面和 `design.md`
2. 建立 `docs/component-map.md`，每列寫：原型元件、使用頁面、Bootstrap 元件與 class、需要的 `--atlas-*` 變數、負責的 JS 檔
3. 列出原型與 `spec.md`、`design.md` 不同的地方
4. 停下來讓使用者確認，再開始寫頁面

原型只取版面與樣式。不要把原型的整份 HTML、內嵌樣式或假資料直接貼進網站。

## 工作
1. 固定一個 Bootstrap 5.3.x 版本，放進 `vendor/`
2. 建立 `css/style.css`，先放色票與 Bootstrap 覆寫，再做共用導覽列與頁尾
3. 建立 `data.js`、`cards.js`、`storage.js`、`search.js`。酒卡只在 `cards.js` 寫一次，各頁共用；`search.js` 不碰 DOM，並加 `tests/search.test.mjs`
4. 完成 `library.html`、`cocktail.html`、`favorites.html`
5. 沒有插畫的酒款使用 `images/glassware/` 已提供的 SVG，圖上不加文字，只在 alt 寫「古典杯示意圖」等
6. 其他頁面的導覽連結先指向簡單頁面，標示「製作中」；`basics.html` 先放 `#about`、`#flavors` 錨點
7. 頁尾照原型，另加「關於本站」連到 `basics.html#about`

## 驗收
- 圖鑑 → 詳情 → 收藏 → 重新整理後收藏仍在
- 搜尋中文名、英文名、別名都找得到；篩選條件可由網址還原
- 無效 id、零結果、資料讀取失敗、空收藏都有對應畫面
- 360、390、768、992、1200、1440px 無橫向捲動
- 鍵盤可操作篩選抽屜和收藏鍵
- 頁尾有未滿 18 歲、飲酒過量、酒後不開車三項提醒，以及「關於本站」連結
- `node --test tests/search.test.mjs` 通過
