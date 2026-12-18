# 元件對照表（任務 02）

來源：`docs/references/prototype/sip-atlas-handoff/`（Bootstrap 5.3.9，定稿 2026-12-18）。
範圍：任務 02 的 `library.html`、`cocktail.html`、`favorites.html` 與共用導覽、頁尾。任務 04 補上 `finder.html`。任務 05 補上 `index.html` 與 `basics.html`。任務 09 補上 `culture.html`、導覽下拉與首頁輪播（原型沒有，樣式依 design.md）。

原型只取版面與樣式。class 名稱沿用原型，CSS 重寫進 `css/style.css`，不複製原型的內嵌 `style`、假資料或 `states/` 的 HTML。

參考畫面：`screens/390`、`screens/1440` 的 library、library-filtered、library-filter-open（僅 390）、library-empty、library-loading、library-error、cocktail、detail-saved、detail-store-fail、detail-missing、favorites、favorites-empty、favorites-removed、favorites-store-fail。

## 不搬進網站

| 原型檔案 | 原因 |
|---|---|
| `data/glossary.json` | 網站的 `data/glossary.json` 只由工作簿腳本產生 |
| `images/placeholders/*.webp` | 杯型變形的暫用圖；網站沒有插畫時用 `images/glassware/*.svg` |
| `images/cocktails/*.webp`、`images/brand/*` | 網站已有自己的插畫流程（`art/originals` → `optimize-images.py`） |
| 原型 HTML 裡的四軸、香氣、杯型、中文名、故事、款數 | 測試值或未經工作簿；網站一律讀 `data/*.json` |
| `states/*.html`、`tokens/` | 只作畫面對照，token 以 `css/style.css` 為準 |
| `vendor/bootstrap/` | 例外：搬 5.3.9 的 `bootstrap.min.css`、`bootstrap.bundle.min.js`、`LICENSE` 到網站 `vendor/bootstrap/`，用來固定版本 |

## 共用

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 跳至主要內容 | 全部 | `.skip-link`（自訂）、`main#main[tabindex=-1]` | ink、radius-sm | 無 |
| 導覽列 | 全部 | `.navbar .navbar-expand-lg .atlas-navbar`、`.navbar-toggler`、`.collapse .navbar-collapse`、`.nav-link.active[aria-current=page]`、`.nav-t` 底線 | paper、line、ink、text、accent、control-line、display-font、focus | 無（靜態 HTML，Bootstrap Collapse） |
| 調酒圖鑑下拉 | 全部 | `.nav-item.dropdown > button.dropdown-toggle[data-bs-toggle=dropdown]`、`.dropdown-menu .dropdown-item` | surface、line、soft-blue、ink | 無（Bootstrap Dropdown） |
| 品牌字樣 | 全部 | `.navbar-brand`、`.brand-wordmark` | ink、display-font | 無 |
| 頁尾 | 全部 | `.atlas-footer .container .row`；站名、IBA 說明、「關於本站」→ `basics.html#about`、「關於作者」、三項提醒 | line、muted、text、ink | 無（靜態 HTML） |
| 按鈕 | 全部 | `.btn-primary`、`.btn-outline-primary`、`.btn-link` | ink、ink-strong、surface、soft-blue、line、muted、radius-sm | 無 |
| 焦點外圈 | 全部 | `:focus-visible` | focus（= surface＋ink 雙層） | 無 |
| Toast | 圖鑑、詳情、收藏 | `.toast-container.position-fixed.bottom-0`、`.toast[role=status]`、`.btn-close-white`、`.btn-toast`（復原） | ink、ink-strong、surface、radius-sm | `cards.js`（showToast） |
| 讀取中 | 圖鑑、詳情、收藏 | `.spinner-border-sm`、`.card.atlas-card.placeholder-glow`、`.placeholder` | line | 各頁 JS |
| 讀取失敗 | 圖鑑、詳情、收藏 | `.alert.alert-danger[role=alert]`＋`.btn-outline-primary` 重試 | soft-terracotta、accent、text | `data.js`（快取與重試）、各頁 JS |
| 空狀態 | 圖鑑、收藏 | `.empty`（自訂框）＋ h2/h3、按鈕 | line、surface、radius | 各頁 JS |

