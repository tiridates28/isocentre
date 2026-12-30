"""Generate iOS startup (splash) images for the Isocentre web app.

Run from C:\\ISOCENTRE:  python tools/splash.py
Writes site/assets/splash/*.png and prints the <link> tags (also saved to tools/splash-links.txt).
"""
import math, os
from PIL import Image, ImageDraw, ImageFont

BG = (4, 8, 18)          # manifest background_color #040812
MAG = (79, 216, 255)     # cherenkov --mag #4fd8ff
INK = (232, 240, 255)
OUT = os.path.join('site', 'assets', 'splash')
FONT = 'C:/Windows/Fonts/bahnschrift.ttf'

# (css width, css height, device pixel ratio, label)
DEVICES = [
    (440, 956, 3, 'iPhone 16 Pro Max'), (402, 874, 3, 'iPhone 16 Pro'),
    (430, 932, 3, 'iPhone 14-15 Pro Max, 15-16 Plus'), (393, 852, 3, 'iPhone 14-15 Pro, 15-16'),
    (428, 926, 3, 'iPhone 12-13 Pro Max, 14 Plus'), (390, 844, 3, 'iPhone 12-14'),
    (375, 812, 3, 'iPhone X, XS, 11 Pro, 12-13 mini'), (414, 896, 3, 'iPhone XS Max, 11 Pro Max'),
    (414, 896, 2, 'iPhone XR, 11'), (414, 736, 3, 'iPhone 6-8 Plus'),
    (375, 667, 2, 'iPhone 6-8, SE 2-3'), (320, 568, 2, 'iPhone SE 1'),
    (1024, 1366, 2, 'iPad Pro 12.9'), (834, 1194, 2, 'iPad Pro 11'), (820, 1180, 2, 'iPad Air 10.9'),
    (834, 1112, 2, 'iPad Air 10.5'), (810, 1080, 2, 'iPad 10.2'), (768, 1024, 2, 'iPad 9.7, mini 7.9'),
    (744, 1133, 2, 'iPad mini 8.3'),
]


def logo(size, ss=4):
    """Draw the Isocentre mark (32-unit design) at `size` px, supersampled."""
    S = size * ss
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    k = S / 32.0
    c = 16 * k
    # outer ring r=14.5, stroke 1.6
    r, w = 14.5 * k, 1.6 * k
    d.ellipse([c - r - w / 2, c - r - w / 2, c + r + w / 2, c + r + w / 2], fill=MAG)
    d.ellipse([c - r + w / 2, c - r + w / 2, c + r - w / 2, c + r - w / 2], fill=(0, 0, 0, 0))
    # three annular wedges, 60 degrees each, inner r 4.2 outer r 11
    for a0 in (-120, 0, 120):
        pts = []
        for i in range(61):
            a = math.radians(a0 + i)
            pts.append((c + 11 * k * math.cos(a), c + 11 * k * math.sin(a)))
        for i in range(60, -1, -1):
            a = math.radians(a0 + i)
            pts.append((c + 4.2 * k * math.cos(a), c + 4.2 * k * math.sin(a)))
        d.polygon(pts, fill=MAG)
    rc = 2.4 * k
    d.ellipse([c - rc, c - rc, c + rc, c + rc], fill=MAG)
    return im.resize((size, size), Image.LANCZOS)


def splash(W, H):
    im = Image.new('RGB', (W, H), BG)
    m = min(W, H)
    # soft glow behind the mark
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    L = int(m * 0.30)
    cx, cy = W // 2, int(H * 0.45)
    for i in range(40, 0, -1):
        rr = L * 1.6 * i / 40
        a = int(22 * (1 - i / 40) ** 1.5)
        gd.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=MAG + (a,))
    im.paste(glow, (0, 0), glow)
    mark = logo(L)
    im.paste(mark, (cx - L // 2, cy - L // 2), mark)
    f = ImageFont.truetype(FONT, int(m * 0.085))
    try:
        f.set_variation_by_name('Bold')
    except Exception:
        pass
    text = 'ISOCENTRE'
    spacing = int(m * 0.012)
    widths = [f.getlength(ch) for ch in text]
    tw = sum(widths) + spacing * (len(text) - 1)
    x = (W - tw) / 2
    y = cy + L // 2 + int(m * 0.08)
    d = ImageDraw.Draw(im)
    for ch, cw in zip(text, widths):
        d.text((x, y), ch, font=f, fill=INK)
        x += cw + spacing
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    links = []
    for w, h, dpr, label in DEVICES:
        W, H = w * dpr, h * dpr
        name = f'splash-{W}x{H}.png'
        splash(W, H).save(os.path.join(OUT, name), optimize=True)
        media = (f'(device-width: {w}px) and (device-height: {h}px) and '
                 f'(-webkit-device-pixel-ratio: {dpr}) and (orientation: portrait)')
        links.append(f'<link rel="apple-touch-startup-image" media="{media}" href="assets/splash/{name}">')
    txt = '\n'.join(links)
    open(os.path.join('tools', 'splash-links.txt'), 'w', encoding='utf-8').write(txt + '\n')
    print(txt)


if __name__ == '__main__':
    main()
