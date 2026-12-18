# Sip Atlas｜視覺設計與插畫規範
## Design system v1.2｜定稿配色與操作修訂

日期：2026-12-16。已選定「墨藍 × 赤陶」配色與復古手繪淡彩、局部半色調網點的插畫方向，搭配 Bootstrap 5.3 與原生 JavaScript。此版確立共用色票、字體與插畫母圖，本版追加圖框底色、四軸與甜度色、同分展開、過敏原資訊及 RWD 欄數；六頁高保真原型及獨立酒款插畫仍需製作。產品資訊架構、資料契約、功能與驗收以 spec.md 為準。

## 1. 品牌及設計概念

Sip Atlas 是一本可以探索、搜尋、收藏的插畫式調酒手冊。調酒本身的液體色彩和杯型是主要視覺，介面用象牙暖紙、細線、沉穩墨藍與少量赤陶，具有老式旅行指南與當代雜誌的氣質。以台灣繁體中文為主，正式英文酒名緊隨中文酒名。品牌語氣清楚、好奇、知識導向。

- 首頁主標：「Flavors & Classic Recipes」。展示用一句話仍是「從你喜歡的風味，找到值得認識的經典。」
- 首頁主標下一句：「探索調酒的風味與酒譜。」
- Logo 為文字「Sip Atlas」搭細線杯型或小小的抽象指南針（如需，保持簡練），中文副標可出現在首頁品牌區。
- 調酒卡呈現圖鑑條目的節奏，詳情像手冊內頁；大量資料的列表留出足夠行距。使用線條、清晰標題、紙白留白及酒液色彩建立層次。所有重要互動由明確文字與狀態回饋支撐。
- 文化／知識呈現平易近人，避免把網頁做成酒吧銷售、訂位、商店或飲酒競賽。

## 2. 色票與 UI tokens

所有頁面引用 CSS 變數；自訂 style.css 在固定版本 Bootstrap CSS 之後載入。令 Bootstrap 元件及自訂元件共用同一組 token。色值為設計規格，圖片本身允許自然筆觸與細微色差。

| Token | Hex | 用途 |
|---|---|---|
| --atlas-paper | #F7F2E7 | 全站紙色 |
| --atlas-surface | #FFFCF4 | 卡片、表單與主要閱讀區 |
| --atlas-art-paper | #FCF4E8 | 獨立插畫圖框底色，配合母圖紙色 |
| --atlas-ink | #283B55 | 主色、標題、主按鈕（墨藍） |
| --atlas-ink-strong | #1D2D42 | 主按鈕 hover／active、Toast 陰影基色 |
| --atlas-text | #292C30 | 內文字色 |
| --atlas-muted | #566273 | 說明、次要文字 |
| --atlas-accent | #A04731 | 收藏／連結重點、少量品牌強調（赤陶） |
| --atlas-line | #D3CBBE | 分隔線、裝飾性邊框 |
| --atlas-control-line | #778391 | 表單、按鈕邊界 |
| --atlas-soft-blue | #E4EAF0 | 選取標籤與提示區 |
| --atlas-soft-terracotta | #F4E5DB | 當代經典標籤、次要強調背景 |
| --atlas-soft-sand | #EEE4D1 | 新時代調酒標籤背景 |
| --atlas-sand-ink | #705A37 | 新時代調酒標籤文字 |
| --atlas-gold | #B48A4A | 少量裝飾（文字須用深色） |
| --atlas-sour | #547543 | 酸度圖形指標 |
| --atlas-sweet | #925A78 | 甜度圖形指標（灰玫瑰紫） |
| --atlas-spirit | #5D718B | 酒感圖形指標（霧藍） |
| --atlas-bitter | #76513A | 苦度圖形指標 |

主色按鈕墨藍底、白色字；hover/focus 墨藍加深（#1D2D42），disabled 使用淡色背景與可理解文字。次要按鈕紙白底墨藍邊；連結保持可辨識（正文連結底線）。赤陶作收藏啟用及少量互動重點。狀態色只用既有 token：錯誤 Alert 為 soft-terracotta 底、accent 邊框、text 字；警告 Alert（如儲存失敗）為 soft-sand 底、sand-ink 字；資訊 Alert 為 soft-blue 底、ink 字。停用按鈕用 soft-blue 底、muted 字；停用欄位用 soft-sand 底；量條與滑桿底用 soft-sand；讀取骨架用 line。半透明焦點與陰影以 color-mix() 由 ink／ink-strong 調出，--atlas-focus 是由 surface 與 ink 組成的雙層外圈，不另立色票。

