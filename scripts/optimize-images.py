"""把 art/originals/<id>.png 轉成 images/cocktails/<id>.webp（800×1000，#FCF4E8 紙底）。

每張原圖都先裁到實際內容，再依版面規則重新擺放：
水平置中、杯底約在畫布高度 80%、頂端至少留 8%。
大小：有指定 --height 時照指定；4:5 不透明原圖保留原本縮放後的大小；
透明背景或其他比例的原圖使用預設高度。
貼上時保留主體（杯子、裝飾、接觸陰影與其包住的範圍），周圍紙面漸層淡入 #FCF4E8，
並檢查貼上範圍邊緣內外的色差。

--hero 另外把母圖轉成首頁主圖 images/brand/hero-plate.webp，底色換成頁面紙色 #F7F2E7。
"""
import argparse
import math
import sys
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art" / "originals"
TARGET = ROOT / "images" / "cocktails"
PAPER = (0xFC, 0xF4, 0xE8)
HERO_SOURCE = ROOT / "docs" / "references" / "illustration-reference.png"
HERO_TARGET = ROOT / "images" / "brand" / "hero-plate.webp"
HERO_PAPER = (0xF7, 0xF2, 0xE7)  # --atlas-paper，主圖直接放在頁面上、沒有圖框
HERO_WIDTH = 1200
HERO_MARGIN = 0.03     # 內容四周留白占裁切寬度
SIZE = (800, 1000)
MAX_SHIFT = 14

BASE_Y = 0.80          # 內容底部（杯底與接觸陰影）的位置
TOP_MIN = 0.08         # 內容頂端至少留的高度
DEFAULT_HEIGHT = 0.70  # 裁切後內容預設占畫布高度
EDGE_WARN = 0.05       # 內容離畫布邊緣小於這個比例就警告
INK_THRESHOLD = 24     # 與紙色差超過此值才算內容
KEEP_THRESHOLD = 10    # 淡入時要完整保留的下限；紙面雜訊多在 8 以下，淡陰影高於此值
KEEP_CLOSE = 9         # 補起線稿缺口的範圍，杯內才能整塊保留
FADE_RADIUS = 24       # 主體外紙面淡入 #FCF4E8 的模糊半徑（輸出像素）
EDGE_FADE = 16         # 貼上範圍邊緣淡出的寬度（輸出像素）
SEAM_WARN = 1.0        # 接縫 ΔE2000 超過此值就警告


def corner_colour(image):
    w, h = image.size
    s = max(8, min(w, h) // 25)
    boxes = [(0, 0, s, s), (w - s, 0, w, s), (0, h - s, s, h), (w - s, h - s, w, h)]
    corners = [image.crop(b).resize((1, 1), Image.Resampling.BOX).getpixel((0, 0)) for b in boxes]
    return tuple(sorted(c[i] for c in corners)[2] for i in range(3))


def match_paper(image, paper, target=PAPER):
    table = []
    for channel in range(3):
        gain = target[channel] / paper[channel]
        table += [min(255, round(v * gain)) for v in range(256)]
    return image.point(table)


def paper_diff(image, paper=PAPER):
    diff = ImageChops.difference(image, Image.new("RGB", image.size, paper))
    r, g, b = diff.split()
    return ImageChops.lighter(ImageChops.lighter(r, g), b)


def ink_mask(image, paper=PAPER):
    return paper_diff(image, paper).point(lambda v: 255 if v > INK_THRESHOLD else 0)


def keep_mask(image):
    """主體與它包住的範圍（例如杯內留白）都完整保留，不參與淡入。"""
    closed = paper_diff(image).point(lambda v: 255 if v > KEEP_THRESHOLD else 0).filter(ImageFilter.MaxFilter(KEEP_CLOSE))
    padded = Image.new("L", (image.width + 2, image.height + 2), 0)
    padded.paste(closed, (1, 1))
    ImageDraw.floodfill(padded, (0, 0), 128)
    return padded.crop((1, 1, image.width + 1, image.height + 1)).point(lambda v: 0 if v == 128 else 255)


def fade_alpha(keep):
    """保留區為 255；往外漸層到 0，貼上範圍邊緣也收到 0，只有保留區碰到邊緣時維持 255。"""
    w, h = keep.size
    halo = keep.filter(ImageFilter.GaussianBlur(FADE_RADIUS)).point(lambda v: min(255, v * 2))
    edge = Image.new("L", (w, h), 0)
    ImageDraw.Draw(edge).rectangle((EDGE_FADE, EDGE_FADE, w - 1 - EDGE_FADE, h - 1 - EDGE_FADE), fill=255)
    edge = edge.filter(ImageFilter.GaussianBlur(EDGE_FADE / 2))
    return ImageChops.lighter(keep, ImageChops.multiply(halo, edge))


def to_lab(rgb):
    def linear(c):
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = map(linear, rgb)
    x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047
    y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883
    f = lambda t: t ** (1 / 3) if t > 0.008856 else 7.787 * t + 16 / 116
    return 116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))


