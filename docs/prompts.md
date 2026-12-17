# Sip Atlas｜AI 協作提示詞與交付流程

日期：2026-12-16（產品規格 v2.1／視覺規格 v1.2；2026-12-17 修訂）。搭配 spec.md（產品、資料與驗收）、design.md（視覺系統與插畫）、illustration-reference.png（三杯交接母圖）。54 款工作簿是編輯來源，依 12 必做／30 主要目標／54 視時程分批發布，spec.md 附錄已含完整選錄與來源連結。

## 0. 工作方式

推薦由你掌控規格與藝術方向；Claude Design 產出並統一原型；Claude Code 或 Codex 擇一作主實作者，另一個審查。兩者都可執行實作工作，依手邊可用環境選用。使用 Git 時，把三份文件放在 docs/，母圖與原型放 docs/references/。若先從 Claude Design 外部開始，直接上傳兩份規格與母圖；將匯出檔移至同一個 Git 專案的 docs/references/。如果無法自動 handoff，以檔案、截圖及文字規格手動交接即可。

Anthropic 公開說明 Claude Design 可匯入資料/設計、建立原型與匯出，並支援向 Claude Code handoff；使用者實際帳號功能及入口可能因方案或配置而異。Claude Code 與 Codex 依實際可用權限讀取專案、操作終端、執行與審查。以下為可直接複製的指令。

參考：
- https://www.anthropic.com/news/claude-design-anthropic-labs
- https://code.claude.com/docs/en/overview
- https://learn.chatgpt.com/docs/agent-configuration/agents-md

## 1. Claude Design｜第一輪設計（可直接貼）

在 Claude 的一般對話中要求製作設計，或在 Claude Code 使用 /design。匯出檔放 docs/references/prototype/。

附上：spec.md、design.md、illustration-reference.png。

```text
請擔任 Sip Atlas（經典調酒風味圖鑑）的產品設計與視覺設計師。請完整閱讀附上的 spec.md、design.md、三杯 AI 插畫母圖，把它們作為本專題的共用規格。

目標使用者為對經典調酒文化感興趣、知道自己偏好風味但不熟悉酒名的成年人。此為繁體中文的 RWD 前端期末專題，12 款 IBA 經典必做（各類 4），30 款主要目標（各 10），54 款視時程（各 18）。所有頁面數量以實際發布資料計算。採 Bootstrap 5.3＋原生 JS 的靜態多頁架構。

依 design.md v1.2 已定稿的墨藍 × 赤陶方向：暖紙白 #F7F2E7、卡面 #FFFCF4、圖框 #FCF4E8、墨藍 #283B55、赤陶 #A04731、藍灰 #566273、淡藍灰 #E4EAF0。使用 Cormorant Garamond 600（英文品牌、主標與酒名）、Noto Serif TC 600（中文標題與酒名）、DM Sans 與 Noto Sans TC 400/500/600（正文、表單、按鈕、數字與導覽）。沿用更新後母圖的細斷墨線、局部淡彩、紙色留白與隨色塊變化的低密度半色調網點，維持原有低飽和色彩。請先設計並呈現三個關鍵頁：
1. 調酒圖鑑：中英文搜尋、IBA 分類、基酒及香氣篩選、排序、筆數、12 款分頁、酒卡與收藏。手機用 offcanvas 篩選、桌機常駐左側篩選；lg 兩欄卡、xl 才三欄，加入長短飲與氣泡條件及香氣款數。酒卡 4:5、中文名在上、英文名在下、明確詳情與收藏。
2. 風味探索：基酒可不限、酸、甜、苦、酒感各 0–5 且每項可不拘，香氣多選且有動態款數；提交與重設，預設前三款、有截止同分時「另有 N 款同樣接近」可展開、顯示命中與未命中香氣。
3. 酒款詳情：雙語酒名、4:5 插畫、四軸數字與文字刻度、長短飲、氣泡及口感、材料名稱/用量、配方過敏原與來源、調製步驟、杯型技法與裝飾、來源、故事、收藏、回圖鑑。

每頁請提供 390px 與 1440px 版。使用真實酒名（Daiquiri、Negroni、Mojito、Dry Martini、Long Island Iced Tea、Espresso Martini 等），所有 UI 文案為繁中，需保留英文酒名。使用母圖做視覺參照；缺少獨立圖先用適當示意圖。本階段的模擬風味分數註明為設計測試資料。

第一輪交付：
- 三頁兩尺寸的可操作原型或畫面。
- 共用設計系統：色票、字體字級、間距、卡片比例、border/radius、圖標、節點斷點。
- Navbar、Button、Card、Form range/select/check、Input group、Offcanvas、Badge、Pagination、Progress、List group、Accordion、Toast、Alert 的實際元件形態及適用的互動狀態（default、focus、selected、disabled）。
- 行動版篩選開啟、選取後及空結果；風味滑桿預設不拘、改值及結果、無候選；詳情已收藏。
- 指出所有版型如何映射至 Bootstrap 元件/class，必要 CSS tokens 與 custom CSS。
- 原型中有意義的按鈕可操作或有明確跳轉；以共用卡片與共用元件組成各頁。

請先完成這三頁和共用元件，留給我確認視覺方向，然後再擴展首頁、知識、收藏。保持資訊清楚、自然留白、英文長名換行，勿增加沒有功能的宣傳文案。設計稿是供後續 Claude Code 或 Codex 按附帶規格實作的交接成果。
```