分類標籤：各類維持相同 badge 形式；難忘經典 ink / soft-blue，當代經典 accent / soft-terracotta，新時代調酒 sand-ink / soft-sand。分類及風味標籤皆帶文字。
對比：普通正文、次要文字、白字主按鈕目標 WCAG AA。細分隔線作裝飾，表單從 control-line / 高對比 focus ring 顯示界線；文字和 UI 實際組合需使用對比工具驗證。不要用金色／低對比顏色作小標籤正文。

CSS 初始 token 範例（可依原型微調 spacing，僅維護一處）：

```css
:root {
  --atlas-paper: #F7F2E7;
  --atlas-surface: #FFFCF4;
  --atlas-art-paper: #FCF4E8;
  --atlas-ink: #283B55;
  --atlas-ink-strong: #1D2D42;
  --atlas-text: #292C30;
  --atlas-muted: #566273;
  --atlas-accent: #A04731;
  --atlas-line: #D3CBBE;
  --atlas-control-line: #778391;
  --atlas-soft-blue: #E4EAF0;
  --atlas-soft-terracotta: #F4E5DB;
  --atlas-soft-sand: #EEE4D1;
  --atlas-sand-ink: #705A37;
  --atlas-gold: #B48A4A;
  --atlas-sour: #547543;
  --atlas-sweet: #925A78;
  --atlas-spirit: #5D718B;
  --atlas-bitter: #76513A;
  --atlas-display-font: "Cormorant Garamond", "Noto Serif TC", "Songti TC", Georgia, serif;
  --atlas-heading-zh: "Noto Serif TC", "Songti TC", "PMingLiU", serif;
  --atlas-body-font: "DM Sans", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", Arial, sans-serif;
  --atlas-radius-sm: 6px;
  --atlas-radius: 12px;
  --atlas-space-1: 4px;
  --atlas-space-2: 8px;
  --atlas-space-3: 12px;
  --atlas-space-4: 16px;
  --atlas-space-6: 24px;
  --atlas-space-8: 32px;
  --atlas-space-12: 48px;
  --atlas-space-16: 64px;
  --atlas-focus: 0 0 0 2px var(--atlas-surface), 0 0 0 5px var(--atlas-ink);
  --bs-body-bg: var(--atlas-paper);
  --bs-body-color: var(--atlas-text);
  --bs-body-font-family: var(--atlas-body-font);
  --bs-primary: var(--atlas-ink);
  --bs-primary-rgb: 40, 59, 85;
  --bs-link-color: var(--atlas-ink);
  --bs-border-color: var(--atlas-line);
}
```

Bootstrap .btn-primary、.btn-outline-primary、form-range thumb、form-check-input checked、badge、offcanvas、accordion、pagination 等 local CSS variables／正常、hover、focus、active、disabled 狀態需實際覆蓋，單改 --bs-primary 未必涵蓋所有元件。保持 Bootstrap 標記、語意與 JS 行為。

## 3. 字體與排版

定稿採兩組具有明確分工的中英文字體，保留復古印刷品的襯線標題與現代功能介面。英文品牌字樣使用 Cormorant Garamond，優雅的襯線與古典比例適合調酒圖鑑；中文標題以思源宋體呈現傳統印刷質感。英文 DM Sans 與中文思源黑體用於連續閱讀、數據、導航與控制項。

| 語系／用途 | 字體 | 字重 |
|---|---|---|
| 英文品牌 Sip Atlas、英文主標、英文酒名 | Cormorant Garamond | 600 |
| 中文主標、章節標題、中文酒名 | Noto Serif TC（思源宋體） | 600 |
| 英文正文、導覽、控制項、數字、單位 | DM Sans | 400、500、600 |
| 中文正文、導覽、標籤、材料與操作 | Noto Sans TC（思源黑體） | 400、500、600 |

