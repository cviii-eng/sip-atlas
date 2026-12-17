"""把 art/originals/<id>.png 轉成 images/cocktails/<id>.webp。"""
import argparse
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art" / "originals"
TARGET = ROOT / "images" / "cocktails"
PAPER = (0xFC, 0xF4, 0xE8)
SIZE = (800, 1000)
MAX_SHIFT = 14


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


def convert(path, quality):
    with Image.open(path) as opened:
        rgba = opened.convert("RGBA")
    flat = Image.new("RGBA", rgba.size, PAPER + (255,))
    flat.alpha_composite(rgba)
    image = flat.convert("RGB")

    paper = corner_colour(image)
    shift = max(abs(a - b) for a, b in zip(paper, PAPER))
    warning = ""
    if shift <= MAX_SHIFT:
        image = match_paper(image, paper)
        fill = PAPER
    else:
        fill = paper
        warning = "底色 #%02X%02X%02X 與 #FCF4E8 差太多，請重新生成" % paper

    scale = min(SIZE[0] / image.width, SIZE[1] / image.height)
    resized = image.resize((round(image.width * scale), round(image.height * scale)), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", SIZE, fill)
    canvas.paste(resized, ((SIZE[0] - resized.width) // 2, (SIZE[1] - resized.height) // 2))

    TARGET.mkdir(parents=True, exist_ok=True)
    output = TARGET / f"{path.stem}.webp"
    canvas.save(output, "WEBP", quality=quality, method=6)
    return output, warning


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="*", help="只轉換指定酒款 id；不填則全部轉換")
    parser.add_argument("--quality", type=int, default=86)
    args = parser.parse_args()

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
        output, warning = convert(path, args.quality)
        print(f"{output.relative_to(ROOT)}  {output.stat().st_size // 1024} KB  {warning}".rstrip())
        failed = failed or bool(warning)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
