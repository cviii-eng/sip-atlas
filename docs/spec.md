# Sip Atlas｜經典調酒風味圖鑑
## 產品與技術規格 v2.1｜四軸推薦、分層收錄與部署

日期：2026-12-17（v2.1：新增工作簿與插畫原圖位置、資料對照、分階段任務、四軸基準酒）。語系：臺灣繁體中文（zh-Hant-TW），保留官方英文酒名。
本文件供期末前端專題、Claude Design、Claude Code 與 Codex 共用。與 design.md、prompts.md 搭配；若課程另有指定版本、元件數量或繳交規則，以實際課程規範調整並記錄。

## 1. 專題定位

Sip Atlas 是結合個人風味推薦、經典調酒圖鑑、調酒知識與收藏的互動式教育網站。主要對象為對調酒文化感興趣、尚不熟悉酒名或基酒的成年使用者。使用者能從「我偏好什麼風味」出發，探索酒款、理解差異、閱讀材料與調製方式，並保存感興趣的條目。

- 核心體驗：從口味 → 推薦理由 → 酒款詳情 → 收藏 → 隨時回訪。
- 次要體驗：從 IBA 分類、基酒或香氣探索 → 搜尋與比較 → 閱讀相關知識。
- 專題亮點：可解釋的推薦演算法、結構化資料、互動表單、RWD、Bootstrap 元件、自製一致插畫、來源可追溯。
- 成功條件：初次使用者能在手機上完成核心體驗；所有已發佈酒款均有有效的資料與詳情連結；推薦理由與輸入、資料相符；七頁有一致的導覽與設計系統。
- 站名 Sip Atlas；中文副標「經典調酒風味圖鑑」。
- 展示用一句話：「從你喜歡的風味，找到值得認識的經典。」

## 2. 收錄規模與內容決策

目前已發佈 54 款，三個 IBA 分類各 18 款。

首批 12 款為期末必做最低範圍；30 款為主要目標；54 款為有時間且內容品質通過檢查時的擴充上限。三個 IBA 分類在 12／30／54 階段各 4／10／18 款。本文件保留完整 54 款選錄清單及穩定 id。首頁、分類、圖鑑、分頁、推薦與交付成果全部由實際已發布資料計算。

| 分類代碼 | 顯示名稱 | 官方英文名 | 12 款階段 | 30 款階段 | 54 款階段 |
|---|---|---|---:|---:|---:|
| unforgettables | 難忘經典 | The Unforgettables | 4 | 10 | 18 |
| contemporary | 當代經典 | Contemporary Classics | 4 | 10 | 18 |
| new-era | 新時代調酒 | New Era Drinks | 4 | 10 | 18 |

### 2.1 每款必備

中英文名、搜尋別名、IBA 分類、主要基酒（可多值）、酸、甜、苦、酒感四軸的本站評分及理由、香氣標籤、長短飲與氣泡型態、口感、白話短介、材料及用量單位、依序整理的調製步驟、杯型與技法、裝飾、配方過敏原資訊及查核狀態、官方個別酒譜網址、最後核對日期、插畫與替代文字。每款均使用共用詳情模板。

最低交付為 12 款完整酒譜、四軸風味校準、12 張專屬插畫與七頁功能；可擴到 30 款完整內容及視時程再擴 54 款。超出首批若圖輯尚未完成，可用核對過的共用杯型圖；圖上不加文字，以 alt 註明杯型示意（例如「古典杯示意圖」）。首批故事優先整理（例如 80–160 字），有獨立可信來源才刊出；依實際完成篇數呈現。未完成的酒款留在工作簿草稿，不為湊數發布。

### 2.2 分類、選集與未來擴充

- IBA 分類為單值，依官方名單記錄。以 id 連結類別字典。
- 基酒為多值。例：主基酒可包含 gin 與 rum；與用於調味的材料分開。無單一典型基酒的酒款可選 aperitif、wine、liqueur 等受控分類。
- 香氣 aromas 為多值，依配方及可信風味描述校準。建議字典：citrus 柑橘、berry 莓果、orchard-fruit 果園水果、tropical 熱帶水果、herbal 草本、floral 花香、nutty 堅果、coffee 咖啡、cocoa 可可、spice 香料、smoky 煙燻、oak-vanilla 木質／香草、caramel 焦糖、savory 鹹鮮。香氣選項旁顯示目前酒款集合的動態款數，罕見香氣仍可選。奶油質地屬口感，乳香若有需要可加 dairy aroma 字典，不能用香氣推斷過敏原。
- 飲品型態 drinkFormat 為單值：short 短飲、long 長飲、other 其他／不易界定。依本站編輯規則看實際服務方式與延長酒液的 mixer 份量，不單靠杯子高度，也不等同酒精濃度。氣泡 carbonation 為 still 無氣泡、sparkling 有氣泡、unknown 待確認。例：Negroni 是短飲；Mojito 是長飲、有氣泡。若多種官方服務方式，用 other 或明示採用版本。
- 口感 mouthfeel 為多值：light 輕盈、rounded 圓潤、silky 絲滑、creamy 奶油感、foamy 泡沫感；氣泡另有獨立欄位。口感為編輯描述，不能單憑奶油感推論含乳。
- 調酒家族 families 為多值的編輯導覽標籤：sour 酸酒類（Daiquiri、Whiskey Sour）、spirit-forward 烈酒主導型（如 Negroni、Manhattan）、highball 高球類（如 Cuba Libre）、fizz-collins 氣泡長飲類、aperitif 開胃型、tropical 熱帶／Tiki 風格、dessert 甜點風格、coffee 咖啡調酒、savory 鹹鮮型（如 Bloody Mary）。家族屬本站導覽，和 IBA 分類並行，可因實際收錄情況縮減。Finder 核心只以四軸與香氣計分、基酒先篩；長短飲與氣泡先做圖鑑篩選，口感與家族可在詳情/知識頁連結並視時程加圖鑑篩選。
- 自訂選集 collections 為多值，例：咖啡風味、氣泡調酒、台灣茶香、無酒精調飲。非 IBA 酒款的 ibaCategory 為 null、附獨立可信配方來源，另行標示收錄來源。加入選集不複製酒款。
- 54 款屆時再擴充至更多 IBA 酒款。其他階段可加入比較 2–3 款、食材反查或無酒精調飲；先完成本版驗收。

### 2.3 內容來源與製作流程

