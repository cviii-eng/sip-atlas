# 插畫清單與提示詞：新增 42 款

用 ChatGPT 生成，每次一款。每次附兩張圖：

1. `docs/references/illustration-reference.png`（風格母圖）
2. 一張已完成的同杯型插畫（對齊大小與線條），例如淺口高腳杯附 `margarita.png`，古典杯附 `whiskey-sour.png`，高球杯附 `mojito.png`。新杯型的第一張只附母圖。

附了第二張圖時，在提示詞最前面加這句：

```text
The second attached image is only a reference for glass size, position and line weight. Do not copy its drink, colour or garnish.
```

原圖檔名用酒款 id，放進 `art/originals/`。

## 每張都檢查

- 冰塊、裝飾和清單一致。標「無」的不能出現
- 杯口、杯腳、把手完整，只有一個杯子
- 沒有文字、浮水印或多餘道具
- 縮到 150px 寬仍看得出杯型

修圖時附原圖，一次只說一個差異，例如：「只移除杯中的冰塊，其他都不變。」

## 清單

### 第 1 批（先做，完成後達 30 款）

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `manhattan.png` | 曼哈頓 | 淺口高腳杯 | 透明的深紅琥珀色 | 無 | 一顆雞尾酒櫻桃 |
| `old-fashioned.png` | 古典雞尾酒 | 古典杯 | 透明的琥珀色 | 方冰塊 | 一片柳橙與一顆雞尾酒櫻桃 |
| `clover-club.png` | 三葉草俱樂部 | 淺口高腳杯 | 柔和的覆盆子粉紅色，表面有一層細白泡沫 | 無 | 兩顆新鮮覆盆子 |
| `aviation.png` | 飛行 | 淺口高腳杯 | 淡灰紫色，略混濁 | 無 | 一顆櫻桃 |
| `sidecar.png` | 側車 | 淺口高腳杯 | 淡金橙色，略混濁 | 無 | 無 |
| `alexander.png` | 亞歷山大 | 淺口高腳杯 | 不透明的淺可可米色 | 無 | 表面撒上少許肉豆蔻粉 |

### 第 2 批（先做，完成後達 30 款）

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `cosmopolitan.png` | 柯夢波丹 | 馬丁尼杯 | 透亮的淡莓粉色 | 無 | 一小條檸檬皮捲 |
| `mai-tai.png` | 邁泰 | 古典杯 | 淡琥珀金色，略混濁 | 碎裂的小冰塊 | 一根鳳梨條、一小束薄荷葉與一段萊姆皮 |
| `moscow-mule.png` | 莫斯科騾子 | 銅馬克杯 | 杯口可見近透明、帶氣泡的淡色酒液 | 杯口露出少量方冰塊 | 一片萊姆 |
| `pisco-sour.png` | 皮斯可酸酒 | 葡萄酒杯 | 淡檸檬黃，表面有厚白泡沫 | 無 | 泡沫上三點褐紅色苦精 |
| `bellini.png` | 貝里尼 | 笛形杯 | 柔和的淡蜜桃色，帶細氣泡 | 無 | 無 |
| `grasshopper.png` | 綠色蚱蜢 | 淺口高腳杯 | 不透明的淡薄荷綠 | 無 | 無 |

### 第 3 批（先做，完成後達 30 款）

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `paloma.png` | 帕洛瑪 | 高球杯 | 透明的淡粉橙色，有氣泡 | 方冰塊 | 一片萊姆 |
| `jungle-bird.png` | 叢林鳥 | 古典杯 | 混濁的深琥珀紅色 | 方冰塊 | 一塊帶皮鳳梨角 |
| `paper-plane.png` | 紙飛機 | 淺口高腳杯 | 略混濁的橘珊瑚色 | 無 | 無 |
| `spritz.png` | 斯普里茲 | 葡萄酒杯 | 透亮的亮橘色，有氣泡 | 方冰塊 | 一片柳橙 |
| `bees-knees.png` | 蜂之膝 | 淺口高腳杯 | 淡蜂蜜金色，略混濁 | 無 | 一小條檸檬皮 |
| `dark-n-stormy.png` | 月黑風高 | 高球杯 | 下層淡金色帶氣泡，上層深褐色蘭姆酒 | 方冰塊 | 一塊萊姆角 |