## 酒卡（只在 `cards.js` 渲染）

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 酒卡外框 | 圖鑑、詳情（相關酒款）、收藏 | `article.card.atlas-card`，hover 加深邊、`:has(.stretched-link:focus-visible)` 外圈 | surface、line、control-line、radius、focus | `cards.js` |
| 4:5 圖框 | 同上 | `.art-frame > img[width][height][loading=lazy]`，`object-fit: contain`；杯型圖不加文字，alt 用資料的「古典杯示意圖」等 | art-paper、line | `cards.js` |
| 酒名 | 同上 | `h3.cocktail-name-en[lang=en]`＋`p.cocktail-name-zh`；標題層級由呼叫端傳入 | ink、muted、display-font、heading-zh | `cards.js` |
| 分類／基酒／香氣標籤 | 同上 | `.badge.badge-unforgettables / -contemporary / -new-era`、`.badge-flavor`，放在 `.tags` | soft-blue、ink、soft-terracotta、accent、soft-sand、sand-ink、line、text | `cards.js`（文字取自 taxonomy） |
| 看酒譜連結 | 同上 | `a.stretched-link`，aria-label「看 中文名 英文名 的酒譜」 | ink | `cards.js` |
| 收藏鍵（圓形） | 同上 | `button.btn-fav[aria-pressed]`，愛心 SVG，aria-label「收藏／取消收藏 英文名」，z-index 高於 stretched-link | ink、accent、control-line | `cards.js`＋`storage.js` |

## 圖鑑 library.html

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 頁首＋搜尋 | 圖鑑 | `.page-head.is-library .row`、`.input-group`（`.input-group-text` 放大鏡、`.form-control#q`、`.btn-clear`） | surface、control-line、muted、ink | `library.js` |
| 版面 | 圖鑑 | `.library-layout`（CSS grid，lg 起 250px＋1fr） | 無 | 無 |
| 篩選抽屜 | 圖鑑 | `.offcanvas-lg.offcanvas-end.filter-panel`、`.offcanvas-header .btn-close`、`.filter-foot.d-lg-none`（清除、看 N 款結果） | surface、line | `library.js`（Bootstrap Offcanvas） |
| 篩選組 | 圖鑑 | `fieldset.filter-group > legend.form-legend`、`.form-check`（radio：分類、長短飲、氣泡；checkbox：基酒、香氣）、`.n.num` 款數、零款加 `.zero`（灰字，仍可選） | ink、control-line、surface、muted | `library.js`（選項與款數由資料＋taxonomy 產生，款數忽略本組條件） |
| 結果列 | 圖鑑 | `.result-bar`（lg 以下 sticky）、篩選鍵「篩選（N）」、`.result-count[aria-live]`、`.sort-box .form-select` | paper、line | `library.js` |
| 已選條件 | 圖鑑 | `.chips > button.btn.chip`（aria-label「移除條件 X」）＋`.btn-link` 清除全部 | soft-blue、ink | `library.js` |
| 酒卡網格 | 圖鑑 | `.row.row-cols-1.row-cols-md-2.row-cols-xl-3.g-3.g-lg-4` | 無 | `cards.js` |
| 分頁 | 圖鑑 | `nav > ul.pagination > .page-item > button.page-link`，上一頁／頁碼／下一頁，`aria-current=page`，零結果隱藏 | ink、surface、line、soft-blue、muted | `library.js` |
| 零結果 | 圖鑑 | `.empty`＋h3.h2「找不到符合的酒款」＋「清除全部條件」；條件看上方 chips | 同空狀態 | `library.js` |