字體載入與選用：
- 中文文件 lang="zh-Hant-TW"；英文品牌／酒名等局部用 lang="en"。中文標題使用 --atlas-heading-zh，英文品牌與酒名以 class 指派 --atlas-display-font；正文、數字和表單用 --atlas-body-font。中英混排沿對應語意及 fallback 自然顯示。
- 例如 .brand-wordmark、.cocktail-name-en 使用 display 字體，h1/h2/h3 與 .cocktail-name-zh 使用中文標題字體；一般 body、label、button 使用 body 字體，必要時明確覆蓋元件。不要在所有英文字上套用襯線字。
- 中文大標字距約 0.015em，英文字樣可自然字距或 -0.015em；依實際字體呈現微調。避免段落過大字距。
- 只載入上表實際需要的字重，font-display: swap；優先壓縮/分段字型資產，確保繁中字符完整顯示。可使用網路字體或課程允許的本機 WOFF2，若載入失敗保持 CSS 中已列出的系統後備字。不要將酒名或標題做成圖片以代替文字。
- 正式原型使用含中英文長名稱、數字 0–5、ml、dash 的實際內容驗證完整字型與換行。

| 用途 | 手機 360–575 | 桌機 >=992 | 字體與字重 / 行高 |
|---|---|---|---|
| 品牌名 | 28–30px | 34–38px | Cormorant Garamond 600 / 1.1 |
| 首頁 hero 主標 | 28–32px | 約 37–40px | Cormorant Garamond 600 / 1.2 |
| 其他頁 h1 | 32px | 44px | Noto Serif TC 600 / 1.3 |
| h2 | 24px | 30px | Noto Serif TC 600 / 1.4 |
| 卡片英文酒名（在上） | 24px | 26px | Cormorant Garamond 600 / 1.25，墨藍 |
| 卡片中文名（在下） | 16px | 17px | Noto Serif TC 600 / 1.4，--atlas-muted |
| 詳情英文名 h1 | 32px | 44px | Cormorant Garamond 600 / 1.2 |
| 詳情中文名 | 24px | 32px | Noto Serif TC 600 / 1.4，--atlas-muted |
| 內文 | 16px | 16–18px | DM Sans / Noto Sans TC 400 / 1.65–1.75 |
| 表單及按鈕 | 16px | 16px | DM Sans / Noto Sans TC 500 / 1.4 |
| 標籤／說明 | 13–14px | 13–14px | DM Sans / Noto Sans TC 500 / 1.5 |

長英文名自然換行，較長中文名保持完整。文字區建議 max-width 約 65–72ch；材料名稱與用量可折行。視覺字級可用 clamp，保持可縮放、行高非固定像素；不要強制單行省略酒名、操作文字或來源。

## 4. 版型與響應式策略

Bootstrap 5.3 標準斷點：sm 576、md 768、lg 992、xl 1200、xxl 1400px。先按手機內容順序設計，再增加空間。常用 .container 及 .g-3/.g-4；桌面容器最大寬度可採 1320px（xxl）；閱讀行寬另限縮。頁面外距 mobile 16px，tablet 24px，desktop 32–48px；section gap 手機 40px、桌面 64px；表單分組 16–24px；常用卡片內距 16–20px。

| 區段 | 手機 <768 | 平板 768–991 | 桌機 >=992 |
|---|---|---|---|
| Navbar | logo + 漢堡鍵，收合 | 同手機 | 文字導覽展開，當前頁有底線或清楚樣式 |
| 首頁 Hero | 標題、CTA、再插畫 | 圖文可並列如空間足夠 | 左 6/12 文案，右 6/12 插畫 |
| 首頁分類 | 單欄 | 單欄 | 3 欄 |
| 首頁精選輪播 | 上圖下文 | 左圖 280px，右文 | 左圖 360px，右文 |
| Culture | 播放區在清單上方；地圖在清單上方 | 同手機 | 左 8/12 播放區或地圖，右 4/12 清單 |
| Library | 標題/搜尋/篩選/筆數/列表，單欄 | 兩欄卡與篩選抽屜 | 左側過濾寬約 260px 或 3/12，右側 9/12；lg 2 欄卡，xl 3 欄 |
| Finder | 單欄表單，結果在下 | 表單分組、結果雙欄（有空間時） | 4/12–5/12 表單；其餘結果以垂直列表或兩欄 |
| Cocktail Detail | 標題、風味短介、收藏、主圖、風味輪廓、酒譜、故事 | 圖片與重點可並列 | 左約 5/12 圖，右約 7/12 標題/風味/酒譜；故事下方 |
| Basics | 頁內導覽換行、Accordion，相關酒款在說明下方 | 同手機 | 左側 200px 固定章節導覽；詞條說明在左、相關酒款 332px 在右 |
| Favorites | 單欄 | 兩欄 | 三欄，與圖鑑同卡 |