### 第 4 批

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `americano.png` | 美國佬 | 古典杯 | 透明的紅寶石色，有少量氣泡 | 方冰塊 | 半片柳橙與一小條檸檬皮 |
| `boulevardier.png` | 花花公子 | 淺口高腳杯 | 透明的深紅琥珀色 | 無 | 一條柳橙皮 |
| `gin-fizz.png` | 琴費士 | 高球杯 | 淡檸檬白，略混濁，表面有少量細泡 | 無（杯中不放冰塊） | 一片檸檬 |
| `last-word.png` | 臨別一語 | 淺口高腳杯 | 淡黃綠色，略混濁 | 無 | 無 |
| `sazerac.png` | 賽澤瑞克 | 古典杯 | 透明的紅琥珀色，液面較低 | 無 | 一條檸檬皮 |
| `vieux-carre.png` | 老廣場 | 淺口高腳杯 | 透明的深琥珀紅色 | 無 | 一條柳橙皮與一顆櫻桃 |

### 第 5 批

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `white-lady.png` | 白色佳人 | 淺口高腳杯 | 淡象牙白，略混濁 | 無 | 無 |
| `ramos-fizz.png` | 拉莫斯費士 | 高球杯 | 不透明乳白色，上方有厚實白泡沫略高出杯口 | 無 | 無 |
| `caipirinha.png` | 卡琵莉亞 | 古典杯 | 近透明的淡綠白色 | 碎裂的小冰塊 | 無額外裝飾；杯中可見萊姆角 |
| `cuba-libre.png` | 自由古巴 | 高球杯 | 透亮的可樂褐色，有氣泡 | 方冰塊 | 一塊萊姆角 |
| `french-75.png` | 法式 75 | 笛形杯 | 透明的淡金色，有細氣泡 | 無 | 無 |
| `irish-coffee.png` | 愛爾蘭咖啡 | 愛爾蘭咖啡杯 | 下層深咖啡色，上層厚約一指的白色鮮奶油，界線清楚 | 無 | 無 |

### 第 6 批

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `black-russian.png` | 黑色俄羅斯 | 古典杯 | 透亮的深咖啡褐色 | 方冰塊 | 無 |
| `long-island-iced-tea.png` | 長島冰茶 | 高球杯 | 透亮的淡茶褐色，有氣泡 | 方冰塊 | 一片檸檬 |
| `mint-julep.png` | 薄荷茱莉普 | 金屬茱莉普杯 | 杯身不透明，看不到酒液 | 杯口堆起碎裂小冰塊 | 一大束薄荷枝 |
| `tequila-sunrise.png` | 龍舌蘭日出 | 高球杯 | 上方橙黃、下方紅色的漸層 | 方冰塊 | 半片柳橙 |
| `new-york-sour.png` | 紐約酸酒 | 古典杯 | 下層淡金色，上層深紅色紅酒 | 方冰塊 | 一條檸檬皮與一顆櫻桃 |
| `naked-and-famous.png` | 赤裸名流 | 淺口高腳杯 | 淡橘粉色，略混濁 | 無 | 無 |

### 第 7 批

| 檔名 | 中文名 | 杯型 | 酒液 | 冰塊 | 裝飾 |
|---|---|---|---|---|---|
| `old-cuban.png` | 老古巴人 | 淺口高腳杯 | 透亮的淡琥珀金色，有細氣泡 | 無 | 一枝薄荷 |
| `tommys-margarita.png` | 湯米瑪格麗特 | 古典杯 | 淡黃綠色，略混濁 | 方冰塊 | 一片萊姆 |
| `french-martini.png` | 法式馬丁尼 | 馬丁尼杯 | 柔和的莓紅粉色，表面有薄細泡沫 | 無 | 無（檸檬皮只擠油，不放入杯中） |
| `canchanchara.png` | 坎恰恰拉 | 古典杯 | 淡蜂蜜黃色，略混濁 | 碎裂的小冰塊 | 一塊萊姆角 |
| `sherry-cobbler.png` | 雪莉酷伯樂 | 金屬茱莉普杯 | 杯身不透明，看不到酒液 | 杯口堆起碎冰 | 幾顆莓果、四分之一片柳橙與四分之一片檸檬、一根吸管 |
| `south-side.png` | 南區 | 淺口高腳杯 | 極淡的黃綠色，略混濁 | 無 | 一枝薄荷 |