1. 以 IBA 官方清單及個別酒譜為配方、分類的第一參考。2026-12-16 逐一比對官網三分類的兩頁名單，網頁每類 34 款、共 102 項，本站 54 個選錄酒名與分類均找到。IBA 2026 官方專書介紹記為 101 款；網站名單和出版品範圍可能不同，保留兩個來源，不推測差異是哪一款。發布前逐款再開官方個別配方並記錄核對日。
2. 維基百科《雞尾酒列表》可作基酒瀏覽、中文別名與延伸資料線索，重要敘述回查條目所引的可靠來源。採用台灣讀者常見的顯示名稱，其餘保留為別名。
3. 酒譜要用自己的中文整理，材料及份量忠實轉錄，步驟重新表達；不要整段複製文章、也不要直接搬用官方照片。文化故事若有多種起源說法，寫出有來源的版本與分歧；無可靠來源可省略故事。
4. 採用站內一致的主要基酒、杯型、技法、風味標籤字典。原份量保留，例如 ml、barspoon、dash、tsp、piece、drops、as needed；未定量材料用 note，勿猜毫升。配方如有選用材料或變體，明記 optional 或另以有來源的註解說明。
5. 先評 3 款並互相比對，再評 12 款與其他批次。風味分數是網站編輯者按配方（及實際品飲／可靠描述若有）所作主觀估計，對讀者明示，避免稱為 IBA 分數、實測精準數值、AI 健康／飲酒建議。
6. 依已核對的杯型、酒液、裝飾、冰塊及呈現方式製作 AI 插畫。未核對的酒款先用共用杯型圖（alt 註明示意），插畫修正後再發布。配方威士忌等品種或實際酒杯不確定時，不補造。
7. 依 IBA 配方的明示成分、選用材料、裝飾與實際品牌原料標籤檢查過敏原。Mai-Tai 杏仁糖漿（tree-nuts）、Clover Club／Pisco Sour 蛋白（egg）、Alexander 鮮奶油（dairy）是已核對的配方成分例。Whiskey Sour 有選用蛋白，列為需確認。複方利口酒、果汁、糖漿、亞硫酸鹽與酒吧共用器具須依品牌/實際製作確認，沒有資料不宣稱無過敏原。本教育網站的成分提示不是包裝食品的法定檢驗/標示，也不保證適合過敏者。
8. 工作簿 content/sip-atlas.xlsx 為唯一編輯資料來源，欄位對照見 docs/data-mapping.md，透過 scripts/export-workbook.py 轉為網站 JSON；逐款來源、審核狀態及圖檔須通過 scripts/validate-data.py。日後修正中文譯名、圖或評分只修改同一筆資料，保持已發布 id。

來源入口：
- https://iba-world.com/cocktails/
- https://iba-world.com/cocktails/the-unforgettables/
- https://iba-world.com/cocktails/the-contemporary/
- https://iba-world.com/cocktails/the-new-era/
- https://iba-world.com/the-official-iba-101-cocktails/
- https://zh.wikipedia.org/zh-tw/雞尾酒列表
- https://iba-world.com/iba-cocktail/mai-tai/
- https://iba-world.com/iba-cocktail/clover-club/
- https://iba-world.com/iba-cocktail/alexander/
- https://iba-world.com/iba-cocktail/whiskey-sour/
- https://iba-world.com/iba-cocktail/pisco-sour/
- 食藥署過敏原資料：https://www.fda.gov.tw/TC/newsContent.aspx?cid=4&id=t622859
- 國庫署飲酒警語參考：https://www.nta.gov.tw/singlehtml/296?cntId=nta_75_296

## 3. 資訊架構

主導覽七項，順序為首頁、風味探索、調酒圖鑑、調酒知識、調酒文化、收藏、關於作者。「調酒圖鑑」是下拉選單的按鈕，選項為全部酒款（library.html）與三個 IBA 分類（library.html?category=對應代碼）。「關於作者」以新分頁開啟 https://drchao.nuk.edu.tw/~a1126150/homework/myself.html。網站共七頁，酒款詳情由酒卡或網址進入。首頁 logo 回首頁。
全站頁尾顯示站名、「酒譜與分類參考 IBA 官方公開資料」、「關於本站」連結（basics.html#about）、「關於作者」連結及「未滿 18 歲請勿飲酒｜飲酒過量有害健康｜酒後不開車」教育性文字。資料來源、風味評分方式與 AI 插畫說明集中在 basics.html#about。主導覽標示當前頁（aria-current）；詳情頁將圖鑑標示為上層。每頁用主標題、main、合理 h2/h3 階層、可見鍵盤焦點及跳至主要內容連結。

### 3.1 首頁 index.html

目標：使用者在第一屏知道網站可做什麼，能選擇立即探索或圖鑑。

- Hero：副標「經典調酒風味圖鑑」、主標「Flavors & Classic Recipes」、一句「探索調酒的風味與酒譜。」、主要按鈕「風味探索」→ finder.html、次要按鈕「瀏覽調酒圖鑑」→ library.html；一張核對後的主視覺插畫。
- 三個 IBA 分類入口：只顯示類別名稱（中英文）、該類酒款插畫與已發佈數量（由資料計算），不放短描述；連到 library.html?category=對應代碼。
- 精選酒款：輪播，列出有精選排序的已發佈酒款，依 featuredRank 排列；目前 6 款為 Daiquiri、Negroni、Mojito、Espresso Martini、Bramble、Pina Colada。每張放插畫、中英文酒名、酒款簡介與酒譜連結。不自動播放；可用前後按鈕、指示點與手機左右滑換張。各張高度一致，換張時頁面不移動。
- 認識風味的簡短入口：連到 basics.html 的 sour、spirit、aroma、short-long 詞條。頁尾共用。
- 載入／失敗：資料區域顯示狀態，失敗可重試；導覽入口仍可使用。

### 3.2 風味探索 finder.html

目標：不知正式酒名也能找到合適的調酒，並理解排序。

- 基酒下拉：不限（預設）、從已發佈且可推薦的 bases 生成選項。單選代表嚴格篩選「只看此基酒」，同款多基酒時，只要包含該基酒即可。
- 四個獨立 input type=range（酸、甜、苦、酒感，0–5 整數），每項可選「不拘」，預設不拘。不拘時滑桿用較淡的樣式但不鎖住：點擊、拖曳或用方向鍵操作滑桿，就自動取消該軸的不拘並採用所選數值；上下捲動頁面時經過滑桿不算操作。直接取消勾選「不拘」時初值 3；重新勾選後不計分，數值顯示「不拘」。顯示數值、兩端意義並連結 label，以 aria-valuetext 讓螢幕閱讀器讀出「不拘」或數值。甜度左端「低甜／偏乾」、酒感左端「輕柔」右端「濃烈」，0 是感知幾乎沒有，酒感 0 仍可能含酒精；不拘不計分。
- 香氣複選：Bootstrap check buttons 或 checkbox。空陣列表示不拘。選項旁顯示基酒篩選後符合已發布、已校準資料的動態款數（忽略當前香氣選取），零款保留並標示。若換基酒造成已選香氣零款，保留條件並清楚提示。香氣以 1×未命中比例參與總分。在表單旁連到風味知識。
- 提交「看推薦」、重設「清除偏好」。重設恢復預設、回到初次狀態。推薦採提交時計算的輸入快照，修改後提示「偏好已變更，按看推薦更新」，避免舊結果被當成新結果。
- 結果：預設前三款；有與第 3 款總分相同的未顯示酒款時，在結果下方呈現「另有 N 款同樣接近」可展開所有截止同分酒，展開後清單底部也有「收合」鈕。順位/同分以未四捨五入總分計算，理由只列使用者有設定的項目，顯示味覺差異、命中與未命中的香氣，保持一到兩行，例如「酸 4（低 1 格）・甜 2（符合）・柑橘符合・未命中草本」，不拘的軸不列；收藏及詳情連結、aria-live="polite"；手機／鍵盤提交後可將焦點移到結果標題（tabindex="-1"）。全不拘的精選不顯示同分。
- 無合適基酒候選／只選香氣零命中：清楚說明，可清除該組條件重新計算；不暗中改變篩選。全不拘用「本站精選」標題。若不足 3 款按實際數量顯示。
- 本頁不放本站評分標示；評分說明只放在 basics.html#about。
- 推薦偏好載入時採預設。從詳情頁返回（瀏覽器上一頁或導覽列）與重新整理時，還原偏好、推薦結果與同分展開狀態，上一頁與重新整理另外還原捲動位置；存在 sessionStorage 的 sip-atlas:finder:v1，只在同一分頁有效，「清除偏好」會重設。