常用 class 套用：
- 導覽 .navbar .navbar-expand-lg，行動版 .collapse。
- 圖鑑 .row .row-cols-1 .row-cols-md-2 .row-cols-xl-3 .g-3 .g-lg-4。lg (992–1199px) 兩欄，xl (>=1200px) 三欄；側欄保持可操作。以 992 與 1024px 實測卡片長名與按鈕不擠迫。
- .offcanvas-lg 保持同一個篩選 DOM，lg 以下顯示開啟鍵。篩選與排序列在 lg 以下固定於頂端，手機橫向（高度 500px 以下）不固定。抽屜有標題、套用及關閉入口，按鈕與焦點返回正常；大於 lg 無側板遮罩。
- 字級、圖片比例、按鈕寬大致一致，手機主要 CTA 可滿寬，桌機可用 auto 寬度。
- 頁面間距與位置由 Bootstrap grid 及自訂 token 結合。保持 360px 無橫向捲動；試看 390、768、1024、1440 與橫向、200% 縮放。

## 5. 共用元件規格

### 5.1 Navbar 與 footer

Navbar 暖紙底、下緣細線，一致品牌與 7 個項目（首頁、風味探索、調酒圖鑑、調酒知識、調酒文化、收藏、關於作者），992px 起單行展開。「調酒圖鑑」是下拉按鈕，選單底色 --atlas-surface、細線外框，每項至少 44px 高；手機在收合選單內展開，無外框。當前頁用底線與 aria-current／對比；收合鈕顯示可讀名稱、焦點可見。Footer 使用柔和分隔線：左側站名、「酒譜與分類參考 IBA 官方公開資料。」與「關於本站」（basics.html#about）、「關於作者」連結；右側可讀的「未滿 18 歲請勿飲酒｜飲酒過量有害健康｜酒後不開車」。資料來源、風味評分與 AI 插畫說明不放頁尾，集中在 basics.html#about。導覽列不顯示收藏款數。

### 5.2 Cocktail Card

圖框 4:5（540x675 或等比例），同背景、相對物件比例及基線。插畫區套用 --atlas-art-paper #FCF4E8，圖檔背景生成/適配同色，卡片正文保留 --atlas-surface。檢查紙底邊界，必要時微調圖像生成背景；object-fit: contain；固定 aspect-ratio 避免載入跳動。卡面 surface、1px line、12px 圓角，平常無重陰影。推薦、搜尋和收藏使用同一 variant，可按功能增加緊湊推薦理由列。

卡片結構由上到下：
1. 4:5 完整杯子插畫。沒有插畫時用共用杯型 SVG，圖上不加文字，alt 寫「古典杯示意圖」等杯型示意。
2. 英文酒名（h2 或 h3，Cormorant Garamond、墨藍）在上，中文酒名（Noto Serif TC、--atlas-muted）在下一行。
3. 基酒 + 1–2 個主要風味標籤（小字明確可讀）；分類在視覺需要時顯示。
4. 「看酒譜」或酒名連結，另有愛心收藏按鈕（outline 空心 / active 實心），觸控至少約 44x44，aria-pressed 及可讀名稱。卡片連結與收藏按鈕互不巢狀。
5. Finder 的卡片下方加推薦理由；同樣顯示清楚的匹配與差距，格式見 5.3。

Hover 在桌機可令 border 變深；不移動布局，避免浮誇陰影動畫。Focus 有 2–3px 高對比外圈。選取的 icon 同時改 accessible label，使非色彩訊號一致。

### 5.3 風味滑桿、複選及結果

