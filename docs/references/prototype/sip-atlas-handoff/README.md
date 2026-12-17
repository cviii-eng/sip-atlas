# Sip Atlas 設計交付

設計定稿，2026-12-18。搭配 spec.md（功能、資料）與 design.md v1.2（視覺）使用。兩份文件和這裡不同時，以「定稿時改掉的規則」那一節為準。

## 內容

| 位置 | 用途 |
|---|---|
| `*.html` | 六頁的 Bootstrap 5.3.9 標記，390 到 1440px 用同一份 |
| `states/*.html` | 18 個狀態的標記 |
| `screens/390`、`screens/1440` | 六頁與狀態的全頁畫面 |
| `css/style.css` | 在 Bootstrap 之後載入的自訂樣式 |
| `tokens/` | `tokens.css`、`tokens.json` |
| `images/` | 主視覺、母圖、酒款圖 |
| `data/glossary.json` | 知識頁 28 則詞條，格式照 spec 6.2 |

HTML 是靜態畫面。選單、抽屜、收合已接 Bootstrap JS，其他互動沒有程式。會動的版本在 Claude 的設計畫布。

在這個資料夾執行 `python -m http.server 8000`，開 `http://localhost:8000/`。

## 定稿時改掉的規則

請不要照舊文件改回去。

| 項目 | 定稿 | 原文件 |
|---|---|---|
| 首頁 h1 | 「Flavors, Stories & Classic Recipes」，Cormorant Garamond 600、28–40px | spec 1、design.md 1 是「從你喜歡的風味，找到值得認識的經典。」，design.md 的中文 hero 是 36–60px |
| 首頁主按鈕 | 「風味探索」，和導覽列同名 | spec 3.1 是「找我的風味」 |
| 酒名主從 | 英文酒名在上、墨藍、24–26px（詳情 32–44px）；中文名在下、藍灰、16–17px（詳情 24–32px） | design.md 5.2、5.5 是中文在上 |
| 麵包屑 | 最後一項用英文酒名 | spec 3.4 未指定 |
| 推薦理由 | 只列各軸分數與命中香氣，不寫高低幾格，也不列未命中 | spec 3.2、design.md 5.2 要列差距與未命中 |
| 過敏原 | 材料下方一行小字，只在有「含有」項目時出現 | spec 3.4 要列含有、需確認、備註與來源 |
| 評分說明 | 探索、詳情、頁尾都不放評分與 AI 插畫說明；酒感的定義放在知識頁 | spec 3、7.2 要求各頁標示本站評分 |
| 杯型示意 | 圖上不標示 | design.md 5.2、7.2 要求標示 |

## 六頁資訊階層與版型

| 頁面 | 檔案 | 資訊階層 | 390px | 1440px |
|---|---|---|---|---|
| 首頁 | index.html | h1 主標 → 兩個入口鈕 → 主插畫 → h2 IBA 分類（h3 三類、款數）→ h2 精選酒款（3 張酒卡）→ h2 認識風味（4 個詞條連結） | 單欄。標題 → 兩顆等寬按鈕 → 插畫。分類與酒卡各一欄 | 主視覺左右各 6/12，分類三欄，酒卡三欄，認識風味 4/12＋8/12 |
| 風味探索 | finder.html | h1 → 表單（基酒、四軸、香氣、送出）→ h2 推薦結果（h3 酒名、四軸分數、命中香氣）→ 同分展開 | 單欄，結果接在表單下方，酒卡直式 | 表單 4/12，結果 8/12，酒卡橫式（768px 起） |
| 調酒圖鑑 | library.html | h1、搜尋 → 篩選五組 → 筆數、排序 → 已選條件 → 酒卡 → 分頁 | 單欄酒卡。篩選收進右側抽屜，篩選鍵與排序列固定在頂端 | 側欄 250px 常駐，酒卡三欄（992–1199px 兩欄），每頁 12 款 |
| 酒款詳情 | cocktail.html?id= | 麵包屑 → h1 英文名、中文名 → 收藏 → 主圖 → h2 風味輪廓 → h2 飲用型態與口感 → h2 材料 → h2 調製方式 → h2 文化與故事 → h2 資料來源 → h2 你可能也想認識 | 單欄，標題與收藏在主圖之前 | 主圖 5/12，內容 7/12；故事 7/12，來源 5/12；相關酒款三欄 |
| 調酒知識 | basics.html | h1 → 章節導覽 → h2 五章（#bases #glassware #techniques #flavors #culture）→ h3 詞條 → 說明、圖鑑連結、相關酒款 → 資料來源 | 章節導覽橫排成五顆按鈕，詞條單欄，相關酒款在說明下方 | 章節導覽 200px 固定在左側，詞條說明在左、相關酒款 332px 在右 |
| 收藏 | favorites.html | h1、款數 → 儲存失敗提示（需要時）→ 酒卡，新收藏在前 → 空狀態 | 單欄酒卡 | 三欄酒卡（768–991px 兩欄） |