### 3.3 調酒圖鑑 library.html

目標：對實際已發佈的 12、30 或 54 款資料可快速查找，所有條件有清楚狀態。

- 搜尋欄：搜尋中文、英文與 aliases，label / placeholder「搜尋酒名，例如 Negroni」。
- 篩選：IBA 分類單選（全部＋3 類；若有非 IBA 則另加「其他選集」入口）、基酒複選、香氣複選、長短飲單選、氣泡單選（皆含不限）。口感及家族可先從知識或詳情顯示，如果有時間可加入次要複選組。採 responsive offcanvas：lg 以上常駐，以下按「篩選」開啟側邊面板。共用同一組 DOM 控制項，手機與桌機狀態一致。
- 不同篩選組交集；同組複選聯集。例：琴酒或蘭姆酒，且有柑橘或草本，且符合分類。
- 結果標題、動態筆數、作用中條件摘要、清除全部按鈕、排序（預設英文名 A–Z；可選 Z–A、精選優先）。
- 12 款／頁；不篩選時 12 款為 1 頁，30 款為 3 頁，54 款為 5 頁。改搜尋、篩選、排序時回第 1 頁；分頁按 session 內目前查詢狀態。顯示上一頁／下一頁及可達頁碼；當前頁 aria-current="page"，無結果隱藏分頁。
- 共用酒卡：圖片（沒有插畫時用共用杯型圖，圖上不加文字，alt 註明杯型示意）、酒名（英文在上、中文在下）、基酒與 1–2 個風味標籤、可讀收藏鍵、進入詳情。整卡視覺可點區使用合法連結結構，收藏為獨立 button，避免互動元素巢狀。
- 空結果顯示「找不到符合的酒款」、現有條件及清除入口；讀取失敗提供重試，和空結果區分。

網址與返回：
- example: library.html?q=gin&category=unforgettables&base=gin&aroma=citrus&aroma=herbal&format=long&carbonation=sparkling&sort=az&page=2
- 缺省為 q 空、category 全、base/aroma 空、format/carbonation 不限、sort=az、page=1。
- 複選使用同名重複 query parameters，encode/decode 用 URLSearchParams。
- 初次載入、直接進入連結、瀏覽器上一頁/下一頁均由網址還原條件與頁次；非法分類/排序等回到預設；不合法 page 夾到有效範圍。搜尋輸入可用 replaceState（debounce 約 150–250ms），套用搜尋時不改動輸入框的文字與空格，明確套用、分頁等用 pushState。popstate 只同步 UI 與結果，避免再寫入 history。
- 由列表開詳情可依正常瀏覽器返回；詳情有返回圖鑑連結，可傳入受驗證的同站 library.html query，不接受任意外部 return URL；直接進詳情時回圖鑑預設。

### 3.4 酒款詳情 cocktail.html?id=...

目標：每款都有完整可分享的直接入口，便於理解風味和配方。

- Breadcrumb：首頁／調酒圖鑑／英文酒名；返回圖鑑。
- 雙語酒名（英文為 h1 在上，中文在下），分類、主要基酒、風味標籤、短介、收藏鍵、主插畫及替代文字；杯型圖只在 alt 註明示意，圖上不加文字。
- 「風味輪廓」：四條水平刻度（酸、甜、苦、酒感）／Bootstrap Progress，旁附 0–5 明確數字及文字摘要。顏色輔助辨識。詳情頁不放「本站編輯評分」標示，也不放評分方法說明（評分依據、評分方式、校準日）；評分說明只放在 basics.html#about。
- 「材料」以 list-group 或語意列表展示名稱、用量及單位；選用材料清楚標示，首版固定原食譜份量。材料清單下方以一行小字列出過敏原中文名稱：allergens.contains 顯示「含有：…」，allergens.check 顯示「可能含有：…」，兩者都有時同一行以「；」分隔，例如「含有：蛋；可能含有：亞硫酸鹽」；兩者都空時不顯示這一行。詳情頁不顯示過敏原備註、來源與審核狀態；allergens 資料欄位與驗證規則不變。
- 「調製方式」有序列表，按實際順序。
- 「飲用型態與口感」：長短飲、氣泡、口感、家族（有資料才顯示），以及杯型、技法、裝飾；長短飲與氣泡連到圖鑑條件，口感、家族、杯型、技法連到對應的知識詞條：口感一律連 #mouthfeel，家族只有酸酒類（#sour-family）與烈酒主導型（#spirit-forward）有詞條，杯型與技法連同名詞條；沒有對應詞條的只顯示文字。若資料無特定裝飾則顯示「無」。
- 「文化與故事」：每款短介，精選有來源的故事段落；出處放段落後。沒有查得可靠故事時省略擴充段落。
- 「資料來源」：IBA 個別酒款可點連結、核對日期、其他參考資料（如有）。
- 「你可能也想認識」：排除自己，選最多 3 款有共同基酒／香氣的已發佈酒，先按重疊數後英文名；若無則省略。
- 無 id、未知 id、草稿 id：顯示「找不到這款酒」，返回圖鑑；避免把用戶網址字串直接插入 HTML。

### 3.5 調酒知識 basics.html

目標：用白話介紹探索網站時遇到的概念，形成從知識到酒譜的路徑。

- 頁內導覽錨點 #bases、#glassware、#techniques、#flavors、#culture、#about。
- 關於本站（#about）：不折疊，文字固定如下。評分說明只放在這裡，頁尾的「關於本站」連到這裡。
  - 資料來源：酒譜與分類參考 IBA（國際調酒師協會）官方公開資料。
  - 風味評分：酸、甜、苦、酒感的分數是本站編輯依配方估計，非 IBA 評分，也不是實測數值。0 幾乎沒有、1 輕微、2 可辨識、3 明顯、4 強烈、5 主導。
  - 插畫：本站插畫由 AI 生成，用來呈現杯型、酒色與裝飾，實際成品可能不同。
- 詞條的條目、文字與來源網址一律取自工作簿「知識詞條」（data/glossary.json），每條最多列 3 款相關酒款，來源集中在頁面底部。錨點為詞條 id，例如 #gin。
- 基酒：gin 琴酒、rum 蘭姆酒、whiskey 威士忌、vodka 伏特加、tequila 龍舌蘭、brandy 白蘭地，依收錄資料補其他基酒。
- 杯型：coupe/cocktail glass、old-fashioned、highball/collins，以及資料實際使用的其他杯型。
- 技法：shake、stir、build、muddle、strain 依實際出現補充。每項中英文、用途、1–2 個代表酒款。
- 風味：酸甜苦與酒感如何評、香氣與味覺差異、dry 常見含義與上下文、長短飲、氣泡、口感與調酒家族的實例；酒感不等於 ABV。
- 文化：IBA 酒單與分類簡介，不放精選故事入口；可依酒名跳回詳情。
- 以 Accordion 分組，每章預設展開第一條；詞條連酒款詳情／套用篩選的圖鑑。詞條錨點先展開該條，章節錨點展開該章第一條。

### 3.6 調酒文化 culture.html

