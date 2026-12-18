# 工作簿與 JSON 對照

來源：`content/sip-atlas.xlsx`。欄位意義以 `spec.md` 第 6 節為準。多值欄用 `|` 分隔。

## 54款製作清單 → cocktails.json

| 工作簿欄位 | JSON |
|---|---|
| 本站穩定 ID | `id` |
| 官方酒名、中文名 | `nameEn`、`nameZh` |
| 搜尋別名 IDs／文字 | `aliases[]` |
| IBA 類別（中文標籤） | `ibaCategory`，用詞彙字典 categories 轉成 id |
| 主要基酒 | `bases[]` |
| 主題選集 IDs | `collections[]` |
| 精選排序 | `featuredRank` |
| 酒款簡介、風味短介 | `intro`、`flavorNote` |
| 酸、甜、苦、酒感 0–5 | `taste.sour`、`sweet`、`bitter`、`spirit` |
| 香氣、長短飲、氣泡、口感、家族 | `aromas[]`、`drinkFormat`、`carbonation`、`mouthfeel[]`、`families[]` |
| 已知含有 IDs、選用／需確認 IDs | `allergens.contains[]`、`allergens.check[]` |
| 過敏原備註、過敏原來源 URL | `allergens.notes`、`allergens.sources[]` |
| 四軸評分依據、評分方式、風味校準日 | `rating.notes`、`rating.method`、`rating.reviewedAt` |
| 杯型 ID、技法 IDs、裝飾 | `glass`、`techniques[]`、`garnish` |
| IBA 個別酒譜、配方核對日期 | `recipeSource.url`、`recipeSource.checkedAt` |
| 文化故事、故事來源 URL | `story`；沒有故事時為 `null` |

配方材料、調製步驟兩張表依「酒款 ID」和「順序」組成 `ingredients[]`、`steps[]`。

`累計里程碑`、所有標示「不輸出」的欄位、`插畫製作表`不輸出。

## 來源

來源物件一律是 `{title, url, checkedAt}`。

| 來源 | title | checkedAt |
|---|---|---|
| IBA 酒譜網址 | `IBA — <官方酒名>` | 該酒款的配方核對日期 |
| 其他網址 | 查「來源清單」的來源名稱 | 查「來源清單」的核對日期 |

網址不在「來源清單」時，`title` 用網域名稱，並列為警告。

## 圖片

| 圖像類型 | `image.src` | `image.alt` |
|---|---|---|
| glassware | `images/glassware/<杯型 ID>.svg` | 由腳本產生「<杯型中文名>示意圖」 |
| illustration | 預定圖片路徑 | 圖像 alt |

## 狀態

| 工作簿 | JSON |
|---|---|
| 風味校準＝已完成 | `rating.status: calibrated`，其他值為 `draft` |
| 過敏原審核＝已核對 | `allergens.status: reviewed`，其他值為 `draft` |
| 發佈＝已發佈 | `status: published`，其他值不輸出 |

標成「已發佈」但以下任一項不成立時，輸出失敗並列出原因：
- 配方校對、短介校對、風味校準都是「已完成」
- 過敏原審核是「已核對」
- 圖像類型是 illustration 時，視覺審核是「已完成」且檔案存在

## 其他 JSON
- 詞彙字典 → `data/taxonomy.json`
- 知識詞條 → `data/glossary.json`，只輸出「複核狀態（不輸出）」為「已完成」的詞條
- 詞條的來源可以空白，代表本站自訂說明，輸出 `sources: []`
- 影片、起源地 → `data/culture.json`，見下表
- `relatedCocktailIds` 先確認 id 存在於工作簿，輸出時只保留已發佈的酒款，略過的數量列為提示

## 影片、起源地 → culture.json

| 工作表 | 工作簿欄位 | JSON |
|---|---|---|
| 影片 | 酒款 ID | `videos[].cocktailId` |
| 影片 | YouTube 網址（`https://www.youtube.com/watch?v=<影片 id>`） | `videos[].youtubeId` |
| 影片 | IBA 原頁、核對日期 | `videos[].ibaUrl`、`videos[].checkedAt` |
| 起源地 | 酒款 ID | `origins[].cocktailId` |
| 起源地 | 地點、說明 | `origins[].place`、`origins[].note` |
| 起源地 | 緯度、經度 | `origins[].lat`、`origins[].lng` |
| 起源地 | 來源 URL | `origins[].sources[]`，規則同「來源」一節 |

兩表的列順序就是頁面順序。未發佈的酒款不輸出，略過的筆數列為提示。