def delta_e2000(lab1, lab2):
    l1, a1, b1 = lab1
    l2, a2, b2 = lab2
    c_bar = (math.hypot(a1, b1) + math.hypot(a2, b2)) / 2
    g = 0.5 * (1 - math.sqrt(c_bar ** 7 / (c_bar ** 7 + 25 ** 7)))
    a1p, a2p = (1 + g) * a1, (1 + g) * a2
    c1p, c2p = math.hypot(a1p, b1), math.hypot(a2p, b2)
    h1 = math.degrees(math.atan2(b1, a1p)) % 360
    h2 = math.degrees(math.atan2(b2, a2p)) % 360
    dh = 0 if c1p * c2p == 0 else (h2 - h1 if abs(h2 - h1) <= 180 else (h2 - h1 - 360 if h2 > h1 else h2 - h1 + 360))
    d_l, d_c = l2 - l1, c2p - c1p
    d_h = 2 * math.sqrt(c1p * c2p) * math.sin(math.radians(dh / 2))
    l_bar, c_bar_p = (l1 + l2) / 2, (c1p + c2p) / 2
    h_bar = (h1 + h2) / 2 if abs(h1 - h2) <= 180 or c1p * c2p == 0 else (h1 + h2 + 360) / 2
    t = (1 - 0.17 * math.cos(math.radians(h_bar - 30)) + 0.24 * math.cos(math.radians(2 * h_bar))
         + 0.32 * math.cos(math.radians(3 * h_bar + 6)) - 0.2 * math.cos(math.radians(4 * h_bar - 63)))
    s_l = 1 + 0.015 * (l_bar - 50) ** 2 / math.sqrt(20 + (l_bar - 50) ** 2)
    s_c = 1 + 0.045 * c_bar_p
    s_h = 1 + 0.015 * c_bar_p * t
    r_t = (-2 * math.sqrt(c_bar_p ** 7 / (c_bar_p ** 7 + 25 ** 7))
           * math.sin(math.radians(60 * math.exp(-((h_bar - 275) / 25) ** 2))))
    return math.sqrt((d_l / s_l) ** 2 + (d_c / s_c) ** 2 + (d_h / s_h) ** 2 + r_t * (d_c / s_c) * (d_h / s_h))


def seam_delta(image, rect, keep):
    """貼上範圍每段邊緣內外兩條紙面的平均色 ΔE2000 最大值；段內有主體或外側超出畫布就略過。"""
    left, top, right, bottom = rect
    depth, gap, segment = 6, 2, 40
    strips = []
    for x0 in range(left, right - segment + 1, segment):
        strips.append(((x0, top + gap, x0 + segment, top + gap + depth), (x0, top - gap - depth, x0 + segment, top - gap)))
        strips.append(((x0, bottom - gap - depth, x0 + segment, bottom - gap), (x0, bottom + gap, x0 + segment, bottom + gap + depth)))
    for y0 in range(top, bottom - segment + 1, segment):
        strips.append(((left + gap, y0, left + gap + depth, y0 + segment), (left - gap - depth, y0, left - gap, y0 + segment)))
        strips.append(((right - gap - depth, y0, right - gap, y0 + segment), (right + gap, y0, right + gap + depth, y0 + segment)))
    worst = 0.0
    for inner, outer in strips:
        if min(outer) < 0 or outer[2] > image.width or outer[3] > image.height:
            continue
        if keep.crop(inner).getbbox() or keep.crop(outer).getbbox():
            continue
        means = [image.crop(box).resize((1, 1), Image.Resampling.BOX).getpixel((0, 0)) for box in (inner, outer)]
        worst = max(worst, delta_e2000(to_lab(means[0]), to_lab(means[1])))
    return worst