目標：用影片與地圖認識經典調酒。資料取自工作簿「影片」「起源地」兩張工作表（data/culture.json）。

- 以 Bootstrap Tabs 分「影片」「起源地圖」，預設影片。
- 影片：取自各款 IBA 原頁的 YouTube 影片。播放清單上方有三個 IBA 分類按鈕，一次只列一類，預設為第一支影片所屬的分類；切換分類不更換目前影片。992px 以上清單固定高度、內部捲動；以下預設收合，按展開鍵或分類按鈕展開，選片後收合並回到播放器。沒有官方影片的酒款不列入（目前為 Paloma，54 款中有 53 支）。播放區 16:9，以該款插畫為封面，按下播放才載入 YouTube。換酒款或切換頁籤時移除播放中的影片。附「在 YouTube 觀看」連結。
- 起源地圖：Leaflet 搭配 OpenStreetMap 圖磚，顯示 OpenStreetMap 版權。標記彈窗顯示酒名、地點、說明與酒譜連結；座標相同的酒款共用一個標記。旁邊清單列出相同內容，來源集中在頁籤底部。
- 地點、說明與座標一律取自工作簿，不在程式中增加或改寫。
- 第一次切到地圖頁籤才建立地圖；圖磚讀不到時顯示提示，清單仍可用。
- YouTube 與 OpenStreetMap 需要來源網址，頁面與伺服器不設定會擋掉 Referer 的 Referrer-Policy。

### 3.7 收藏 favorites.html

目標：在同瀏覽器、同網站來源保存收藏與輕鬆回訪。

- 收藏數量、共用酒卡、進入詳情、取消收藏。顯示順序採新收藏在前，操作後即時更新數量與 active 狀態。
- 空狀態含「到圖鑑找酒」「探索我的風味」連結。取消最後一款後進空狀態。
- 收藏鍵採 button 與 aria-pressed；可讀文字如「收藏 Negroni」或「取消收藏 Negroni」，視覺圖示與狀態一致。Toast 顯示收藏動作及在儲存失敗時的實際狀況；取消收藏的 Toast 提供「復原」，復原後回到原本順序。
- localStorage key: sip-atlas:favorites:v1，儲存 JSON array of unique cocktail ids（最新先）；舊／損毀值、無效 id 安全讀取而不破壞頁面，未發佈的 id 不顯示。切換收藏頁時以最新狀態重新讀取，監聽同源 storage 事件或 pageshow 同步跨分頁與返回快取。
- localStorage 不能使用時支援當前頁面暫存並如實顯示「此瀏覽器目前無法儲存，重新整理可能遺失」；收藏頁載入時就檢查能否儲存，不能時說明可能遺失與可能的原因。沒有帳號及跨裝置同步。

## 4. Bootstrap 及前端技術

首版：HTML5 多頁網站、CSS、Bootstrap 5.3.x（實作時選定並固定版本）、原生 JavaScript ES modules、靜態 JSON、localStorage。所有頁面都使用同一版 Bootstrap CSS 與 JS bundle（含 Popper）。本地開發使用 HTTP，例如在專案根目錄執行 python -m http.server 8000，瀏覽 http://localhost:8000/。直接雙擊 HTML 的 file:// 環境常因瀏覽器限制使 fetch JSON／ES module 無法載入；以 HTTP 本機伺服器運行。期末上傳到老師提供的個人空間，資料夾名稱為 project，首頁為 project/index.html，網址形如 /~student/project/。以 python scripts/build-submission.py 產生 dist/project/：先跑工作簿輸出與資料驗證，有錯即停止；只複製七頁引用、JS import 鏈與已發佈資料用到的檔案；再檢查沒有絕對路徑、檔名大小寫與引用完全一致、沒有引用未包含的檔案。上傳整個 dist/project/ 資料夾內容。所有 JSON、圖、頁面與 vendor 路徑均使用相對路徑，支援任意子目錄；上傳後實際點七頁並測深層 id、重整、資產載入。GitHub repo 只作備份，不使用 GitHub Pages。

建議將固定版 Bootstrap 資產置於 vendor/ 便於課堂離線預覽；如用 CDN 記錄版本與 integrity，依課程要求處理。網站核心不需後端、登入、外部即時推薦或 API key。

| 元件／機制 | 具體使用 | 驗收 |
|---|---|---|
| Navbar、Collapse | 全站 .navbar-expand-lg，行動版 toggler | 可收合、鍵盤可用、目前頁 |
| Dropdown | 導覽列「調酒圖鑑」 | 滑鼠、觸控與鍵盤皆可開合 |
| Carousel | 首頁精選酒款 | 不自動播放、可滑動、高度一致 |
| Tabs | 調酒文化的影片與起源地圖 | 方向鍵切換，地圖正常顯示 |
| Ratio | 調酒文化的播放區 | 維持 16:9 |
| 網格、utilities | .container、.row、.col-*、.g-*、.d-* | 手機 1、md/lg 2、xl 3 欄（圖鑑有側欄） |
| Card | 推薦、圖鑑、相關酒款與收藏的同一渲染器 | 同 id 的資料和收藏一致 |
| Buttons、Form select、Checks | 基酒、香氣、送出、清除、收藏 | default、focus、active、disabled |
| Form range | 四維 0–5 滑桿 | 方向鍵、label、數值、不拘 |
| Input group | 圖鑑搜尋 | 可輸入並清除 |
| Responsive Offcanvas | 圖鑑套用篩選，.offcanvas-lg | 同一組控制項跨 breakpoint |
| Badge | 基酒、香氣和分類 | 可讀、非僅靠顏色 |
| Breadcrumb | 詳情頁導覽 | 鍵盤、可回圖鑑 |
| List group | 酒譜材料清單 | 名稱、份量對齊 |
| Progress | 風味刻度 | 數值／可讀 label，0 合法 |
| Accordion | 基礎知識 | 展開收起、鍵盤 |
| Pagination | 圖鑑頁次 | 首末頁及零結果 |
| Toast | 收藏狀態 | aria-live、操作回饋 |
| Alert / Spinner | 載入、錯誤、零結果 | 中文明確訊息及可恢復操作 |

上述 19 列元件／機制要能從實際頁面操作驗收。課程若另外指定 Tooltip 或 Modal，可將有意義的互動加到知識頁或酒款比較，保持資訊層級及可及性。Bootstrap 官方文件：https://getbootstrap.com/docs/5.3/

## 5. 專案結構