## 詳情 cocktail.html

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 麵包屑＋返回 | 詳情 | `nav > ol.breadcrumb`（首頁／調酒圖鑑／英文名）、`a.btn.btn-link` 返回圖鑑 | muted、ink | `detail.js`（返回連結帶驗證過的 library 參數） |
| 版面 | 詳情 | `.detail-grid`，lg 起 5fr／7fr，區塊 `.d-head .d-art .d-profile .d-facts .d-recipe` | 無 | 無 |
| 標題區 | 詳情 | 分類 `.badge`、`h1.cocktail-name-en.detail-en`、`p.cocktail-name-zh.detail-zh`、標籤、短介 `.measure` | ink、muted、display-font、heading-zh | `detail.js` |
| 收藏鍵（文字） | 詳情 | `button.btn.btn-outline-primary.btn-save[aria-pressed]`，「收藏」／「已收藏」 | ink、accent、soft-terracotta | `detail.js`＋`storage.js` |
| 主圖 | 詳情 | `.art-frame.detail-art > img`（首屏，不 lazy） | art-paper、line、radius | `detail.js` |
| 風味輪廓 | 詳情 | `.profile-row`：標籤＋`.progress[role=progressbar][aria-valuetext]`＞`.progress-bar`（`--c` 軸色）＋`.profile-score`；null 顯示「待校準」；不放「本站編輯評分」 | sour、sweet、bitter、spirit、paper、soft-sand | `detail.js` |
| 飲用型態與口感 | 詳情 | `dl.facts`（長短飲、氣泡、口感、家族、杯型、技法、裝飾），空值列省略 | line、muted | `detail.js` |
| 材料 | 詳情 | `ul.list-group.list-group-flush > li.list-group-item.ing`（名稱、`.amt.num` 用量），選用與附註；下方 `p.small` 過敏原行 | line、text、muted | `detail.js` |
| 調製方式 | 詳情 | `ol.steps.measure`（赤陶序號） | accent | `detail.js` |
| 文化與故事 | 詳情 | `section.col-lg-7`＋出處 `.label-sm` | 無 | `detail.js`（story 為 null 時整段省略） |
| 資料來源 | 詳情 | `section.col-lg-5`，IBA 連結、核對日期 `.label-sm.text-muted-ink` | muted | `detail.js` |
| 你可能也想認識 | 詳情 | `.row.row-cols-1.row-cols-md-2.row-cols-lg-3` 酒卡，h3 | 無 | `detail.js`＋`cards.js` |
| 找不到這款酒 | 詳情 | `.page-head` h1＋說明＋`.btn-primary` 返回調酒圖鑑 | 無 | `detail.js` |

## 收藏 favorites.html

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 頁首＋款數 | 收藏 | `.page-head.d-flex` h1＋`p[aria-live]` 共 N 款 | 無 | `favorites.js` |
| 儲存失敗提示 | 收藏 | `.alert.alert-warning[role=alert]` | soft-sand、sand-ink | `favorites.js`＋`storage.js` |
| 酒卡網格 | 收藏 | `.row.row-cols-1.row-cols-md-2.row-cols-lg-3.g-3.g-lg-4`，新收藏在前 | 無 | `cards.js` |
| 取消收藏 Toast | 收藏 | `.toast`＋`.btn-toast` 復原 | ink | `favorites.js`＋`cards.js` |
| 空收藏 | 收藏 | `.empty` h2「還沒有收藏的酒款」＋「到圖鑑找酒」「探索我的風味」 | 同空狀態 | `favorites.js` |

## 風味探索 finder.html（任務 04）

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 版面 | 探索 | `.row.g-4.g-xl-5`，表單 `.col-lg-5.col-xxl-4`、結果 `.col-lg-7.col-xxl-8` | 無 | 無 |
| 偏好表單 | 探索 | `form.finder-form`、`.form-select`、`.form-actions` | surface、line、radius | `finder.js` |
| 四軸滑桿 | 探索 | `.axis > .form-range`＋`.form-check`「不拘」；不拘時加 `.is-any`（較淡，不 disabled），`aria-valuetext` 讀出「不拘」或數值 | 四軸色、line、soft-sand、control-line、ink、focus | `finder.js` |
| 香氣複選 | 探索 | `.btn-check`＋`.btn.btn-aroma`，只列已發佈酒款用到的香氣；零款加 `.zero` | soft-blue、ink、control-line、muted | `finder.js`（款數取自 `recommend.js`） |
| 橫式酒卡 | 探索 | `.atlas-card.atlas-card-row`，768px 起橫式 | 同酒卡 | `cards.js`（`row` 選項） |
| 推薦理由 | 探索 | `p.match`，一到兩行，只列有設定的項目 | line | `finder.js`，由 `cards.js` 的 `reason` 選項放入 |
| 偏好已變更 | 探索 | `.alert.alert-info` | soft-blue、ink | `finder.js` |
| 同分展開 | 探索 | `.tie-bar`＋`.collapse#ties`（Bootstrap Collapse） | line | `finder.js` |
| 無結果 | 探索 | `.empty`＋清除該組條件的按鈕 | 同空狀態 | `finder.js` |