共用規則：容器最寬 1320px，左右距 16／24／32px（手機／平板／桌機）。章節間距手機 40px、桌機 64px。酒卡間距 16／24px。斷點用 Bootstrap 預設值。

## 共用元件

| 元件 | class | 狀態 | 用在 |
|---|---|---|---|
| Navbar | .navbar .navbar-expand-lg .atlas-navbar | 預設、目前頁、手機展開 | 六頁 |
| Button | .btn-primary .btn-outline-primary .btn-link | default、hover、focus、disabled | 六頁 |
| 收藏鍵 | .btn-fav .btn-save | 未收藏、已收藏、focus | 酒卡、詳情 |
| 酒卡 | .card .atlas-card，橫式加 .atlas-card-row | default、hover、focus、已收藏、載入中 | 首頁、探索、圖鑑、詳情、收藏 |
| 分類入口 | .cat-entry .stretched-link | default、hover、focus | 首頁 |
| 滑桿 | .form-range .axis | 不拘（disabled）、已改值、focus | 探索 |
| 下拉選單 | .form-select | default、focus、disabled | 探索、圖鑑 |
| 勾選與單選 | .form-check | 未選、已選、focus、零款 | 探索、圖鑑 |
| 香氣多選 | .btn-check + .btn-aroma | 未選、已選、focus、零款 | 探索 |
| 搜尋列 | .input-group | 空白、focus、可清除 | 圖鑑 |
| 篩選抽屜 | .offcanvas-lg .offcanvas-end .filter-panel | 關閉、開啟、已選數量；lg 起常駐 | 圖鑑 |
| Badge、條件標籤 | .badge-* .chip | 三種分類、基酒與香氣、命中、可移除 | 酒卡、詳情、圖鑑 |
| Pagination | .pagination | 目前頁、focus、disabled；零結果時隱藏 | 圖鑑 |
| Breadcrumb | .breadcrumb | 預設 | 詳情 |
| Progress | .progress .profile-row | 0–5、待校準 | 詳情 |
| List group | .list-group-flush .ing | 一般、附註、選用 | 詳情 |
| 章節導覽 | .nav .basics-toc（Scrollspy） | 預設、目前章節 | 知識 |
| Accordion | .accordion-flush | 收合、展開、focus | 知識 |
| Toast | .toast-container .toast | 已收藏、已取消並可復原、儲存失敗 | 六頁 |
| Alert | .alert-info .alert-warning .alert-danger | 偏好待更新、儲存失敗、讀取失敗 | 探索、收藏、全站 |
| 載入中 | .spinner-border .placeholder-glow | 載入中 | 需要資料的頁面 |
| 空狀態 | .empty | 零結果、無候選、空收藏 | 圖鑑、探索、收藏 |

## 已展示、尚未實作程式邏輯