```text
sip-atlas/
├── index.html、finder.html、library.html
├── cocktail.html、basics.html、culture.html、favorites.html
├── AGENTS.md              # 共用規則
├── CLAUDE.md              # 只寫 @AGENTS.md
├── README.md
├── requirements.txt       # Python 腳本套件
├── package.json           # 讓 Node 以 ES module 執行測試，無相依套件
├── content/
│   └── sip-atlas.xlsx     # 唯一資料來源
├── data/                  # 腳本產生，不手改
│   ├── cocktails.json
│   ├── taxonomy.json
│   ├── glossary.json
│   └── culture.json       # 影片與起源地
├── css/
│   └── style.css
├── js/
│   ├── data.js            # 載入、快取、錯誤恢復
│   ├── cards.js           # 共用酒卡
│   ├── storage.js         # 收藏
│   ├── recommend.js       # 推薦計算，不操作 DOM
│   ├── finder-state.js    # 探索頁偏好的暫存與還原
│   ├── glossary.js        # 酒款欄位對應知識詞條
│   └── home.js、finder.js、library.js、detail.js、basics.js、culture.js、favorites.js
├── images/
│   ├── cocktails/         # <id>.webp
│   ├── glassware/         # 杯型示意 SVG
│   └── brand/             # Logo、首頁主圖
├── art/
│   └── originals/         # ChatGPT 原圖，網頁不直接讀取
├── scripts/
│   ├── export-workbook.py   # 待實作，任務 01
│   ├── validate-data.py     # 待實作，任務 01
│   ├── optimize-images.py   # 已提供
│   ├── build-submission.py  # 產生繳交資料夾
│   └── serve.mjs            # 本機靜態伺服器
├── tests/
│   └── recommend.test.mjs
├── vendor/                # 固定版本的 Bootstrap 5.3.9、Leaflet 1.9.4
└── docs/
    ├── spec.md、design.md、prompts.md
    ├── data-mapping.md    # 工作簿與 JSON 對照
    ├── illustrations.md   # 插畫清單與提示詞
    ├── component-map.md   # 原型與 Bootstrap 對照，任務 02 建立
    ├── tasks/             # 分階段任務
    └── references/        # 母圖；prototype/ 放設計匯出
```

設計稿、原始大圖與中間編輯資料只需按專案實際工作流保存。上線只載入需要的 JSON、圖像和資產。Navbar 與 footer 可先保留簡短一致 HTML，若使用共用渲染模組，確保載入失敗仍有可用導覽。各 JS 使用相同資料索引，避免各頁維護獨立酒款陣列。搜尋、推薦函式可分開，便於單獨驗證；渲染時用安全 DOM API（textContent、element、白名單路徑）處理資料與 URL 參數。

## 6. 資料契約

### 6.1 cocktails.json

根物件 schemaVersion: 2 與 cocktails: array。v1 沒有 spirit 的舊資料轉換至 v2 時保留原 3 軸，spirit 設 null，rating.status 降回 draft，待重新校準。id 以附錄為準且唯一、發布後穩定（小寫 ASCII slug）。草稿不得出現在正式列表。欄位採 camelCase，所有陣列可空但有必填資料的除外。

| 欄位 | 型別 | 定義 |
|---|---|---|
| id | string | 固定 slug |
| nameEn, nameZh | string | 官方英文名、本站繁中名 |
| aliases | string[] | 常用譯名、拼法、重音變體 |
| ibaCategory | enum 或 null | 第 2 節代碼 |
| bases | string[] | 主要基酒字典 id，至少一個（未來無酒精可用 non-alcoholic） |
| collections | string[] | 站內主題 |
| featuredRank | positive integer 或 null | 精選順序 |
| intro, flavorNote | string | 短介、白話風味說明 |
| taste | object | sour/sweet/bitter/spirit，各 0–5 整數或 null；null 表示待評，酒感是相對感知 |
| aromas | string[] | 受控香氣標籤、去重 |
| drinkFormat | enum | short/long/other 或 null（待確認） |
| carbonation | enum | still/sparkling/unknown |
| mouthfeel, families | string[] | 指向口感及家族字典 |
| allergens | object | status: draft/reviewed；contains: id[]；check: id[]（選用或品牌/成分需確認）；notes: string；sources: source[] |
| rating | object | status: draft/calibrated；notes: string；method: recipe-estimate/tasted；reviewedAt: 日期或 null |
| ingredients | object[] | name, amount: number 或 null, unit: 字典 id 或 null, note: string, optional: boolean |
| steps | string[] | 按順序，繁中 |
| glass | string | 杯型字典 id 或「未明確指定」字典項 |
| techniques | string[] | 技法字典 id |
| garnish | string | 無裝飾以「無」表示，缺資訊另明示 |
| story | object 或 null | text: string、sources: source[]，來源能支持敘述 |
| recipeSource | source | title、url（https）、checkedAt（ISO 日期） |
| image | object | src: 相對資產路徑、alt、type: illustration/glassware |
| status | enum | draft/published |

以下 Daiquiri 是格式範例。IBA 配方已於 2026-12-16 查核，評分仍須人工校準。本站中文名為提案，杯型 coupe 是 presentation choice（官方資料為冰鎮雞尾酒杯），杯型聲明、過敏原核對與插畫檔仍需實際補齊後發布；故事需有可靠來源方能顯示。

```json
{
  "schemaVersion": 2,
  "cocktails": [
    {
      "id": "daiquiri",
      "nameEn": "Daiquiri",
      "nameZh": "黛綺莉",
      "aliases": ["代基里", "戴吉利"],
      "ibaCategory": "unforgettables",
      "bases": ["rum"],
      "collections": [],
      "featuredRank": 1,
      "intro": "蘭姆酒、萊姆汁與糖構成簡潔的酸甜風味。",
      "flavorNote": "萊姆的明亮酸香與糖的甜味相互平衡。",
      "taste": {"sour": null, "sweet": null, "bitter": null, "spirit": null},
      "aromas": ["citrus"],
      "drinkFormat": "short",
      "carbonation": "still",
      "mouthfeel": [],
      "families": ["sour"],
      "allergens": {"status": "draft", "contains": [], "check": [], "notes": "尚待配方及原料標籤核對", "sources": []},
      "rating": {"status": "draft", "notes": "待依本站評分表校準", "method": "recipe-estimate", "reviewedAt": null},
      "ingredients": [
        {"name": "白色古巴蘭姆酒", "amount": 60, "unit": "ml", "note": "", "optional": false},
        {"name": "新鮮萊姆汁", "amount": 20, "unit": "ml", "note": "", "optional": false},
        {"name": "細砂糖", "amount": 2, "unit": "barspoon", "note": "", "optional": false}
      ],
      "steps": ["將材料放入雪克杯，攪拌至糖溶解。", "加冰搖盪後，濾入事先冰鎮的雞尾酒杯。"],
      "glass": "coupe",
      "techniques": ["stir", "shake", "strain"],
      "garnish": "無",
      "story": null,
      "recipeSource": {"title": "IBA — Daiquiri", "url": "https://iba-world.com/iba-cocktail/daiquiri/", "checkedAt": "2026-12-16"},
      "image": {"src": "images/cocktails/daiquiri.webp", "alt": "高腳淺口杯盛裝淡黃色黛綺莉，沒有冰塊與裝飾", "type": "illustration"},
      "status": "draft"
    }
  ]
}
```

### 6.2 taxonomy.json / glossary.json / culture.json