確認時看：手機無橫向捲動、可達的篩選按鈕、酒卡完整杯圖與長名、滑桿「不拘」及數值清楚、收藏有可讀狀態。若影像或畫面方向想修改，請直接使用下一節。

## 2. Claude Design｜調整與完整六頁

```text
延續剛剛的 Sip Atlas 原型與 design.md。以目前已確認的色票、字體、間距、酒卡與母圖為共用視覺基準。如果本輪修改 token，請更新共用設計系統並套用至所有頁面。

請按 spec.md 增加首頁 Home、調酒知識 Basics、收藏 Favorites，呈現 390px/1440px 版本。首頁有兩個核心入口、三類及精選酒款；知識頁有基酒、杯型、技法、風味和文化章節（Accordion／頁內導覽、關聯酒款）；收藏共用圖鑑卡片並呈現移除及空白狀態。

請一併補齊六頁的主要 UI 狀態：搜尋無結果、資料讀取錯誤、收藏成功/儲存失敗、無效詳情 id、空收藏、手機篩選面板、finder 已改偏好待更新。保持同一導覽、footer、元件、RWD 格線、錨點與語意。展示實際需要且有用途的 Bootstrap 元件。

定稿後請匯出設計交付檔（可用的 handoff bundle、畫面、HTML、設計 tokens 與元件說明）。列出六頁資訊階層、390px 和 1440px 版的版型規則、共用元件狀態、使用的圖檔與字體。標示已展示但尚未實作程式邏輯的互動，方便程式工具依 spec.md 完成。
```

原型定稿選擇：先看 390px/1440px 圖鑑、Finder、Detail 的同一套元件。確認後將原型版本與 design.md v1.2 對應，之後必要變更用一句理由記入 docs/design.md 或 Git commit。

## 3. 內容整理與插畫工具提示詞

人工／AI 編輯可以與原型設計同時準備資料，使用 spec.md 附錄及官方配方來源。一次整理 3–6 款，避免一次手動修正 54 款的不同欄位。

### 3.1 整理酒款資料（可交給有網路查詢能力的 Claude Code／Codex 或聊天工具）

```text
請根據 docs/spec.md 的資料契約與附錄製作名單，整理本批 [列出酒款 id] 的真實酒款資料。對每款打開附錄提供的 IBA 個別酒譜及分類頁查核，記錄查詢日期、英文酒名、本站繁中名與可佐證的別名、ibaCategory、bases[]、中文材料與原份量、順序步驟、杯型、技法、裝飾、配方來源。

用自己的文字撰寫繁中短介；歷史故事須另找有可信出處的來源，有歧異時明記，如果資料不足留空。IBA 酒譜沒有給出本站酸、甜、苦、酒感評分，請依 docs/spec.md 第 7 節提出初步主觀估計與依據，先保持 rating.status=draft，未經編輯審核不要標為 calibrated。香氣必須用受控標籤。整理 drinkFormat、carbonation、mouthfeel、families、四軸評分；核對 allergens.contains、check、notes、sources 並區分選用材料／品牌需確認，如 Mai-Tai 杏仁、Clover Club 蛋白、Alexander 鮮奶油、Whiskey Sour 選用蛋白。從配方整理 glass、ice、liquid color/clarity、garnish，另外提供可交給插畫工具的內容，不把猜測當正式資訊。如果 IBA 只說 cocktail glass，需標示較具體杯型是本站呈現選擇。

請產出符合契約的 JSON 或待審核資料、逐款引用的來源網址、待人工確認清單。供我校對後再加入正式 cocktails.json，保留已發布 id 並且不要靜默覆寫已審核資料。不要把尚未確認的故事、評分或圖像標記為已完成。執行資料檢查，每一筆缺項明確回報。
```

