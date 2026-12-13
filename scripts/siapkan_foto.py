"""Optimasi foto dari Foto_Portofolio/ ke public/assets/. Jalankan: python scripts/siapkan_foto.py"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "Foto_Portofolio"
OUT = ROOT / "public" / "assets"

# nama file asli (tanpa ekstensi) -> file hasil
PHOTOS = {
    "profil_andika": "profile/profil_andika.jpg",
    "foto bersama deddy helmy yahya": "collaborations/helmy-yahya.jpg",
    "foto bersama h. deddy mizwar": "collaborations/deddy-mizwar.jpg",
    "foto bersama h. rhoma irama": "collaborations/rhoma-irama.jpg",
    "foto bersama koh dondy tan dan deryansha (kasisolusi)": "collaborations/dondy-tan-deryansha.jpg",
}

files = {p.stem.lower(): p for p in SOURCE.iterdir()}
for name, target in PHOTOS.items():
    image = ImageOps.exif_transpose(Image.open(files[name])).convert("RGB")
    image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    image.save(OUT / target, quality=85, optimize=True, progressive=True)
    print(target, image.size, (OUT / target).stat().st_size // 1024, "KB")