用真實 Bootstrap .form-range。每軸一列：label 左、當前數值右；滑桿下面有端點 0「幾乎沒有」及 5「很明顯」；「不拘」checkbox 與該軸相鄰，預設勾選。勾選時滑桿用較淡的樣式、數值顯示「不拘」，但不設 disabled；點擊、拖曳或用方向鍵操作滑桿會自動取消不拘並採用所選數值，直接取消勾選時初值 3。aria-valuetext 同步為「不拘」或數值。手機可觸控拖曳，滑桿設 touch-action: pan-y，不擋頁面上下捲動。四軸（酸、甜、苦、酒感）分組清楚、間距 16–24px。甜軸左端「低甜／偏乾」、酒感軸「輕柔／濃烈」。
基酒 .form-select；香氣以可鍵盤操作的 .btn-check＋label 或 checkbox 排列，長字能換行。選取淡藍灰背景、墨藍邊與 check；香氣標籤有動態款數（基酒候選），零款仍清楚顯示。CTA「看推薦」主按鈕墨藍，重設次按鈕。
結果區：標題及筆數、推薦排序理由（前 3 款）與命中/未命中香氣或空結果；第 3 名邊界有平手時下方顯示「另有 N 款同樣接近」，按鈕展開全部同分酒卡，展開後底部另有「收合」鈕，aria-expanded 與數量同步。偏好改動後，以一行提示引導按按鈕更新。理由以一到兩行簡潔中文呈現，只列使用者有設定的軸與香氣，例如「酸 4（低 1 格）・甜 2（符合）・柑橘符合・未命中草本」；不用虛構的符合百分比。結果區、酒卡與理由都不放評分標示，評分說明只放在 basics.html#about。

### 5.4 圖鑑搜尋／篩選

Input group 放放大鏡 icon、搜尋 input、清除鈕。篩選組標題、各值/checkbox 清楚；手機「篩選」開 offcanvas，內部頂部標題和關閉鈕，底部可達的「套用／看結果」「清除」；如果變更即時套用，手機「看結果」只關閉抽屜，文案符合行為。桌面左側段落分隔細線。結果筆數、排序、已選 chips（可單獨移除）在卡片前。分頁置列表後、目前頁墨藍底白字。

### 5.5 詳情

麵包屑簡短，最後一項用英文酒名；返回圖鑑入口。主圖 4:5 畫布完整呈現，手機與標題先後順序依第 4 節。上方 IBA 分類、英文名（h1）、中文名、基酒與香氣標籤、短介，收藏鍵明顯。
風味輪廓用四條水平量尺（.progress，可依主要風味色）；旁標酸/甜/苦/酒感與 0–5 數字；不放「本站編輯評分」標示，也不放評分依據、評分方式等方法說明（只放在 basics.html#about）。0 分的量條仍有文字；待評顯示「待校準」。重複標籤可省略以減少干擾。
材料列以 list-group 或清楚語意清單呈現，用量右對齊、名稱左對齊；清單下方用一行小字（.small、--atlas-muted，維持 AA 對比）列出過敏原：已知含有寫「含有：…」，選用或依品牌需確認寫「可能含有：…」，兩者以「；」分隔；兩者都沒有時不顯示，不用 Alert。「飲用型態與口感」以 dl 列出長短飲、氣泡、口感、家族、杯型、技法、裝飾，值可連到知識詞條；桌機放在主圖下方。配方步驟為普通有序列表，不用圖示代替操作文字。知識與來源連結可辨、資料來源區域靠近配方或故事。相關酒款置底。
詳情分成風味、材料、調製、故事幾個 section，適當留白；不要堆疊大量互相分離的卡框。

### 5.6 知識與狀態

Accordion 顯示可讀章節與中英詞名，展開內容有例酒連結，最多 3 款，用正式插畫。來源集中在知識頁底部，「關於本站」不折疊。首頁分類入口只放插畫、名稱與款數。Toast 放底部右側／手機底部中央，避免遮擋主要按鈕，適當時間退出且重要錯誤有持久文字訊息。取消收藏的 Toast 附「復原」按鈕。 
Loading：固定尺寸的簡潔 placeholder 或文字搭 spinner，aria-live。Error：清楚說明失敗與「重試」按鈕。空結果：說明零筆並提供「清除條件」。空收藏：一句說明、按鈕去圖鑑或探索。Invalid detail：明確找不到及返回圖鑑。所有元件準備 default、hover、focus-visible、selected、disabled（如適用）、loading/error/empty（如適用），讓設計稿含實際狀態。

### 5.7 首頁精選輪播

surface 底、1px 細線、12px 圓角，圖框 4:5。內容為英文酒名、中文酒名、簡介與「看酒譜」外框按鈕，不放收藏鍵與風味標籤。控制列在輪播下方：左右各一個 44px 按鈕，中間為 12px 圓點，目前一張填滿墨藍。所有輪播項目疊在同一格，高度取最高的一張。不自動播放。

### 5.8 調酒文化