## 提示詞

## 第 1 批

### Manhattan｜曼哈頓

存檔：`manhattan.png`。透明的深紅琥珀色；冰塊：無；裝飾：一顆雞尾酒櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Manhattan in a stemmed cocktail coupe, with clear deep reddish-amber liquid, no ice, one cocktail cherry resting in the liquid. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Old Fashioned｜古典雞尾酒

存檔：`old-fashioned.png`。透明的琥珀色；冰塊：方冰塊；裝飾：一片柳橙與一顆雞尾酒櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Old Fashioned in an old-fashioned tumbler, with clear warm amber liquid, two or three large ice cubes, one orange slice and one cocktail cherry. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Clover Club｜三葉草俱樂部

存檔：`clover-club.png`。柔和的覆盆子粉紅色，表面有一層細白泡沫；冰塊：無；裝飾：兩顆新鮮覆盆子。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Clover Club in a stemmed cocktail coupe, with soft raspberry-pink, slightly cloudy liquid with a thin fine white foam layer, no ice, two fresh raspberries on the foam. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Aviation｜飛行

存檔：`aviation.png`。淡灰紫色，略混濁；冰塊：無；裝飾：一顆櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Aviation in a stemmed cocktail coupe, with very pale grey-lavender, slightly cloudy liquid, no ice, one dark maraschino cherry. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Sidecar｜側車

存檔：`sidecar.png`。淡金橙色，略混濁；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Sidecar in a stemmed cocktail coupe, with pale golden-orange, slightly cloudy liquid, no ice, no garnish and no sugar rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Alexander｜亞歷山大

存檔：`alexander.png`。不透明的淺可可米色；冰塊：無；裝飾：表面撒上少許肉豆蔻粉。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Alexander in a stemmed cocktail coupe, with opaque creamy pale cocoa-beige liquid, no ice, a light dusting of ground nutmeg on the surface. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 第 2 批

### Cosmopolitan｜柯夢波丹

存檔：`cosmopolitan.png`。透亮的淡莓粉色；冰塊：無；裝飾：一小條檸檬皮捲。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Cosmopolitan in a V-shaped stemmed martini glass, with translucent pale cranberry-pink liquid, no ice, one small lemon peel twist. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Mai-Tai｜邁泰

存檔：`mai-tai.png`。淡琥珀金色，略混濁；冰塊：碎裂的小冰塊；裝飾：一根鳳梨條、一小束薄荷葉與一段萊姆皮。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Mai-Tai in an old-fashioned tumbler, with pale amber-gold, slightly cloudy liquid, small cracked ice filling the glass, one slim pineapple spear, a small cluster of mint leaves and one strip of lime peel. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Moscow Mule｜莫斯科騾子

存檔：`moscow-mule.png`。杯口可見近透明、帶氣泡的淡色酒液；冰塊：杯口露出少量方冰塊；裝飾：一片萊姆。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Moscow Mule in a round copper mug with one handle. The vessel is opaque metal: near-clear pale sparkling liquid visible only at the open rim, a few ice cubes just visible at the rim, one lime slice on the rim. Keep the metal pale and lightly washed, not photorealistic or heavily polished. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, handle and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Pisco Sour｜皮斯可酸酒

存檔：`pisco-sour.png`。淡檸檬黃，表面有厚白泡沫；冰塊：無；裝飾：泡沫上三點褐紅色苦精。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Pisco Sour in a large stemmed wine glass, with pale cloudy lemon-yellow liquid under a thick smooth white foam layer, no ice, three small drops of reddish-brown bitters on the foam. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Bellini｜貝里尼