探索頁沒有放原型的初始主視覺 `hero-plate.webp`。標題下的說明句在任務 05 刪除。

## 首頁 index.html（任務 05）

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 主視覺 | 首頁 | `.home-hero`、`.home-title`、`.home-cta`＋`.btn` | display-font、heading-zh、muted | 無（靜態 HTML） |
| 分類入口 | 首頁 | `.row.row-cols-lg-3`、`.cat-entry`＋`.stretched-link` | surface、line、art-paper、control-line、focus | `home.js` |
| 精選酒款 | 首頁 | `#featured.carousel.slide`、`.carousel-item`、`.carousel-indicators`、`[data-bs-slide]` 按鈕；依 `featuredRank` 排列 | surface、line、ink、control-line | `home.js`（Bootstrap Carousel） |
| 認識風味 | 首頁 | `.flavor-links` | line | 無（靜態 HTML） |
| 讀取中、失敗 | 首頁 | 同圖鑑 | 同圖鑑 | `home.js` |

## 調酒知識 basics.html（任務 05）

| 原型元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 章節導覽 | 知識 | `.nav.basics-toc`，六項（原型五項加「關於本站」） | soft-blue、ink、accent、control-line | `basics.js`（目前章節） |
| 詞條 | 知識 | `.accordion.accordion-flush`、`.collapse` | line、ink、muted、focus | `basics.js` |
| 相關酒款 | 知識 | `.term-drinks`，最多 3 款 | art-paper、line | `basics.js`＋`cards.js` |
| 關於本站 | 知識 | `#about`、`dl.about-list` | ink | 無（靜態 HTML） |
| 詞條資料來源 | 知識 | `.source-list` | 無 | `basics.js` |

## 調酒文化 culture.html（任務 09）

| 元件 | 使用頁面 | Bootstrap 元件與 class | `--atlas-*` 變數 | 負責 JS |
|---|---|---|---|---|
| 頁籤 | 文化 | `.nav.nav-tabs.atlas-tabs`、`.tab-pane` | accent、line、ink | Bootstrap Tab |
| 播放區 | 文化 | `.ratio.ratio-16x9.video-player`、`.video-cover` | art-paper、ink、focus | `culture.js` |
| 影片分類 | 文化 | `.btn-group.video-categories > .btn-outline-primary` | ink、soft-blue、accent | `culture.js` |
| 清單展開鍵（992px 以下） | 文化 | `.video-toggle`、`.collapse.video-panel` | ink、surface | Bootstrap Collapse＋`culture.js` |
| 播放清單 | 文化 | `.list-group.video-list > button.list-group-item-action` | surface、soft-blue、accent | `culture.js` |
| 起源地圖 | 文化 | Leaflet 1.9.4，`.origin-map`、`.map-pin` | accent、surface、line | `culture.js` |
| 地點清單、來源 | 文化 | `.origin-list`、`.source-list` | line、ink | `culture.js` |

## JS 分工

| 檔案 | 內容 | 碰 DOM |
|---|---|---|
| `js/data.js` | fetch `data/*.json`、只留 published、id 索引、taxonomy 查表、快取、失敗可重試 | 否 |
| `js/storage.js` | `sip-atlas:favorites:v1` 讀寫、損毀值與無效 id 處理、寫入失敗改頁面暫存、storage／pageshow 同步 | 否 |
| `js/search.js` | 7.1 正規化與搜尋、篩選、排序、網址參數 parse／serialize | 否 |
| `js/cards.js` | `renderCard(cocktail, options)`、收藏鍵綁定、`showToast` | 是 |
| `js/recommend.js` | 7.3 推薦排名與香氣款數 | 否 |
| `js/finder-state.js` | 探索頁偏好的解析與還原時機 | 否 |
| `js/glossary.js` | 酒款欄位對應知識詞條錨點 | 否 |
| `js/home.js`、`js/basics.js`、`js/culture.js`、`js/library.js`、`js/detail.js`、`js/favorites.js`、`js/finder.js` | 各頁組裝 | 是 |