頁籤為文字加底線，目前頁籤用赤陶底線，細線分隔。播放區 16:9、art-paper 底，插畫完整置中，上方疊墨藍圓形播放鍵（手機 52px，平板起 72px）。播放清單用 list-group，每列至少 44px 高，目前一款用 soft-blue 底與左側赤陶線。清單上方三個分類按鈕連成一組，目前分類用 soft-blue 底與底部赤陶線。清單高度 992px 起 420px、1200px 起 480px，內部捲動；992px 以下改為展開鍵，預設收合。地圖標記為 18px 赤陶圓點加 surface 外圈；彈窗用 surface 底與網站字體。地圖高度手機 380px、平板 440px、桌機 560px。

## 6. 六頁高保真原型驗收

Claude Design 先完成 390px 與 1440px 的 library、finder、detail 三頁，再將已通過的 design tokens 和 components 應用於 home、basics、favorites；最終六頁都展示兩尺寸。匯出可為畫面、HTML 或 handoff bundle，其為視覺參考；實作按照 spec.md 的 Bootstrap 和資料契約。畫面以真實示例（如 Daiquiri、Negroni、Mojito、Dry Martini、Long Island Iced Tea、Espresso Martini），至少有一個偏長酒名以及實際繁中內容，避免 Lorem ipsum。
必要原型狀態：
- Library 手機開啟篩選、選兩個條件、結果列表及零結果；桌面篩選常駐、同一組資料。
- Finder 預設不拘、調整值與有選香氣、三筆推薦理由、無候選、變更條件待更新。
- Cocktail Detail 有完成與收藏中、無效 id。
- Favorites 一款已收藏、移除最後一款後的空狀態。
- Basics Accordion 展開與收合；Home 首屏主要 CTA 可立即使用。
原型可使用具體小型測試資料呈現設計狀態，清楚標示測試分數。確認布局、操作路徑、字級及圖像可辨，再移交程式實作。

定稿原型在 docs/references/prototype/sip-atlas-handoff/，元件對照在 docs/component-map.md。原型 README「定稿時改掉的規則」已於 2026-12-18 逐項檢討並併入本文件與 spec.md；之後兩者與原型或其 README 不同時，以 spec.md 與本文件為準。

## 7. 圖鑑插畫 Art Direction

### 7.1 母圖與第一批

使用本次修正 Negroni 半片橙的 illustration-reference.png（三杯並排參考板）作圖像母圖。從左到右 Negroni、Mojito、Daiquiri。共同特點：暖象牙紙、細而斷續的暖灰／淡褐墨線、局部透明淡彩、大面積紙色留白、隨色塊局部出現的細半色調網點、微紙紋及共同底線；杯型仍按各自實際高度呈現。參考板只作風格與構圖引導，正式卡片為獨立 4:5 完整單杯圖。使用同一母圖反覆提供參考，目標為系列一致；不得假設僅輸入同段文字就必然一致。

| 種子酒 | 視覺核對要點 | 配方來源 |
|---|---|---|
| Negroni | 透明矮杯（old-fashioned）、紅橙／琥珀液體、冰塊、可辨識直切邊的半片橙（不是整片圓橙） | https://iba-world.com/iba-cocktail/negroni/ |
| Mojito | 高球杯呈現、清透微綠、冰塊薄荷、有氣泡感、薄荷枝與萊姆片 | https://iba-world.com/iba-cocktail/mojito/ |
| Daiquiri | 冰鎮雞尾酒杯，選 coupe 作本圖鑑呈現，淡黃色略混濁；濾出冰塊、無裝飾 | https://iba-world.com/iba-cocktail/daiquiri/ |

上述圖像依官方處理方式與裝飾核對；高球、coupe 是合適的館方呈現選擇。參考板中短杯自然較矮、高球與高腳杯更高，底線接近一致。本輪已依確認的輕盈淡彩及局部加強網點方向更新母圖，作為 art-v1.2 的系列參考。個別生成圖仍需人工對照。

### 7.2 單杯生成規格