存檔：`bellini.png`。柔和的淡蜜桃色，帶細氣泡；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Bellini in a tall, slender stemmed champagne flute, with soft pale peach, slightly cloudy sparkling liquid with fine bubbles, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Grasshopper｜綠色蚱蜢

存檔：`grasshopper.png`。不透明的淡薄荷綠；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Grasshopper in a stemmed cocktail coupe, with opaque creamy pale mint-green liquid, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 第 3 批

### Paloma｜帕洛瑪

存檔：`paloma.png`。透明的淡粉橙色，有氣泡；冰塊：方冰塊；裝飾：一片萊姆。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Paloma in a tall highball glass, with translucent pale pink-grapefruit sparkling liquid with small bubbles, ice cubes, one lime slice on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Jungle Bird｜叢林鳥

存檔：`jungle-bird.png`。混濁的深琥珀紅色；冰塊：方冰塊；裝飾：一塊帶皮鳳梨角。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Jungle Bird in an old-fashioned tumbler, with cloudy deep amber-red liquid, several ice cubes, one pineapple wedge on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Paper Plane｜紙飛機

存檔：`paper-plane.png`。略混濁的橘珊瑚色；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Paper Plane in a stemmed cocktail coupe, with slightly cloudy soft coral-orange liquid, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Spritz｜斯普里茲

存檔：`spritz.png`。透亮的亮橘色，有氣泡；冰塊：方冰塊；裝飾：一片柳橙。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Spritz in a large stemmed wine glass, with translucent bright but soft orange sparkling liquid with small bubbles, ice cubes filling the glass, one orange slice. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Bee’s Knees｜蜂之膝

存檔：`bees-knees.png`。淡蜂蜜金色，略混濁；冰塊：無；裝飾：一小條檸檬皮。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Bee’s Knees in a stemmed cocktail coupe, with pale honey-gold, slightly cloudy liquid, no ice, one small lemon peel twist. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Dark ‘N’ Stormy｜月黑風高

存檔：`dark-n-stormy.png`。下層淡金色帶氣泡，上層深褐色蘭姆酒；冰塊：方冰塊；裝飾：一塊萊姆角。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Dark ‘N’ Stormy in a tall highball glass, with two visible layers: pale golden sparkling ginger beer below and dark brown rum floating on top, softly bleeding at the boundary, ice cubes, one lime wedge on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 第 4 批

### Americano｜美國佬

存檔：`americano.png`。透明的紅寶石色，有少量氣泡；冰塊：方冰塊；裝飾：半片柳橙與一小條檸檬皮。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Americano in an old-fashioned tumbler, with translucent ruby-red liquid with a few small bubbles, several ice cubes, one semicircular half orange slice with a straight cut edge and one small lemon peel twist. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Boulevardier｜花花公子

存檔：`boulevardier.png`。透明的深紅琥珀色；冰塊：無；裝飾：一條柳橙皮。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Boulevardier in a stemmed cocktail coupe, with clear deep garnet-amber liquid, no ice, one orange peel twist. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Gin Fizz｜琴費士

存檔：`gin-fizz.png`。淡檸檬白，略混濁，表面有少量細泡；冰塊：無（杯中不放冰塊）；裝飾：一片檸檬。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Gin Fizz in a tall highball glass, with pale cloudy lemon-white sparkling liquid with a thin line of fine bubbles at the top, absolutely no ice in the glass, one lemon slice on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Last Word｜臨別一語

存檔：`last-word.png`。淡黃綠色，略混濁；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Last Word in a stemmed cocktail coupe, with pale yellow-green, slightly cloudy liquid, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Sazerac｜賽澤瑞克

存檔：`sazerac.png`。透明的紅琥珀色，液面較低；冰塊：無；裝飾：一條檸檬皮。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Sazerac in an old-fashioned tumbler, with clear reddish-amber liquid, a small pour filling about one third of the glass, no ice, one lemon peel twist. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Vieux Carré｜老廣場

