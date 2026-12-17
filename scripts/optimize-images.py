"""把 art/originals/<id>.png 轉成 images/cocktails/<id>.webp（800×1000，#FCF4E8 紙底）。

每張原圖都先裁到實際內容，再依版面規則重新擺放：
水平置中、杯底約在畫布高度 80%、頂端至少留 8%。
大小：有指定 --height 時照指定；4:5 不透明原圖保留原本縮放後的大小；
透明背景或其他比例的原圖使用預設高度。
"""
import argparse
import sys
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art" / "originals"
TARGET = ROOT / "images" / "cocktails"
PAPER = (0xFC, 0xF4, 0xE8)
SIZE = (800, 1000)
MAX_SHIFT = 14

BASE_Y = 0.80          # 內容底部（杯底與接觸陰影）的位置
TOP_MIN = 0.08         # 內容頂端至少留的高度
DEFAULT_HEIGHT = 0.70  # 裁切後內容預設占畫布高度
EDGE_WARN = 0.05       # 內容離畫布邊緣小於這個比例就警告
INK_THRESHOLD = 24     # 與紙色差超過此值才算內容


def corner_colour(image):
    w, h = image.size
    s = max(8, min(w, h) // 25)
    boxes = [(0, 0, s, s), (w - s, 0, w, s), (0, h - s, s, h), (w - s, h - s, w, h)]
    corners = [image.crop(b).resize((1, 1), Image.Resampling.BOX).getpixel((0, 0)) for b in boxes]
    return tuple(sorted(c[i] for c in corners)[2] for i in range(3))


def match_paper(image, paper):
    table = []
    for channel in range(3):
        gain = PAPER[channel] / paper[channel]
        table += [min(255, round(v * gain)) for v in range(256)]
    return image.point(table)


def ink_mask(image, paper=PAPER):
    diff = ImageChops.difference(image, Image.new("RGB", image.size, paper))
    r, g, b = diff.split()
    return ImageChops.lighter(ImageChops.lighter(r, g), b).point(lambda v: 255 if v > INK_THRESHOLD else 0)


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
        return Image.new("RGB", SIZE, PAPER)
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
    canvas = Image.new("RGB", SIZE, PAPER)
    canvas.paste(resized, (x, y))
    if scale > 1:
        warnings.append(f"原圖放大 {scale:.2f} 倍，可能偏模糊")
    return canvas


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
    canvas = layout_cropped(image, rgba, height_fraction, natural_scale, warnings)
    warnings += edge_warnings(canvas)

    TARGET.mkdir(parents=True, exist_ok=True)
    output = TARGET / f"{path.stem}.webp"
    canvas.save(output, "WEBP", quality=quality, method=6)
    return output, mode, warnings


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
    args = parser.parse_args()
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
        output, mode, warnings = convert(path, args.quality, heights.get(path.stem))
        print(f"{output.relative_to(ROOT)}  {output.stat().st_size // 1024} KB  {mode}")
        for warning in warnings:
            print(f"  警告：{warning}")
        failed = failed or any("底色" in w or "邊緣" in w or "找不到" in w for w in warnings)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