- taxonomy.json：schemaVersion；categories、bases、aromas、glassware、techniques、units、collections、drinkFormats、carbonation、mouthfeel、families、allergenTypes 各用物件陣列（id, labelZh, labelEn；可加 description）。例如 ml→毫升、barspoon→吧匙；不定量可 unit:null 且 note 指出材料狀態。
- glossary.json：schemaVersion、entries[]，每筆 {id, group, nameZh, nameEn, summary, relatedCocktailIds[], sources[]}，group 為 bases/glassware/techniques/flavors/culture 等；詞條可直接使用 taxonomy id 作關聯，錨點唯一。
- culture.json：schemaVersion: 1；videos[] 每筆 {cocktailId, youtubeId, ibaUrl, checkedAt}；origins[] 每筆 {cocktailId, place, note, lat, lng, sources[]}。只輸出已發佈酒款，同一款在各陣列最多一筆。驗證酒款 id、YouTube 影片 id、IBA 酒譜網址、日期、緯度 ±90、經度 ±180，以及每個地點至少一個來源。
- UI 的類別、基酒、長短飲、氣泡與香氣選項從已發佈資料及字典生成。Finder 香氣款數採已發布且校準、符合基酒的候選；含零款及已選項。Library 香氣數可從目前搜尋、類別、基酒、型態、氣泡等其他篩選生成（忽略香氣本組），維持同組 OR。總數從實際發布資料計算。
- 驗證：id 唯一，引用字典合法、URL 為可用 https、來源完整、已發佈材料/步驟非空、圖片存在且 alt 合理、calibrated 四軸風味為完整 0–5 整數且有 notes、已發布 allergen.status reviewed、含有／需確認來源說明及字典合法、精選排名不衝突、關聯酒款存在、發布數符合里程碑。腳本報出 id/欄位/錯誤並非零錯誤碼，人工核對來源仍必要。
- 誤填分數或未校準不得進推薦。開發可用獨立明標的測試 fixture 驗證完整流程；正式資料不把 fixture 的虛構分數當編輯成果。
- 工作簿轉換約定：54 款清單一列一酒，以穩定 ID 跨表聯結。配方材料、調製步驟是一對多表，依順序輸出陣列；詞彙字典和知識詞條分表。多值欄以 | 分隔穩定 id；空白分數是 null。發布前確認所有必要欄位、狀態、圖檔存在，草稿保存在編輯表但不輸出正式 JSON。來源表或欄位保留 URL 與核對日期；故事文字若空則 story=null；故事有文字必有來源。export-workbook.py 與 validate-data.py 是正式網站實作待交付腳本，先以 node --test tests/recommend.test.mjs 驗證獨立推薦模組。

## 7. 搜尋與推薦演算法

### 7.1 搜尋

搜尋字串 trim、Unicode NFKD、去重音組合符號、大小寫正規化、常見連字號/撇號與空白統一。單一 Query 對 nameZh、nameEn、aliases 建索引，正規化後拆空格，每個詞至少出現在索引之一才算匹配。多詞查詢採 AND；中英文別名可命中同款。字元只作字串搜尋，不當成 regex 或 HTML。以 Intl.Collator 確保可預期的英文排序，並用 id 解最後的同分。搜尋與篩選後再排序與分頁。

### 7.2 四軸風味分數（本站評分）

酸、甜、苦、酒感全部 0–5：0 幾乎沒有、1 輕微、2 可辨識、3 明顯、4 強烈、5 主導。酒感（spirit）衡量相對感知的酒香與烈酒存在感（輕柔至濃烈）；非酒精濃度 ABV、標準杯量或健康安全指標，低酒感仍可能含酒精。甜度左端標低甜／偏乾，dry 的其他語境在知識頁解釋。香氣為多值標籤，草本和堅果等用複選。 
評分基準酒（由 IBA 配方推估的草稿，待編輯者確認）：

| 酒款 | 酸 | 甜 | 苦 | 酒感 | 用途 |
|---|---:|---:|---:|---:|---|
| Daiquiri | 4 | 2 | 0 | 3 | 酸味基準 |
| Pina Colada | 1 | 4 | 0 | 2 | 甜味基準 |
| Negroni | 0 | 3 | 4 | 4 | 苦味基準 |
| Dry Martini | 0 | 0 | 1 | 5 | 酒感基準 |
| Mojito | 3 | 2 | 0 | 2 | 蘇打水稀釋的對照 |

其他酒款先與基準酒比較，再決定分數。辛香、煙燻與咖啡香屬香氣，不因此提高苦或酒感。

校準依材料、比例、技法、稀釋、可信描述及實際品飲（若有）比對代表酒款，逐筆寫 rating.notes、method、reviewedAt。本站評分為主觀估計，不是 IBA 評分。風味探索頁與詳情頁都不標示；評分說明（含評分主觀性）只放在 basics.html#about；未評 null 和 0 必須區分。

### 7.3 推薦排序與理由（v2）

輸入 preference = {base: null | id, taste: {sour, sweet, bitter, spirit}, aromas: id[]}；taste 每軸是 null 或 0..5。由 js/recommend.js 的 rankCocktails(cocktails, preference) 計算。

1. 候選須 status="published"、rating.status="calibrated"、四軸皆有效 0–5 整數，且有效 bases、aromas 陣列。base 非空則 bases 必須含指定 id。
2. A 為指定非 null 的風味軸集合，M 為已選、去重後的香氣集合，D 為指定軸的絕對差加總，U 為使用者已選但酒款沒有的香氣數。總距離 score = D / max(1, |A|) + 1 × U / max(1, |M|)。A 為空時 D=0；M 為空時 U=0。分數越低越接近。
3. 精確排序採共分母整數 scoreNumerator = D × max(1, |M|) + U × max(1, |A|)，scoreDenominator = max(1, |A|) × max(1, |M|)。所有候選的分母相同，避免四捨五入或浮點誤差造成錯誤平手。按 scoreNumerator 升序，再按英文名與固定 id 取得可重現的展示順序。英文字母只用於相同分數的展示順序。
4. 預設顯示前三款 primary，其餘總分與第 3 款相同者全部放 boundaryTies；顯示「另有 N 款同樣接近」展開清單。低於 3 款時按實際筆數。展開後仍能進詳情與收藏，清除或更改偏好重新計算後收起。計算同分採精確分數，而非顯示小數。
5. 只選香氣（A 空、M 非空）：只顯示至少命中一種者，按同樣公式及 tie 流程。若完全無命中，顯示 no-aroma-matches，提供清除香氣。味覺也設值時，香氣零命中可進榜（懲罰 1），理由明示未命中的香氣，避免偷偷放寬偏好或假稱符合。
6. 完全不拘（A、M 皆空）：按 featuredRank（有值優先、升序）及英文名、id 顯示本站／此基酒精選（mode=featured，不計相似分，也沒有同分展開）。基酒無候選時 mode=no-candidates，清楚說明並提供修改條件。
7. 模組回傳 {mode, candidateCount, rankedCount, primary, boundaryTies}（mode: ranked/featured/no-candidates/no-aroma-matches）。每筆含 cocktail、score、scoreNumerator/Denominator、tasteDistance、aromaPenalty、differences {axis, preferred, actual, delta}、matchedAromas、missingAromas；featured 的距離為 null。getAromaCounts(cocktails, base, aromaIds) 回傳基酒候選的各香氣計數。UI 依資料翻譯成理由，結果區不放評分標示，可顯示小數距離但不把它叫機率或符合百分比。

例：偏好酸 5、甜 2、其他不拘，選柑橘香氣。示範 A 酸 5、甜 2、有草本無柑橘 → 0 + 1 = 1；示範 B 酸 4、甜 2、有柑橘 → 0.5 + 0 = 0.5。B 排先，理由「甜度符合，酸度低一格；符合柑橘香」。若使用者選柑橘與草本兩項，只命中一項的香氣懲罰為 0.5。以上為合成測試例非實際酒款評分。

### 7.4 測試與評估