### 3.2 風味校準（有初稿後）

```text
依 spec.md 的 0–5 定義，用同一批已核對配方與描述比對所有候選。本次先檢閱 [3/12/30/54] 款的酸、甜、苦、酒感與香氣標籤。每款列出目前分數、評分依據（材料與比例、技法及可信風味描述）、建議修正及不確定之處；比較各軸分布與基酒/香氣覆蓋情況。以相同偏好組合及實際校準資料比較三軸舊排序和四軸加香氣 v2 排序、前三覆蓋、截止同分展開後可發現率、無命中香氣比例。使用者先前粗估百分比尚未重新驗證。只有編輯者確認的資料才設定 calibrated、notes 與 reviewedAt。
```

### 3.3 插畫生成（同一參考圖、逐杯產出）

12 款完整提示詞與加入網頁的步驟見 docs/illustrations.md。以下為通用範本。

附件 illustration-reference.png，加上一張已通過的相似杯型獨立插圖（有的話）。先做正式 seed：Negroni、Mojito、Daiquiri 各一張。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict [COCKTAIL NAME] in [GLASS], with [LIQUID COLOR / CLARITY], [ICE], [GARNISH]. Follow the supplied recipe notes, including no garnish or no ice when applicable; for Negroni the garnish is a distinctly semicircular half orange slice with a straight cut edge. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

替換欄位示例（官方網址以 design.md 為準）：
- Negroni | old-fashioned tumbler | translucent deep ruby orange | ice cubes | clearly semicircular half orange slice with a straight cut edge。
- Mojito | highball glass | near-clear pale green with mint and carbonation | ice cubes | mint sprigs and lime slice。
- Daiquiri | stemmed chilled cocktail coupe | pale yellow/ivory, slightly cloudy | none in finished drink | none。

用 design.md 第 7 節的插畫驗收條件確認同類杯型與角度、完整杯腳、裝飾和酒液；按 6 款一批並排審核，圖像通過後再儲存成實際 <id>.webp。若有不符，附母圖及錯誤圖請圖像工具只修正具體差異，例如「杯口完整、Daiquiri 移除裝飾，其餘維持同樣風格」。交接時提供來源 recipeUrl、alt text、狀態、檔案路徑。 
   
## 4. Claude Code／Codex｜主實作任務

實作拆成 docs/tasks/ 的 01–08，順序與前置條件見 docs/tasks/00-overview.md。每個任務開新對話，確認後 commit。

```text
請執行 docs/tasks/01-data-pipeline.md。
先讀文件並列出計畫，等我確認再動手。
```

## 5. 擴充 12（必做）→30（目標）→54（時間允許）的實作提示詞

```text
目前 Sip Atlas 的核心流程已可用。請閱讀 spec.md 附錄和當前資料/圖片，將已經過來源、風味、插畫審核的下一批酒款併入單一 cocktails.json，達成累計 [12/30/54] 款（三類均衡）。使用既有 id 與 taxonomy、共用卡片及詳情模板。增加需要的詞條與關聯，保持既有 URL 以及收藏相容性。

驗證發布數、唯一 id、來源、步驟、材料單位、圖片/alt、所有交叉引用與評分。用真實資料檢查基酒與香氣覆蓋、搜尋別名、分類統計、不同篩選組聯集/交集、每頁 12 款及末頁。回歸測試第 7 節的推薦案例與收藏流程，確保首頁/圖鑑/推薦/詳情/收藏皆讀同一筆。風味評分、缺圖或歷史來源仍待審核的項目明確列出；不要用假資料補滿數字。報告實際已完整發佈的數量、可推薦數量、專屬插畫數量與各類數量。
```