存檔：`vieux-carre.png`。透明的深琥珀紅色；冰塊：無；裝飾：一條柳橙皮與一顆櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Vieux Carré in a stemmed cocktail coupe, with clear deep amber-red liquid, no ice, one orange peel twist and one maraschino cherry. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 第 5 批

### White Lady｜白色佳人

存檔：`white-lady.png`。淡象牙白，略混濁；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict White Lady in a stemmed cocktail coupe, with very pale ivory-white, slightly cloudy liquid, no ice, no garnish and no foam. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Ramos Fizz｜拉莫斯費士

存檔：`ramos-fizz.png`。不透明乳白色，上方有厚實白泡沫略高出杯口；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Ramos Fizz in a tall highball glass, with opaque creamy white liquid topped with a tall dense white foam rising slightly above the rim, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Caipirinha｜卡琵莉亞

存檔：`caipirinha.png`。近透明的淡綠白色；冰塊：碎裂的小冰塊；裝飾：無額外裝飾；杯中可見萊姆角。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Caipirinha in an old-fashioned tumbler, with near-clear, very pale green-white liquid, small cracked ice filling the glass, no rim garnish; several muddled lime wedges visible inside the glass. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Cuba Libre｜自由古巴

存檔：`cuba-libre.png`。透亮的可樂褐色，有氣泡；冰塊：方冰塊；裝飾：一塊萊姆角。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Cuba Libre in a tall highball glass, with translucent cola-brown sparkling liquid, lighter near the ice, with small bubbles, ice cubes, one lime wedge on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### French 75｜法式 75

存檔：`french-75.png`。透明的淡金色，有細氣泡；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict French 75 in a tall, slender stemmed champagne flute, with clear pale golden sparkling liquid with fine rising bubbles, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Irish Coffee｜愛爾蘭咖啡

存檔：`irish-coffee.png`。下層深咖啡色，上層厚約一指的白色鮮奶油，界線清楚；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Irish Coffee in a short-stemmed, footed glass Irish coffee mug with one handle, with deep coffee-brown hot liquid below a clearly separated layer of thick white cream, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, handle and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 第 6 批

### Black Russian｜黑色俄羅斯

存檔：`black-russian.png`。透亮的深咖啡褐色；冰塊：方冰塊；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Black Russian in an old-fashioned tumbler, with translucent dark coffee-brown liquid, several ice cubes, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Long Island Iced Tea｜長島冰茶

存檔：`long-island-iced-tea.png`。透亮的淡茶褐色，有氣泡；冰塊：方冰塊；裝飾：一片檸檬。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Long Island Iced Tea in a tall highball glass, with translucent pale iced-tea-brown sparkling liquid, ice cubes, one lemon slice on the rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Mint Julep｜薄荷茱莉普

存檔：`mint-julep.png`。杯身不透明，看不到酒液；冰塊：杯口堆起碎裂小冰塊；裝飾：一大束薄荷枝。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Mint Julep in a straight-sided silver metal julep cup, slightly tapered toward the base, without a stem. The vessel is opaque metal: the liquid is not visible because the cup is opaque metal with delicate frost on its outside, small cracked ice mounded just above the rim, one generous fresh mint sprig. Keep the metal pale and lightly washed, not photorealistic or heavily polished. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Tequila Sunrise｜龍舌蘭日出

存檔：`tequila-sunrise.png`。上方橙黃、下方紅色的漸層；冰塊：方冰塊；裝飾：半片柳橙。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Tequila Sunrise in a tall highball glass, with a soft vertical gradient from warm orange-yellow at the top to red grenadine at the bottom, ice cubes, one semicircular half orange slice with a straight cut edge. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### New York Sour｜紐約酸酒

存檔：`new-york-sour.png`。下層淡金色，上層深紅色紅酒；冰塊：方冰塊；裝飾：一條檸檬皮與一顆櫻桃。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict New York Sour in an old-fashioned tumbler, with two visible layers: pale cloudy golden whiskey sour below and a thin layer of deep red wine on top, softly bleeding at the boundary, several ice cubes, one lemon peel twist and one cherry. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Naked and Famous｜赤裸名流