| 互動 | 原型裡的做法 | 正式站要接的邏輯 |
|---|---|---|
| 收藏保存 | 只記在當次畫面，重新整理就清空 | localStorage sip-atlas:favorites:v1，含損毀值、無效 id、跨分頁同步（spec 3.6） |
| 收藏儲存失敗 | 固定狀態，不會偵測瀏覽器 | 寫入失敗時改為頁面暫存，顯示 Toast 與收藏頁提示 |
| 讀取中、讀取失敗、重試 | 固定狀態，重試只是計時後切回 | fetch data/*.json 的 loading、error、retry |
| 圖鑑網址參數 | 條件只存在畫面狀態 | URLSearchParams、pushState／replaceState、popstate，page 夾到有效範圍（spec 3.3） |
| 首頁分類、知識頁連到圖鑑 | 直接套用篩選 | 改成 library.html?category= 或 ?base= 連結 |
| 酒款直接網址 | 無效 id 是固定狀態 | 讀 ?id=，草稿與未知 id 顯示找不到 |
| 返回圖鑑 | 保留畫面裡的條件 | 帶回驗證過的同站 library.html 參數 |
| 知識頁錨點 | 點連結會展開詞條並捲到位置 | 直接開 basics.html#t-gin 時也要先展開再捲動 |
| 推薦計算 | atlas-logic.js 依 spec 7.3 的公式 | 改接已有測試的 js/recommend.js |
| 搜尋輸入 | 每次輸入立即篩選 | 加 150–250ms debounce |
| 抽屜、收合、Toast | 用狀態切換 .show | Bootstrap JS（Offcanvas、Collapse、Toast、Scrollspy），含焦點鎖定 |
| 圖片 | 全部直接載入，沒有失敗畫面 | 首屏以外加 loading="lazy"；失敗時換共用杯型圖 |

## 色票

| token | 色值 |
|---|---|
| `--atlas-paper` | #F7F2E7 |
| `--atlas-surface` | #FFFCF4 |
| `--atlas-art-paper` | #FCF4E8 |
| `--atlas-ink` | #283B55 |
| `--atlas-ink-strong` | #1D2D42 |
| `--atlas-text` | #292C30 |
| `--atlas-muted` | #566273 |
| `--atlas-accent` | #A04731 |
| `--atlas-line` | #D3CBBE |
| `--atlas-control-line` | #778391 |
| `--atlas-soft-blue` | #E4EAF0 |
| `--atlas-soft-terracotta` | #F4E5DB |
| `--atlas-soft-sand` | #EEE4D1 |
| `--atlas-sand-ink` | #705A37 |
| `--atlas-gold` | #B48A4A |
| `--atlas-sour` | #547543 |
| `--atlas-sweet` | #925A78 |
| `--atlas-spirit` | #5D718B |
| `--atlas-bitter` | #76513A |

## 字體

全部來自 Google Fonts，`font-display: swap`。

| 字體 | 字重 | 用途 |
|---|---|---|
| Cormorant Garamond | 600 | 品牌名、首頁 h1、英文酒名、詞條英文名 |
| Noto Serif TC | 600 | 中文標題、中文酒名、詞條中文名 |
| DM Sans | 400、500、600 | 英文內文、數字、介面 |
| Noto Sans TC | 400、500、600 | 中文內文、介面 |

## 圖檔

| 檔案 | 說明 |
|---|---|
| `images/brand/hero-plate.webp` | 首頁主視覺與探索預設畫面，底色 #F7F2E7 |
| `images/brand/illustration-reference.png` | 插畫母圖 |
| `images/cocktails/` | Negroni、Mojito、Daiquiri，取自母圖，640×800 |
| `images/placeholders/` | 其餘 51 款，由母圖杯型變形改色，640×800。多數沒有畫出配方裡的裝飾，要換成正式插畫 |

正式插畫輸出 800×1000 WebP，底色 #FCF4E8，杯底在畫布高度 83.5%。

## 資料注意事項

- 12 款的材料、步驟與四軸來自工作簿，四軸仍是初估。
- `states/library-54-page3.html` 與 `states/finder-ties.html` 用到另外 42 款，其中文名、四軸、香氣、杯型是測試值，不要匯入正式資料。
- 知識詞條與 Negroni、Daiquiri 的故事附有出處，發布前請再核對一次。酒感與調酒家族兩則是本站的編輯說明，沒有外部出處。