## 6. 另一個工具｜審查與修復

先在主實作者的工作分支完成一輪、執行測試並 commit。把目前 commit 或 PR diff、spec.md、design.md 傳給審查工具。避免同時編輯同一批檔案。若要讓兩工具並行，分開 Git 分支/worktree 並按檔案責任切分，先合併穩定資料契約，再整合頁面；同一個主實作者統一修正共用檔案。

```text
你是 Sip Atlas 的第二位程式審查者。讀取 docs/spec.md、docs/design.md、README、目前 Git 變更與相關正常入口。優先重現實際問題，按風險排序，先檢查以下案例是否真的工作：

1. 靜態站相對路徑、Bootstrap 5.3 元件可操作、共享資料正確載入。
2. 12/30/54 款時分別 1/3/5 頁，30/54 末頁 6 款；中英文/重音別名搜尋、同組複選/跨組交集、清除與排序；返回與網址狀態。
3. 四軸 null 與 0、基酒硬篩、香氣比例懲罰可改變非同分結果、同分展開、動態款數、只選香氣、全不拘、零候選、未校準排除與理由。
4. 詳情直接 URL、無效 id、收藏重整/跨分頁、儲存失敗及空收藏。
5. 360/390/768/992/1024/1200/1440px、長名換行、offcanvas 開合及焦點、鍵盤可操作、圖片完整與主要文字對比。
6. 已發布資料來源、配方、過敏原來源及需確認狀態、圖像路徑、alt、id 不重複；不假裝校準或圖片已完成。

請先輸出可重現問題（嚴重程度、檔案與定位、重現步驟、預期與實際結果、建議修法）並記錄已執行的指令與測試；若環境缺少瀏覽器或其他依賴，明確註明哪些只經靜態檢查。把結果交給主實作者修復；收到授權進入修復階段時，僅修改範圍內問題，重跑回歸測試後回報。
```

修復提示詞：

```text
請依審查結果與目前 Git 版本，逐一重現、修正有效問題、跑回歸驗證。若對問題有不同判斷，提供實際證據與測試結果。請保留資料 id、風味規則、共用視覺規格與已驗證行為。完成後列出變更、驗證結果、剩餘未驗證項目。
```

## 7. 共用協作入口檔

規則寫在根目錄 AGENTS.md。CLAUDE.md 只保留 `@AGENTS.md`，讓 Claude Code 讀到同一份內容。修改規則時只改 AGENTS.md。

## 8. 期末展示與最後交付提示詞

```text
請根據 docs/spec.md 第 10 節完整執行期末驗收。回報真實已發佈酒款數、三類計數、已校準可推薦數、專屬插畫數、內容來源查核狀態及 12 款文化短文完成數。確認所有要求的 Bootstrap 元件有實際使用，截取 390px、768px、1440px 關鍵頁（若累積其它驗收尺寸同時列出），提供元件與頁面的對照表。

請整理：
1. 執行與部署方式，專案結構說明；
2. 網站功能流程：首頁→探索→推薦理由→酒譜→收藏→重整→知識；
3. 推薦演算法的明確解釋及一個可算的 fixture 範例；
4. 酒款資料來源、編輯評分、AI 插畫流程與限制；
5. RWD、Bootstrap、資料檢查及已跑的功能測試；
6. 實際未完成/未驗證項目與可重現的檢查方法。

將靜態網站部署 GitHub Pages，檢查六頁與資產的 HTTPS 網址並交付可訪問連結，按課程要求產出可繳交專案或報告。不要把設計原型誤報為已能在實際瀏覽器操作的網站。期末數量或有示意圖的條目應如實反映目前成果。
```

## 9. 建議操作次序

見 docs/tasks/00-overview.md。

提示詞以已約定的規格為中心；任何額外課程要求、資料定稿與新增功能由你在對應文件更新後再交給兩個程式工具。這樣無論先用 Claude Design 再 Claude Code，或由 Codex 主實作，都能延續同一份設計與資料。