存檔：`naked-and-famous.png`。淡橘粉色，略混濁；冰塊：無；裝飾：無。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Naked and Famous in a stemmed cocktail coupe, with soft pale orange-pink, slightly cloudy liquid, no ice, no garnish. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

## 第 7 批

### Old Cuban｜老古巴人

存檔：`old-cuban.png`。透亮的淡琥珀金色，有細氣泡；冰塊：無；裝飾：一枝薄荷。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Old Cuban in a stemmed cocktail coupe, with translucent pale amber-gold sparkling liquid with fine bubbles, no ice, one small fresh mint sprig. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Tommy’s Margarita｜湯米瑪格麗特

存檔：`tommys-margarita.png`。淡黃綠色，略混濁；冰塊：方冰塊；裝飾：一片萊姆。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Tommy’s Margarita in an old-fashioned tumbler, with very pale yellow-green, slightly cloudy liquid, several ice cubes, one lime slice on the rim; no salt rim. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### French Martini｜法式馬丁尼

存檔：`french-martini.png`。柔和的莓紅粉色，表面有薄細泡沫；冰塊：無；裝飾：無（檸檬皮只擠油，不放入杯中）。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict French Martini in a V-shaped stemmed martini glass, with soft raspberry-rose, slightly cloudy liquid with a thin pale pink foam layer, no ice, no garnish in the glass. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Canchanchara｜坎恰恰拉

存檔：`canchanchara.png`。淡蜂蜜黃色，略混濁；冰塊：碎裂的小冰塊；裝飾：一塊萊姆角。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Canchanchara in an old-fashioned tumbler, with pale honey-yellow, slightly cloudy liquid, small cracked ice, one lime wedge. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### Sherry Cobbler｜雪莉酷伯樂

存檔：`sherry-cobbler.png`。杯身不透明，看不到酒液；冰塊：杯口堆起碎冰；裝飾：幾顆莓果、四分之一片柳橙與四分之一片檸檬、一根吸管。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict Sherry Cobbler in a straight-sided silver metal julep cup, slightly tapered toward the base, without a stem. The vessel is opaque metal: the liquid is not visible because the cup is opaque metal, crushed ice mounded just above the rim, two or three fresh berries, one quarter orange wheel, one quarter lemon wheel and one plain straw. Keep the metal pale and lightly washed, not photorealistic or heavily polished. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim and base. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```

### South Side｜南區

存檔：`south-side.png`。極淡的黃綠色，略混濁；冰塊：無；裝飾：一枝薄荷。

```text
Use the attached final Sip Atlas illustration reference plate (art-v1.2) as the exact series art direction. Produce one isolated completed cocktail for an illustrated cocktail encyclopedia. Vertical 4:5 composition, the whole glass centered, its base aligned at about 83% of the canvas height, generous warm ivory paper around it (target #FCF4E8, blend to the frame). Slightly elevated eye-level viewpoint (about 15 degrees down). Delicate thin, softly broken warm-grey or light-sepia pen contours, sparse gestural marks, airy negative space and selective low-saturation transparent watercolor washes. Preserve bare paper within the glass, irregular wash edges and natural dry-brush texture. Integrate a modest amount of fine, low-contrast halftone print dots only in selected shaded patches of the liquid, ice, garnish, glass edge or contact shadow; screen colour and density adapt to each area's local pigment and fade gradually into paper. Match the attached reference's light line weight, gentle pigments, scale and whitespace; avoid full fills, heavy ink, all-over dot screens and excessive saturation. Depict South Side in a stemmed cocktail coupe, with very pale yellow-green, slightly cloudy liquid, no ice, one small fresh mint sprig. Follow the supplied recipe notes, including no garnish or no ice when applicable. One glass only; no text, logos, watermarks, people, random ingredients or bar props. Preserve the entire rim, stem and foot. The finished illustration should feel like a vintage pen-and-wash cocktail guide with restrained modern editorial print texture.
```