`search.js` 不在任務清單，但規格 7.1 要求搜尋可單獨驗證，所以拆出。

## 原型寫死的顏色

先對應既有 `--atlas-*`，真的沒有的才新增。結果已寫進 design.md 第 2 節。

| 原型寫死值 | 用途 | 改用 |
|---|---|---|
| #1D2D42 | 主按鈕 hover／active | 新增 `--atlas-ink-strong`（唯一新增色） |
| 雙層 box-shadow | 焦點外圈 | 新增 `--atlas-focus`，由 surface＋ink 組成，不是新色 |
| #DADFE3、#4C5663 | 停用主按鈕底、字 | soft-blue、muted |
| #66707D | 停用分頁字 | muted |
| #ECE7DB | 停用輸入框 | soft-sand |
| #E9E2D3 | 風味量條底 | soft-sand |
| #D9D1C1 | 讀取骨架 | line |
| #F8E1DD、#7A211B、#DDA59E | 錯誤 Alert | soft-terracotta、text、accent（邊框） |
| 原型 warning 的 soft-terracotta | 儲存失敗 Alert | soft-sand、sand-ink，與錯誤區分 |
| #E5ECDD、#37502B | 成功 Alert | 本任務不用，不搬 |
| #fff | Toast、跳至主要內容的字 | surface |
| rgba(40,59,85,.35)、rgba(29,45,66,.22) | 輸入框焦點、Toast 陰影 | `color-mix()` 混 ink／ink-strong |
| #DDD5C6、#E6DFD1 | 探索頁滑桿 | 一般用 line，不拘用 soft-sand |

`--bs-primary-rgb: 40, 59, 85` 是 Bootstrap 要求的 RGB 三元組，數值同 `--atlas-ink`，屬覆寫寫法，不另立色票。

## 原型與規格不同處：決定（2026-12-18）

以下已同步寫進 spec.md、design.md 與任務 02、05、06。之後以 spec.md、design.md 為準，原型 README 不再優先。

| # | 項目 | 決定 |
|---|---|---|
| 1 | 杯型示意 | 卡片與詳情頁都不顯示文字，只在圖片 alt 寫「古典杯示意圖」等 |
| 2 | 過敏原 | 照 spec：含有、可能含有都列，以「；」分隔 |
| 3 | 本站編輯評分 | 詳情頁不顯示（2026-12-18 修訂，原為風味輪廓下一行連結）；評分說明只放在 basics.html#about |
| 4 | 頁尾 | 照原型，加「關於本站」連到 `basics.html#about`；資料來源、評分方式、AI 插畫說明寫在該段 |
| 5 | 取消收藏可復原 | 做，Toast 附「復原」，回到原本順序 |
| 6 | 導覽列收藏款數 | 不做 |
| 7 | 酒名主從 | 英文在上、中文在下 |
| 8 | 麵包屑末項 | 英文酒名 |
| 9 | 杯型、技法、裝飾 | 放在「飲用型態與口感」 |
| 10 | 篩選側欄寬 | 250px |
| 11 | 寫死色值 | 見上表 |
| 12 | 首頁主標與主按鈕 | 主標改為「Flavors & Classic Recipes」，字級與主按鈕照原型，主標下加一句「探索調酒的風味與酒譜。」；分類不放短描述 |
| 13 | 知識頁 | 版面照原型，條目、文字、來源用工作簿的詞條（目前 41 條）；加「關於本站」 |

## 資料與素材缺口（只回報，不補造）

- 三款種子 `story` 都是 null：「文化與故事」整段省略，資料來源改全寬。原型的 Negroni 故事不搬。
- 已發佈的 54 款都使用 illustration 插畫，載入失敗時改用杯型圖。
- `data/glossary.json` 有 41 條。家族的開胃型、氣泡長飲類、熱帶、咖啡、鹹鮮沒有詞條，詳情頁只顯示文字。白蘭地已有詞條。
- `images/glassware/` 沒有 collins、unknown 的 SVG；已發佈的 54 款用不到。
