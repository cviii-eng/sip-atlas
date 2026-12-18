# 課程要求對照表

正式網址：https://drchao.nuk.edu.tw/~a1126150/project/

- 行號以 2026-12-19 的版本為準，點連結可直接跳到該行。
- 卡片、輪播、分頁等內容由 JavaScript 讀取 JSON 後產生，HTML 只留容器，所以同時列出兩邊的位置。
- 在瀏覽器「檢視原始碼」看不到這些內容，要用開發者工具的 Elements 看。

## 逐項對照

| 要求 | 用在哪一頁 | 怎麼操作 | 檔案與行號 |
|---|---|---|---|
| 導覽列 | 七頁都有 | 992px 以上橫向排列，以下收成選單鍵 | [index.html 18–47](../index.html#L18-L47)；`culture.html` 在 19–48 行，其餘五頁同樣是 18–47 行 |
| 下拉式選單 | 七頁導覽列的「調酒圖鑑」 | 點開後選全部酒款或三個 IBA 分類 | [index.html 31–39](../index.html#L31-L39)；`culture.html` 在 32–40 行，其餘五頁同樣是 31–39 行 |
| 輪播 | 首頁「精選酒款」 | 按左右鍵、圓點，或在手機左右滑；不自動播放 | 容器 [index.html 65](../index.html#L65)；產生 [js/home.js 31–77](../js/home.js#L31-L77)；樣式 [css/style.css 289–307](../css/style.css#L289-L307) |
| 面板（可收合） | 調酒知識 | 點詞條標題展開或收合，共 41 條 | 容器 [basics.html 67–86](../basics.html#L67-L86)；產生 [js/basics.js 38–61](../js/basics.js#L38-L61) |
| 面板（側邊滑出） | 調酒圖鑑，992px 以下 | 按「篩選」滑出條件面板 | 面板 [library.html 67–77](../library.html#L67-L77)；按鈕 [library.html 82–85](../library.html#L82-L85) |
| 頁籤 | 調酒文化 | 切換「影片」與「起源地圖」 | 頁籤 [culture.html 57–60](../culture.html#L57-L60)；內容 [culture.html 61–95](../culture.html#L61-L95) |
| 卡片 | 調酒圖鑑、風味探索、酒款詳情、收藏 | 點卡片進酒譜，點愛心收藏 | 卡片 [js/cards.js 177–204](../js/cards.js#L177-L204)；圖鑑呼叫處 [js/library.js 220](../js/library.js#L220) |
| 圖片展示 | 首頁主圖、分類縮圖、輪播；圖鑑與詳情的酒款插畫 | 圖片讀取失敗時改顯示杯型圖 | 主圖 [index.html 61–63](../index.html#L61-L63)；酒款圖片 [js/cards.js 60–81](../js/cards.js#L60-L81) |
| 影片 | 調酒文化「影片」頁籤 | 先選 IBA 分類，再從清單選酒款，按播放，共 53 支 YouTube 影片；992px 以下清單預設收合 | 播放器 [culture.html 65](../culture.html#L65)；分類與清單 [culture.html 69–76](../culture.html#L69-L76)；播放 [js/culture.js 19–30](../js/culture.js#L19-L30)；切換分類 [js/culture.js 83–100](../js/culture.js#L83-L100) |
| 地理資訊 | 調酒文化「起源地圖」頁籤 | 點地圖標記看地點與說明，共 8 款酒 | 容器 [culture.html 84](../culture.html#L84)；地圖 [js/culture.js 142–183](../js/culture.js#L142-L183) |
| 分頁 | 調酒圖鑑下方 | 每頁 12 款，54 款共 5 頁 | 容器 [library.html 98–100](../library.html#L98-L100)；按鈕 [js/library.js 174–199](../js/library.js#L174-L199)；計算 [js/search.js 83](../js/search.js#L83) |
| RWD | 七頁都有 | 圖鑑卡片手機 1 欄、平板 2 欄、1200px 起 3 欄 | viewport [index.html 5](../index.html#L5)；卡片欄數 [js/cards.js 206](../js/cards.js#L206)；斷點例 [css/style.css 187](../css/style.css#L187) |
| 作者自我介紹 | 七頁導覽列與頁尾的「關於作者」 | 在新分頁開啟[個人介紹頁](https://drchao.nuk.edu.tw/~a1126150/homework/myself.html) | 導覽列 [index.html 43](../index.html#L43)；頁尾 [index.html 83](../index.html#L83) |

補充：
- 「面板」列出兩種：可收合的 Accordion，以及側邊滑出的 Offcanvas。
- 自我介紹頁是先前的作業，放在 `homework/`，不在這個專案資料夾裡。

## 其他 Bootstrap 5.3 元件

| 元件 | 用途 | 頁面 |
|---|---|---|
| Breadcrumb | 首頁／調酒圖鑑／酒名 | 酒款詳情 |
| Progress | 酸、甜、苦、酒感的分數 | 酒款詳情 |
| List group | 材料清單、影片清單 | 酒款詳情、調酒文化 |
| Range、Select、Checkbox、Radio | 偏好設定、篩選與排序 | 風味探索、調酒圖鑑 |
| Collapse | 展開同分的酒款；992px 以下展開或收合影片清單 | 風味探索、調酒文化 |
| Button group | 影片的三個 IBA 分類按鈕 | 調酒文化 |
| Badge | 分類、基酒、香氣 | 卡片、酒款詳情 |
| Toast | 收藏與復原訊息 | 有收藏鍵的頁面 |
| Alert、Spinner、Placeholder | 錯誤提示與載入中 | 讀取資料的頁面 |

## 推薦分數計算示範

偏好：苦 4、酒感 4、酸與甜不拘、香氣選草本、基酒不限。

分數 = 各軸差距的平均 + 沒命中的香氣比例。分數越低越接近，不拘的軸不計算。

| 酒款 | 苦 | 酒感 | 口味差距平均 | 草本 | 分數 |
|---|---:|---:|---:|---|---:|
| Negroni | 4 | 4 | (0 + 0) ÷ 2 = 0 | 有，+0 | 0 |
| Boulevardier | 3 | 4 | (1 + 0) ÷ 2 = 0.5 | 有，+0 | 0.5 |
| Jungle Bird | 3 | 3 | (1 + 1) ÷ 2 = 1 | 有，+0 | 1 |

前三名是 Negroni、Boulevardier、Jungle Bird。第四名起的分數是 1.5，和第三名沒有同分，所以不會出現「同樣接近」的展開區塊。這組結果已在本機的繳交版本操作確認，計算在 [js/recommend.js 31–60](../js/recommend.js#L31-L60)，排序與同分在 [117–124](../js/recommend.js#L117-L124)。