def subject_box(mask):
    """回傳 (主體範圍, 排除的碎塊範圍)。碰到圖邊的小碎塊（例如從其他圖切進來的網點）會被排除。"""
    w, h = mask.size
    step = max(1, max(w, h) // 250)
    small = mask.resize((w // step, h // step), Image.Resampling.BOX).point(lambda v: 255 if v else 0)
    small = small.filter(ImageFilter.MaxFilter(3))
    sw, sh = small.size
    pixels = small.load()
    seen = bytearray(sw * sh)
    blobs = []
    for y in range(sh):
        for x in range(sw):
            if not pixels[x, y] or seen[y * sw + x]:
                continue
            queue = deque([(x, y)])
            seen[y * sw + x] = 1
            box = [x, y, x, y]
            area = 0
            while queue:
                cx, cy = queue.popleft()
                area += 1
                box = [min(box[0], cx), min(box[1], cy), max(box[2], cx), max(box[3], cy)]
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < sw and 0 <= ny < sh and pixels[nx, ny] and not seen[ny * sw + nx]:
                        seen[ny * sw + nx] = 1
                        queue.append((nx, ny))
            touches_edge = box[0] == 0 or box[1] == 0 or box[2] == sw - 1 or box[3] == sh - 1
            blobs.append((area, touches_edge, box))
    if not blobs:
        return None, []
    largest = max(b[0] for b in blobs)
    keep, dropped = [], []
    for a, edge, b in blobs:
        (keep if a == largest or (a >= largest * 0.005 and not (edge and a < largest * 0.05)) else dropped).append(b)
    dropped = [(b[0] * step, b[1] * step, min(w, (b[2] + 1) * step), min(h, (b[3] + 1) * step)) for b in dropped]
    left = min(b[0] for b in keep) * step
    top = min(b[1] for b in keep) * step
    right = min(w, (max(b[2] for b in keep) + 1) * step)
    bottom = min(h, (max(b[3] for b in keep) + 1) * step)
    # 回到原解析度，收緊到實際墨跡
    tight = mask.crop((left, top, right, bottom)).getbbox()
    box = (left + tight[0], top + tight[1], left + tight[2], top + tight[3]) if tight else None
    return box, dropped


def body_centre_x(mask, box):
    """以內容中段（避開頂端裝飾與底部斜向陰影）的水平範圍求杯身中心。"""
    left, top, right, bottom = box
    height = bottom - top
    band = mask.crop((left, top + round(height * 0.3), right, top + round(height * 0.75))).getbbox()
    if not band:
        return (left + right) / 2
    return left + (band[0] + band[2]) / 2


def alpha_content_box(rgba):
    alpha = rgba.getchannel("A")
    if alpha.getextrema()[0] == 255:
        return None  # alpha 全不透明，改用色差判斷
    return alpha.point(lambda v: 255 if v > 16 else 0).getbbox()


def layout_cropped(image, rgba, height_fraction, natural_scale, warnings):
    mask = ink_mask(image)
    box = alpha_content_box(rgba)
    if box is None:
        box, dropped = subject_box(mask)
        # 碎塊可能落在主體範圍內，先蓋回紙色
        for d in dropped:
            region = mask.crop(d).filter(ImageFilter.MaxFilter(5))
            image.paste(PAPER, d, region)
            mask.paste(0, d, region)
    if box is None:
        warnings.append("找不到內容")
        return Image.new("RGB", SIZE, PAPER), None, Image.new("L", SIZE, 0)
    touching = [side for side, hit in (("左", box[0] == 0), ("上", box[1] == 0),
                                       ("右", box[2] == image.width), ("下", box[3] == image.height)) if hit]
    if touching:
        warnings.append(f"內容碰到原圖{'、'.join(touching)}緣，可能在原圖就被裁切")
    content = image.crop(box)
    cx = body_centre_x(mask, box) - box[0]

    if height_fraction is None:
        height_fraction = content.height * natural_scale / SIZE[1] if natural_scale else DEFAULT_HEIGHT
    max_height = BASE_Y - TOP_MIN
    if height_fraction > max_height + 1e-9:
        warnings.append(f"內容高度 {height_fraction:.3f} 超過上限 {max_height:.2f}（頂端留白不足 8%），已縮小")
        height_fraction = max_height
    scale = height_fraction * SIZE[1] / content.height
    max_width = SIZE[0] * (1 - 2 * EDGE_WARN)
    if content.width * scale > max_width:
        warnings.append("內容太寬，已縮小以保留左右邊界")
        scale = max_width / content.width

    resized = content.resize((round(content.width * scale), round(content.height * scale)), Image.Resampling.LANCZOS)
    x = round(SIZE[0] / 2 - cx * scale)
    x = max(0, min(SIZE[0] - resized.width, x))
    y = round(SIZE[1] * BASE_Y) - resized.height
    keep = keep_mask(resized)
    canvas = Image.new("RGB", SIZE, PAPER)
    canvas.paste(resized, (x, y), fade_alpha(keep))
    keep_canvas = Image.new("L", SIZE, 0)
    keep_canvas.paste(keep, (x, y))
    if scale > 1:
        warnings.append(f"原圖放大 {scale:.2f} 倍，可能偏模糊")
    return canvas, (x, y, x + resized.width, y + resized.height), keep_canvas


def edge_warnings(canvas):
    box = ink_mask(canvas).getbbox()
    if not box:
        return []
    w, h = SIZE
    gaps = {"左": box[0] / w, "上": box[1] / h, "右": (w - box[2]) / w, "下": (h - box[3]) / h}
    near = [f"{side} {gap:.1%}" for side, gap in gaps.items() if gap < EDGE_WARN]
    return [f"內容太靠近畫布邊緣（{'、'.join(near)}）"] if near else []


def convert(path, quality, height_fraction):
    warnings = []
    with Image.open(path) as opened:
        has_alpha = "A" in opened.getbands() or "transparency" in opened.info
        rgba = opened.convert("RGBA")
    flat = Image.new("RGBA", rgba.size, PAPER + (255,))
    flat.alpha_composite(rgba)
    image = flat.convert("RGB")

    paper = corner_colour(image)
    shift = max(abs(a - b) for a, b in zip(paper, PAPER))
    if shift <= MAX_SHIFT:
        image = match_paper(image, paper)
    else:
        warnings.append("底色 #%02X%02X%02X 與 #FCF4E8 差太多，請重新生成" % paper)

    transparent = has_alpha and rgba.getchannel("A").getextrema()[0] < 255
    natural_scale = None
    if not transparent and abs(image.width / image.height - SIZE[0] / SIZE[1]) < 0.01:
        natural_scale = SIZE[0] / image.width
    if height_fraction is not None:
        mode = "裁切重排（指定高度）"
    elif natural_scale:
        mode = "裁切重排（保留原尺寸）"
    else:
        mode = "裁切重排（預設高度）"
    canvas, rect, keep = layout_cropped(image, rgba, height_fraction, natural_scale, warnings)
    warnings += edge_warnings(canvas)

    TARGET.mkdir(parents=True, exist_ok=True)
    output = TARGET / f"{path.stem}.webp"
    canvas.save(output, "WEBP", quality=quality, method=6)
    seam = 0.0
    if rect:
        with Image.open(output) as saved:
            seam = seam_delta(saved.convert("RGB"), rect, keep)
        if seam > SEAM_WARN:
            warnings.append(f"接縫色差 ΔE2000 {seam:.2f} 超過 {SEAM_WARN:g}")
    return output, mode, warnings, seam


def convert_hero(quality):
    with Image.open(HERO_SOURCE) as opened:
        image = opened.convert("RGB")
    image = match_paper(image, corner_colour(image))
    box, _ = subject_box(ink_mask(image))
    if box is None:
        sys.exit("母圖找不到內容")
    margin = round((box[2] - box[0]) * HERO_MARGIN)
    image = image.crop((max(0, box[0] - margin), max(0, box[1] - margin),
                        min(image.width, box[2] + margin), min(image.height, box[3] + margin)))
    image = image.resize((HERO_WIDTH, round(image.height * HERO_WIDTH / image.width)), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", image.size, PAPER)
    canvas.paste(image, (0, 0), fade_alpha(keep_mask(image)))
    HERO_TARGET.parent.mkdir(parents=True, exist_ok=True)
    match_paper(canvas, PAPER, HERO_PAPER).save(HERO_TARGET, "WEBP", quality=quality, method=6)
    print(f"{HERO_TARGET.relative_to(ROOT)}  {HERO_TARGET.stat().st_size // 1024} KB  {image.width}×{image.height}")


def parse_heights(values):
    heights = {}
    for value in values:
        try:
            key, number = value.split("=", 1)
            heights[key] = float(number)
        except ValueError:
            sys.exit(f"--height 格式應為 id=比例，例如 negroni=0.52：{value}")
    return heights


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("ids", nargs="*", help="只轉換指定酒款 id；不填則全部轉換")
    parser.add_argument("--quality", type=int, default=86)
    parser.add_argument("--height", action="append", default=[], metavar="ID=比例",
                        help="裁切重排時，該張內容占畫布高度的比例，可重複指定")
    parser.add_argument("--hero", action="store_true", help="只轉換首頁主圖，不處理酒款插畫")
    args = parser.parse_args()
    if args.hero:
        convert_hero(args.quality)
        return
    heights = parse_heights(args.height)

    files = sorted(p for p in SOURCE.glob("*") if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    if args.ids:
        missing = set(args.ids) - {p.stem for p in files}
        if missing:
            sys.exit("找不到原圖：" + "、".join(sorted(missing)))
        files = [p for p in files if p.stem in args.ids]
    if not files:
        sys.exit("art/originals/ 沒有圖片")

    failed = False
    for path in files:
        output, mode, warnings, seam = convert(path, args.quality, heights.get(path.stem))
        print(f"{output.relative_to(ROOT)}  {output.stat().st_size // 1024} KB  {mode}  接縫 ΔE2000 {seam:.2f}")
        for warning in warnings:
            print(f"  警告：{warning}")
        failed = failed or any("底色" in w or "邊緣" in w or "找不到" in w for w in warnings)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
