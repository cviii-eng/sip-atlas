# 插畫清單與提示詞

用 ChatGPT 生成。每次只畫一款，每次都附上 `docs/references/illustration-reference.png`。

## 需要的圖

| 圖片 | 數量 | 做法 |
|---|---:|---|
| 12 款酒的獨立插畫 | 12 | ChatGPT |
| 空收藏頁的小插圖 | 1，可省略 | ChatGPT |
| 首頁主圖 | 0 | 直接使用母圖 |
| 杯型示意圖 | 0 | 已提供 5 個 SVG |
| Logo、分隔線、網點底紋 | 0 | Claude Design 或 Claude Code，用 SVG／CSS |
| 愛心、搜尋等圖示 | 0 | Bootstrap Icons |

先做 Daiquiri、Negroni、Mojito。三張與母圖並排通過後，再做其餘 9 張。

## 加入網頁

1. 從 ChatGPT 下載原圖，檔名改成酒款 id，例如 `negroni.png`
2. 放進 `art/originals/`
3. 執行 `python scripts/optimize-images.py negroni`，會產生 `images/cocktails/negroni.webp`
4. 看圖後，在工作簿「54款製作清單」把該款的「圖像類型」改成 `illustration`、「視覺審核」改成「已完成」，並核對「圖像 alt」
5. 執行 `export-workbook.py` 與 `validate-data.py`

圖卡會依酒款 id 找圖，不用修改 HTML。還沒有插畫的酒款會顯示杯型示意圖。

## 每張都檢查

- 杯口、杯腳完整，只有一個杯子
- 冰塊和裝飾符合下方說明
- 沒有文字、浮水印或多餘道具
- 線條粗細、留白與母圖接近
- 縮到 150px 寬仍看得出杯型

要修圖時，附上原圖並只說一個差異，例如：「只移除杯緣的萊姆，其他都不變。」

## Daiquiri｜黛綺莉

存檔：`daiquiri.png`。淡黃偏象牙色，略混濁；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Daiquiri in a stemmed cocktail coupe, with pale yellow-ivory, slightly cloudy liquid, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Negroni｜尼格羅尼

存檔：`negroni.png`。透明紅橙色；冰塊：方冰塊；裝飾：半片柳橙，直切邊清楚。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Negroni in an old-fashioned tumbler, with translucent deep ruby-orange liquid, several ice cubes, one distinctly semicircular half orange slice with a straight cut edge. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Mojito｜莫希托

存檔：`mojito.png`。近透明的淡綠色，有氣泡；冰塊：方冰塊；裝飾：薄荷枝與一片萊姆。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Mojito in a tall highball glass, with near-clear pale green sparkling liquid with a few small bubbles and mint leaves, ice cubes, fresh mint sprigs and one lime slice. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Dry Martini｜馬丁尼

存檔：`dry-martini.png`。清澈透明，近無色；冰塊：無；裝飾：一小條檸檬皮。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Dry Martini in a V-shaped stemmed martini glass, with crystal-clear, almost colourless liquid, no ice, one small lemon peel twist. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Whiskey Sour｜威士忌酸酒

存檔：`whiskey-sour.png`。淡金琥珀色，略混濁；冰塊：方冰塊；裝飾：半片柳橙與一顆櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Whiskey Sour in an old-fashioned tumbler, with pale golden-amber, slightly cloudy liquid, several ice cubes, one semicircular half orange slice with a straight cut edge and one maraschino cherry. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Margarita｜瑪格麗特

存檔：`margarita.png`。淡黃綠色，略混濁；冰塊：無；裝飾：半圈鹽口。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Margarita in a stemmed cocktail coupe, with very pale yellow-green, slightly cloudy liquid, no ice, a delicate salt rim on one half of the glass edge only. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Pina Colada｜鳳梨可樂達

存檔：`pina-colada.png`。不透明的奶油象牙色；冰塊：攪打後的細冰，不見冰塊；裝飾：鳳梨片與一顆櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Pina Colada in a curved stemmed hurricane glass, with opaque creamy ivory-yellow frozen blended drink, no separate ice cubes, a soft slushy surface, one pineapple slice and one cocktail cherry on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Bloody Mary｜血腥瑪麗

存檔：`bloody-mary.png`。不透明番茄紅；冰塊：無明顯冰塊；裝飾：一支芹菜與檸檬角。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Bloody Mary in an old-fashioned tumbler, with opaque muted tomato-red liquid with a few fine pepper specks, no visible ice, one celery stalk and one lemon wedge. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Espresso Martini｜濃縮咖啡馬丁尼

存檔：`espresso-martini.png`。深咖啡色，表面有薄層淺褐泡沫；冰塊：無；裝飾：3 顆咖啡豆。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Espresso Martini in a stemmed cocktail coupe, with deep coffee-brown liquid with a thin pale tan foam layer, no ice, exactly three coffee beans resting on the foam. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Bramble｜荊棘

存檔：`bramble.png`。淡檸檬色，上方有深紫紅色往下暈染；冰塊：碎冰；裝飾：一片檸檬與黑莓。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Bramble in an old-fashioned tumbler, with pale cloudy lemon liquid with deep blackberry-purple liqueur bleeding down from the top, crushed ice filling the glass, one lemon slice and two blackberries. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Gin Basil Smash｜琴酒羅勒斯瑪旭

存檔：`gin-basil-smash.png`。清新的淡綠色，略混濁；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Gin Basil Smash in a stemmed cocktail coupe, with fresh soft basil-green, slightly cloudy liquid, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## Penicillin｜盤尼西林

存檔：`penicillin.png`。淡蜂蜜金色，略混濁；冰塊：方冰塊；裝飾：糖漬薑片。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Penicillin in an old-fashioned tumbler, with pale honey-gold, slightly cloudy liquid, several ice cubes, two slices of candied ginger. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 空收藏頁（可省略）

存檔：`empty-favorites.png`。這張放 `images/brand/`，不經過酒款轉檔腳本。

```text
Use the attached Sip Atlas illustration reference plate as the exact style direction. Draw one empty stemmed cocktail coupe, centred, with no liquid, ice or garnish. Thin broken warm-grey pen contours, very light watercolor wash, a small soft halftone contact shadow, plain warm ivory background #FCF4E8. Square composition with generous empty space. No text, logos, people or other objects.
```