已提供 js/recommend.js、tests/recommend.test.mjs；在專案根目錄執行 node --test tests/recommend.test.mjs。使用合成 fixture 驗證香氣改變非同分排名、多香氣未命中比例、酒感及 0／不拘、截止位同分、不同組成但同總分、單香氣與零命中、多基酒、無候選、精選、未校準、動態香氣數與不合法輸入。2026-12-18 依第 7.3 節重建，12 個測試通過，並由任務 04 接到 finder.html。
使用者先前將 54 款粗估、試跑發現同分與推薦覆蓋偏差，加入香氣懲罰與酒感後改善。使用者提供的約 80%、69%→19%、10→3 等為粗估試跑結果；沒有附完整 54 筆評分矩陣，本版不稱為已重新驗證。正式資料校準後用相同候選、偏好組合與統計分母做舊三軸／新四軸前後對照；報告前三顯示覆蓋率、含截止同分展開的可發現率、第 3／4 名平手率（有效候選至少四筆）、前三全部香氣未命中率（選了香氣且有結果）。列出模擬組合與權重 1，若後續改權重則重新校準與記錄版本。

## 8. RWD 與無障礙規格

Bootstrap 5.3 預設 mobile-first：xs <576、sm >=576、md >=768、lg >=992、xl >=1200、xxl >=1400（px）。實際以 design.md 的版型矩陣實作。

- 每頁 viewport meta、lang="zh-Hant-TW"、語意區塊；橫向不溢出、長中英文名可自然換行；圖片有尺寸或 aspect-ratio 預留，不強迫裁杯腳；卡片文字不截斷必要資訊。
- 行動範圍 360/390，平板 768，桌機 1024/1440px，另測手機橫向、200% 瀏覽器縮放。鍵盤可完整導覽，焦點可見，表單 label、ARIA 狀態同步，offcanvas 關閉後回到觸發點，滑桿可用方向鍵調值。重要資訊有文字，不以色彩單獨傳遞。
- 內容色彩目標 WCAG AA（一般文字符合 4.5:1、UI 邊界與焦點可辨）；目標觸控面約 44x44 CSS px，圖示 button 有可讀名稱。支援 prefers-reduced-motion。
- 圖鑑與推薦的非首屏圖片 loading="lazy"、width/height 或固定比例，WebP 壓縮。每頁初始載入避免下載 54 張圖片；每次只繪製當前頁最多 12 張卡。圖片失敗可回退共用杯型圖，alt 註明杯型示意。
- fetch JSON 的 loading/error/empty 分開，訊息可理解。收藏失敗時如實提示。測資料載入失敗時重試與恢復。

## 9. 交付里程碑

| 階段 | 交付 | 通過條件 |
|---|---|---|
| P0 定義 | 本規格、設計系統、3 杯母圖、首批酒款 | 內容框架、色票、字級、圖片規格確認；有課程特殊要求時補入 |
| P1 3 款 | 3 款真實資料、首頁/圖鑑/詳情/收藏骨架 | 查資料、直接網址、收藏重整、390px 操作完整，量測每款內容編輯時間 |
| P2 12 款（必做） | 7 頁、推薦、知識詞條、第一批完整內容與插畫 | 12 款均可查、可解釋推薦、各類 4；RWD 導航與零結果 |
| P3 30 款（主要目標） | 資料擴增、複合搜尋、URL 歷史、分頁 | 各類 10；複選/返回/載入失敗及固定演算法案例 |
| P4 54 款（時間允許） | 各類 18、完整酒譜、風味校準、12 篇故事，目標 54 張插畫 | 資料驗證全通、5 頁分頁、插畫與來源校對、所有驗收案例；若使用杯型圖則逐款在 alt 註明 |
| P5 交付 | README、操作錄影或截圖、結案報告、個人空間網址 | 個人空間網址可使用、課程指定格式、可重現的執行和測試方式、實際元件表 |

內容工時估算：先完整整理 3 款實測每款時間。若每款基本內容 45 分鐘，12 款是 9、30 款是 22.5、54 款是 40.5 人時；額外文化考證、插畫修訂、程式、測試另估。使用小批次發佈使任一階段可操作。

## 10. 期末驗收清單

- [ ] 最少 12 款（各類 4）完整發布；30 款（各 10）主要目標，54 款（各 18）視時間。首頁/圖鑑數、分頁、推薦與實際完成數吻合，id、字典、圖檔及四軸評分驗證通過。
- [ ] 所有酒款皆可從圖鑑進詳情，直接 URL 也有效；故事另有獨立來源，沒有可信資料時不發布故事；配方有逐款來源與核對日期。
- [ ] 精選、知識相關連結、推薦與收藏可循環使用，同款共用資料。
- [ ] 四軸及香氣比例計分、全不拘、單基酒、單香氣、0、同分展開、零結果、未校準情境通過第 7 節；罕見香氣筆數正確。
- [ ] 詳情材料下方以一行小字顯示 contains「含有：…」與 check「可能含有：…」，兩者都空時不顯示；詳情頁不放「本站編輯評分」標示與評分方法說明。
- [ ] 評分說明只放在 basics.html#about；風味探索頁與詳情頁都不標示本站評分。
- [ ] 所有頁腳包含未滿 18 歲勿飲酒、酒後不開車、飲酒過量有害健康。
- [ ] 搜尋中文別名、帶重音英文、長名、任意標點；基酒與香氣跨組組合；清除、排序與分頁正確。
- [ ] 無效 id、錯誤 query、直接網址、瀏覽器返回/前進正常。
- [ ] 收藏新增/取消、重整、同站多分頁、空清單、儲存失敗狀態。
- [ ] 360/390/768/992/1024/1200/1440 與橫向、200% 縮放；圖鑑 992 側欄＋兩欄卡，1200 起三欄；鍵盤滑桿、focus、抽屜及 toast。
- [ ] 工作簿轉 JSON、資料驗證與獨立 JS 測試可重現；build-submission.py 檢查通過，老師個人空間的 /~student/project/ 網址可實際走通七頁、相對資產、詳情直達、收藏重整及篩選抽屜。
- [ ] 導覽下拉可用滑鼠、觸控與鍵盤開合；首頁輪播不自動播放、換張時頁面不移動。
- [ ] 調酒文化：影片可在頁面播放，換酒款會停止播放；切到地圖頁籤時地圖完整顯示。
- [ ] 每種要求的 Bootstrap 元件實際可操作；截圖標註課程對應元件。
- [ ] 圖片延遲載入與預留比例，無壞圖；載入失敗改顯示共用杯型圖；文字對比檢查。
- [ ] 無 console 未處理錯誤、無外部任意 return URL、無秘密金鑰、無誤導資料；文件記錄實際已跑測試、尚未跑的項目及限制。
- [ ] 展示路徑：首頁 → 風味探索 → 調整酸甜與香氣 → 推薦理由 → 詳情與酒譜 → 收藏 → 重整 → 找回收藏 → 由知識頁找另一款酒。

## 11. 附錄：54 款製作名單

取自 content/sip-atlas.xlsx，2026-12-16 已再次確認全部 54 款在 IBA 官網三類對應名單中。每批數字是累計里程碑，並非該批新增數。「官方酒名」保留工作表所列名稱，發布前重新核對。來源列提供直接配方連結，不代表其他尚未寫入的歷史與風味已驗證完成。

