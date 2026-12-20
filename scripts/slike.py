"""Pravi slike i fontove za stranicu (public/img, public/fonts) iz izvornih fajlova projekta.

Pokreće se rijetko, samo kad se promijene korice ili likovi; rezultat ide u git.
Treba: Pillow, fonttools, brotli  (pip install pillow fonttools brotli)

    python scripts/slike.py
"""
from pathlib import Path

from PIL import Image
from fontTools import subset

ROOT = Path(__file__).resolve().parents[1]
CM = ROOT.parent / "CuriousMinds"
IMG = ROOT / "public" / "img"
FONTS = ROOT / "public" / "fonts"


def desna_polovina(src: Path, dst: Path, w: int) -> None:
    """Korice u paketu su cijeli spread (lijeva polovina tamna): uzmi desnu polovinu."""
    im = Image.open(src).convert("RGB")
    W, H = im.size
    if W > H * 1.5:
        im = im.crop((W // 2, 0, W, H))
    im.thumbnail((w, w))
    im.save(dst, quality=82, optimize=True, progressive=True)
    print(dst.name, im.size)


def main() -> None:
    IMG.mkdir(parents=True, exist_ok=True)
    FONTS.mkdir(parents=True, exist_ok=True)
    knjige = {"b01": "B01_my_amazing_body", "b02": "B02_living_world"}
    for kid, folder in knjige.items():
        for jez in ("bs", "en"):
            desna_polovina(CM / "03_books" / folder / "interactive" / "img" / f"cover_front_{jez}.jpg",
                           IMG / f"{kid}-{jez}.jpg", 640)

    # Mia, Leo i BIP (iz uvodne stranice B02, svijetla pozadina)
    im = Image.open(CM / "03_books/B02_living_world/interactive/img/000.jpg").convert("RGB")
    c = im.crop((1400, 640, 2420, 1230))
    c.thumbnail((1000, 1000))
    c.save(IMG / "likovi.jpg", quality=84, optimize=True, progressive=True)
    print("likovi.jpg", c.size)

    b = Image.open(CM / "02_characters/bip/reference/p_wave.png").convert("RGB")
    b.thumbnail((400, 400))
    b.save(IMG / "bip.jpg", quality=84, optimize=True)
    print("bip.jpg", b.size)

    # fontovi: samo latinica + bosanska slova, woff2
    unicodes = "U+0020-007E,U+00A0-00FF,U+0100-017F,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC"
    fonts = {
        "baloo2-700.woff2": CM / "01_brand/fonts/baloo2/Baloo2-Bold.ttf",
        "baloo2-800.woff2": CM / "01_brand/fonts/baloo2/Baloo2-ExtraBold.ttf",
        "lexend-400.woff2": CM / "01_brand/fonts/lexend/Lexend-Regular.ttf",
        "lexend-600.woff2": CM / "01_brand/fonts/lexend/Lexend-SemiBold.ttf",
    }
    for name, src in fonts.items():
        out = FONTS / name
        subset.main([str(src), f"--unicodes={unicodes}", "--flavor=woff2", "--layout-features=*",
                     f"--output-file={out}"])
        print(name, out.stat().st_size // 1024, "KB")
    for lic in ("baloo2", "lexend"):
        (FONTS / f"OFL-{lic}.txt").write_bytes((CM / "01_brand/fonts" / lic / "OFL.txt").read_bytes())


if __name__ == "__main__":
    main()
