"""Kompres satu video untuk web sekaligus membuat thumbnail.

python scripts/kompres_video.py "D:/video asli.mp4" nama-proyek
python scripts/kompres_video.py "D:/video asli.mp4" nama-proyek --mulai 30 --durasi 60   (ambil cuplikan)
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "public" / "assets"
MAX_MB = 12

args = argparse.ArgumentParser()
args.add_argument("sumber")
args.add_argument("nama")
args.add_argument("--mulai", type=float, default=0)
args.add_argument("--durasi", type=float)
args = args.parse_args()

video = ASSETS / "videos" / f"{args.nama}.mp4"
poster = ASSETS / "thumbnails" / f"{args.nama}.jpg"

probe = subprocess.run(
    ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
     "stream=width,height:stream_side_data=rotation", "-of", "json", args.sumber],
    capture_output=True, text=True, check=True)
stream = json.loads(probe.stdout)["streams"][0]
width, height = stream["width"], stream["height"]
if any(abs(d.get("rotation", 0)) == 90 for d in stream.get("side_data_list", [])):
    width, height = height, width  # video HP yang direkam tegak
box = "1280:720" if width >= height else "720:1280"

cut = ["-ss", str(args.mulai)] + (["-t", str(args.durasi)] if args.durasi else [])
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", *cut, "-i", args.sumber,
     "-vf", f"scale={box}:force_original_aspect_ratio=decrease:force_divisible_by=2,format=yuv420p",
     "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-movflags", "+faststart",
     "-c:a", "aac", "-b:a", "128k", "-ac", "2", str(video)], check=True)
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-ss", "00:00:01", "-i", str(video), "-vframes", "1", "-q:v", "3", str(poster)],
    check=True)

size = video.stat().st_size / 1e6
print(f"{video.name}: {size:.1f} MB")
if size > MAX_MB:
    sys.exit(f"Lebih dari {MAX_MB} MB. Ambil cuplikan lebih pendek dengan --mulai dan --durasi.")