| 累計批次 | IBA 類別 | 酒名與官方酒譜 | 穩定 id |
|---:|---|---|---|
| 12 | 難忘經典 | [Daiquiri](https://iba-world.com/iba-cocktail/daiquiri/) | `daiquiri` |
| 12 | 難忘經典 | [Negroni](https://iba-world.com/iba-cocktail/negroni/) | `negroni` |
| 12 | 難忘經典 | [Dry Martini](https://iba-world.com/iba-cocktail/dry-martini/) | `dry-martini` |
| 12 | 難忘經典 | [Whiskey Sour](https://iba-world.com/iba-cocktail/whiskey-sour/) | `whiskey-sour` |
| 12 | 當代經典 | [Margarita](https://iba-world.com/iba-cocktail/margarita/) | `margarita` |
| 12 | 當代經典 | [Mojito](https://iba-world.com/iba-cocktail/mojito/) | `mojito` |
| 12 | 當代經典 | [Pina Colada](https://iba-world.com/iba-cocktail/pina-colada/) | `pina-colada` |
| 12 | 當代經典 | [Bloody Mary](https://iba-world.com/iba-cocktail/bloody-mary/) | `bloody-mary` |
| 12 | 新時代調酒 | [Espresso Martini](https://iba-world.com/iba-cocktail/espresso-martini/) | `espresso-martini` |
| 12 | 新時代調酒 | [Bramble](https://iba-world.com/iba-cocktail/bramble/) | `bramble` |
| 12 | 新時代調酒 | [Gin Basil Smash](https://iba-world.com/iba-cocktail/gin-basil-smash/) | `gin-basil-smash` |
| 12 | 新時代調酒 | [Penicillin](https://iba-world.com/iba-cocktail/penicillin/) | `penicillin` |
| 30 | 難忘經典 | [Manhattan](https://iba-world.com/iba-cocktail/manhattan/) | `manhattan` |
| 30 | 難忘經典 | [Old Fashioned](https://iba-world.com/iba-cocktail/old-fashioned/) | `old-fashioned` |
| 30 | 難忘經典 | [Clover Club](https://iba-world.com/iba-cocktail/clover-club/) | `clover-club` |
| 30 | 難忘經典 | [Aviation](https://iba-world.com/iba-cocktail/aviation/) | `aviation` |
| 30 | 難忘經典 | [Sidecar](https://iba-world.com/iba-cocktail/sidecar/) | `sidecar` |
| 30 | 難忘經典 | [Alexander](https://iba-world.com/iba-cocktail/alexander/) | `alexander` |
| 30 | 當代經典 | [Cosmopolitan](https://iba-world.com/iba-cocktail/cosmopolitan/) | `cosmopolitan` |
| 30 | 當代經典 | [Mai-Tai](https://iba-world.com/iba-cocktail/mai-tai/) | `mai-tai` |
| 30 | 當代經典 | [Moscow Mule](https://iba-world.com/iba-cocktail/moscow-mule/) | `moscow-mule` |
| 30 | 當代經典 | [Pisco Sour](https://iba-world.com/iba-cocktail/pisco-sour/) | `pisco-sour` |
| 30 | 當代經典 | [Bellini](https://iba-world.com/iba-cocktail/bellini/) | `bellini` |
| 30 | 當代經典 | [Grasshopper](https://iba-world.com/iba-cocktail/grasshopper/) | `grasshopper` |
| 30 | 新時代調酒 | [Paloma](https://iba-world.com/iba-cocktail/paloma/) | `paloma` |
| 30 | 新時代調酒 | [Jungle Bird](https://iba-world.com/iba-cocktail/jungle-bird/) | `jungle-bird` |
| 30 | 新時代調酒 | [Paper Plane](https://iba-world.com/iba-cocktail/paper-plane/) | `paper-plane` |
| 30 | 新時代調酒 | [Spritz](https://iba-world.com/iba-cocktail/spritz/) | `spritz` |
| 30 | 新時代調酒 | [Bee’s Knees](https://iba-world.com/iba-cocktail/bees-knees/) | `bees-knees` |
| 30 | 新時代調酒 | [Dark ‘N’ Stormy](https://iba-world.com/iba-cocktail/dark-n-stormy/) | `dark-n-stormy` |
| 54 | 難忘經典 | [Americano](https://iba-world.com/iba-cocktail/americano/) | `americano` |
| 54 | 難忘經典 | [Boulevardier](https://iba-world.com/iba-cocktail/boulevardier/) | `boulevardier` |
| 54 | 難忘經典 | [Gin Fizz](https://iba-world.com/iba-cocktail/gin-fizz/) | `gin-fizz` |
| 54 | 難忘經典 | [Last Word](https://iba-world.com/iba-cocktail/last-word/) | `last-word` |
| 54 | 難忘經典 | [Sazerac](https://iba-world.com/iba-cocktail/sazerac/) | `sazerac` |
| 54 | 難忘經典 | [Vieux Carré](https://iba-world.com/iba-cocktail/vieux-carre/) | `vieux-carre` |
| 54 | 難忘經典 | [White Lady](https://iba-world.com/iba-cocktail/white-lady/) | `white-lady` |
| 54 | 難忘經典 | [Ramos Fizz](https://iba-world.com/iba-cocktail/ramos-fizz/) | `ramos-fizz` |
| 54 | 當代經典 | [Caipirinha](https://iba-world.com/iba-cocktail/caipirinha/) | `caipirinha` |
| 54 | 當代經典 | [Cuba Libre](https://iba-world.com/iba-cocktail/cuba-libre/) | `cuba-libre` |
| 54 | 當代經典 | [French 75](https://iba-world.com/iba-cocktail/french-75/) | `french-75` |
| 54 | 當代經典 | [Irish Coffee](https://iba-world.com/iba-cocktail/irish-coffee/) | `irish-coffee` |
| 54 | 當代經典 | [Black Russian](https://iba-world.com/iba-cocktail/black-russian/) | `black-russian` |
| 54 | 當代經典 | [Long Island Iced Tea](https://iba-world.com/iba-cocktail/long-island-iced-tea/) | `long-island-iced-tea` |
| 54 | 當代經典 | [Mint Julep](https://iba-world.com/iba-cocktail/mint-julep/) | `mint-julep` |
| 54 | 當代經典 | [Tequila Sunrise](https://iba-world.com/iba-cocktail/tequila-sunrise/) | `tequila-sunrise` |
| 54 | 新時代調酒 | [New York Sour](https://iba-world.com/iba-cocktail/new-york-sour/) | `new-york-sour` |
| 54 | 新時代調酒 | [Naked and Famous](https://iba-world.com/iba-cocktail/naked-and-famous/) | `naked-and-famous` |
| 54 | 新時代調酒 | [Old Cuban](https://iba-world.com/iba-cocktail/old-cuban/) | `old-cuban` |
| 54 | 新時代調酒 | [Tommy’s Margarita](https://iba-world.com/iba-cocktail/tommys-margarita/) | `tommys-margarita` |
| 54 | 新時代調酒 | [French Martini](https://iba-world.com/iba-cocktail/french-martini/) | `french-martini` |
| 54 | 新時代調酒 | [Canchanchara](https://iba-world.com/iba-cocktail/canchanchara/) | `canchanchara` |
| 54 | 新時代調酒 | [Sherry Cobbler](https://iba-world.com/iba-cocktail/sherry-cobbler/) | `sherry-cobbler` |
| 54 | 新時代調酒 | [South Side](https://iba-world.com/iba-cocktail/south-side/) | `south-side` |