- 4:5 portrait，原始輸出例如 1024x1280 或工具最接近比例，正式 800x1000 WebP（列表可使用 400x500 版本或依實測網路決定）；先保留高品質原稿，壓縮後確認細線。
- 插畫紙底以 #FCF4E8 的淺暖象牙紙作為背景目標。母圖紙色略有自然變化，圖框使用 --atlas-art-paper: #FCF4E8；紋理細微、低對比，最後並排檢查淺底及畫布邊緣，正式輸出底色應與圖框自然銜接。卡片文字區使用 surface。
- 角度一致，平視略俯約 15°，同樣光向。墨線採細而略斷續的暖灰／淺褐線、自然粗細及局部簡筆，杯身保留空白紙色；以通透、不完全填滿色塊的淡彩及少量乾筆描出酒液、冰塊與裝飾。 
- 半色調網點（halftone）：在原有杯底接觸陰影外，於少數液面濃色區、冰塊下方、葉片陰影或杯壁邊緣添加細小稀疏網點。網點油墨呼應該區域的酒液或裝飾，密度依圖案、色深漸變並自然淡出。網點覆蓋與疏密按每杯調整，保留大面積未印刷紙白；避免全圖一致密度、重黑墨線或重印刷雜訊。
- 以每杯真實配方與外觀為基礎選擇低至中低飽和的顏料：酒液、裝飾與葉色可自然變化，不套用網站墨藍／赤陶固定染色；用留白呈現透明和亮部。
- 完整杯子含杯口、杯腳、底座；水平居中，杯底目標畫布高度 79–83%，短杯可自然矮於高球。留白約 12–18%；同類杯型體積及線條粗細一致，杯子比例自然且足以縮圖辨識。
- 每張一杯，無文字、logo、水印、人物、桌面場景、散落原料、過多花飾或背景道具；配方中真的包含裝飾才畫。極簡安靜、克制色彩。
- 文件名以穩定 slug 命名 images/cocktails/<id>.webp，例如 negroni.webp。alt 描述實際成品杯型、顏色與特徵，不塞搜尋關鍵字。不把圖當成配方來源。
- 先做 3 張獨立正式檔，縮至 150–200px 寬並排驗收，再做每批 6 張，直到 54。用同一參考板及已通過的相近杯型單圖；每批由人檢核杯型、裝飾、冰、液色、背景、邊距、基線及紙紋。缺圖時選對應 glassware 示意並標明。

### 7.3 固定 AI prompt（可搭配英文，替換酒款欄位）

Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 80% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict [COCKTAIL NAME] in [GLASS], with [LIQUID COLOR / CLARITY], [ICE], [GARNISH]. Follow the supplied recipe notes, including no garnish or no ice when applicable; for Negroni the garnish is a distinctly semicircular half orange slice with a straight cut edge. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.

### 7.4 插畫生產表（每款工作表要補）

| 欄位 | 例值 |
|---|---|
| id | negroni |
| recipeUrl | IBA 個別配方 |
| glass | old-fashioned |
| appearance | translucent ruby-orange |
| ice | several ice cubes |
| garnish | half orange slice |
| promptVersion | sip-atlas-art-v1.2 |
| referenceFile | illustration-reference.png |
| alt | 矮杯中的紅橙色 Negroni，冰塊及可辨識直切邊的半片橙（不是整片圓橙） |
| status | draft / needs revision / approved |
| asset | images/cocktails/negroni.webp |

批次終審：對照同類杯型並排；確認裝飾不偏離官方配方、重要形狀清楚、線條輕盈、酒液色彩克制但能反映該杯特徵、留白與網點比例自然；沒有 AI 生成文字、杯柄斷裂、重複玻璃層、怪異裝飾或截切。縮至圖鑑卡使用尺寸仍能辨認杯型，網點保留細微印刷感。若存在實際配方與變體，圖像標明呈現採用哪個版本。

## 8. 設計交付清單

- [x] 色票、字體、間距、邊框、圖片規格（本文件 v1.2）
- [x] 插畫母圖（本輪更新）
- [ ] 三種杯型獨立正式輸出及每款 alt
- [ ] Navbar、Button、Card、Form、Offcanvas、Badge、Pagination、Progress、List group、Accordion、Toast、Alert 的樣式和狀態
- [ ] 6 頁兩尺寸原型及主要邊界狀態（第 6 節）
- [ ] Bootstrap class mapping、原型交付檔／畫面、設計決定記錄
- [ ] 插畫 12→30→54 製作清單聯結
- [ ] 來源與限制：配方與文化敘述來源、圖片為 AI 生成的圖鑑插畫、風味是本站校準評分

將定稿原型、母圖、實作所需的獨立小圖放 docs/references/ 或 images/ 對應資料夾，共用 spec.md、design.md。設計變更先更新 token 或共用元件規格，然後逐頁驗證兩種尺寸，避免每頁獨自選色、字級及卡片。
