"""首页那张照片：从修好的原图做出网站用的几种大小。原图不进仓库，换了图就重跑一次。

    python scripts/home_picture.py 修好的原图.jpg

要 Pillow 11.3 以上（pip install pillow）；只在换图时用，CI 不跑，所以不写进 requirements.txt。
做出来的在 web/static/pictures/：电脑用整张（spark-1600、spark-2400），手机只切中间一段（spark-phone-900、spark-phone-1400）。
火花要在原图宽的 51.64%、高的 60.06%：首页那条发光的线停在那里，位置写在 web/src/styles/system/cut.css。
图从哪来、改过什么，写在 web/static/pictures/spark.txt。
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "web/static/pictures"
SHAPE = 2986 / 1570        # 原图的宽比高，cut.css 里的 --shape 是同一个数
PHONE = (0.1, 0.6)         # 手机上看得到的那一段：从宽的 10% 到 60%，cut.css 里的 --phone-from、--phone-part 是同样的数
LIMIT = {"spark": 250, "spark-phone": 90}  # 一份最多几 KB
SIZES = {"spark": (1600, 2400), "spark-phone": (900, 1400)}


def save(image, name, limit):
    """照片很暗，压狠了会看出一圈一圈的，所以在上限以内用能用的最好的质量"""
    for kind, qualities, more in (("avif", (82, 78, 72, 66, 60), {"speed": 3}), ("webp", (90, 86, 80, 74, 66), {"method": 6})):
        for quality in qualities:
            path = OUT / f"{name}.{kind}"
            image.save(path, quality=quality, **more)
            if path.stat().st_size <= limit * 1024:
                break
        else:
            sys.exit(f"{path.name} 压到最低还有 {path.stat().st_size // 1024} KB，超过 {limit} KB")
        print(f"{path.name}  {image.width}x{image.height}  质量 {quality}  {path.stat().st_size / 1024:.0f} KB")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    photo = Image.open(sys.argv[1]).convert("RGB")
    if abs(photo.width / photo.height - SHAPE) > .002:
        sys.exit(f"原图是 {photo.width}x{photo.height}，宽比高要是 {SHAPE:.3f}，不然火花对不上那条线")
    for name, widths in SIZES.items():
        part = photo.crop((round(PHONE[0] * photo.width), 0, round(PHONE[1] * photo.width), photo.height)) if name == "spark-phone" else photo
        for width in widths:
            save(part.resize((width, round(width * part.height / part.width)), Image.LANCZOS), f"{name}-{width}", LIMIT[name])
    # 很旧的浏览器只认 jpg，给一份就够
    old = OUT / "spark.jpg"
    photo.resize((1600, round(1600 / SHAPE)), Image.LANCZOS).save(old, quality=82, progressive=True, optimize=True)
    print(f"{old.name}  {old.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
