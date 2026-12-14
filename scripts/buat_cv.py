"""Membuat CV PDF satu kolom (ramah ATS). Jalankan: python scripts/buat_cv.py"""
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, ListFlowable, ListItem, Paragraph, SimpleDocTemplate

OUT = Path(__file__).resolve().parent.parent / "public/assets/CV_Andika_Pialanta_Sembiring.pdf"
INK, GREY = HexColor("#15121F"), HexColor("#4A4558")

body = ParagraphStyle("body", fontName="Helvetica", fontSize=10.2, leading=14.6, textColor=INK, spaceAfter=5)
name = ParagraphStyle("name", parent=body, fontName="Helvetica-Bold", fontSize=21, leading=25, spaceAfter=3)
title = ParagraphStyle("title", parent=body, fontSize=11.5, leading=15, textColor=GREY)
head = ParagraphStyle("head", parent=body, fontName="Helvetica-Bold", fontSize=11.5, spaceBefore=11, spaceAfter=3, keepWithNext=1)
job = ParagraphStyle("job", parent=body, fontName="Helvetica-Bold", spaceBefore=4, spaceAfter=1, keepWithNext=1)
sub = ParagraphStyle("sub", parent=body, textColor=GREY, spaceAfter=3, keepWithNext=1)
item = ParagraphStyle("item", parent=body, spaceAfter=1)


def section(text):
    return [Paragraph(text, head), HRFlowable(width="100%", thickness=0.7, color=GREY, spaceAfter=6)]


def bullets(rows):
    return ListFlowable([ListItem(Paragraph(r, item), leftIndent=13) for r in rows],
                        bulletType="bullet", bulletFontSize=7, bulletOffsetY=-2, leftIndent=13)


def entry(role, where, rows):
    # KeepTogether: satu pengalaman tidak terpotong antarhalaman
    return [KeepTogether([Paragraph(role, job), Paragraph(where, sub), bullets(rows)])]


story = [
    Paragraph("ANDIKA PIALANTA SEMBIRING", name),
    Paragraph("Video Editor | Videographer | Content Creator", title),
    Paragraph('Email: <a href="mailto:pialantasembiringandika@gmail.com">pialantasembiringandika@gmail.com</a> | '
              'WhatsApp: <a href="https://wa.me/6283821873087">083821873087</a><br/>'
              'Portofolio: <a href="https://pialantasembiringandika-star.github.io/portfolio/">'
              'pialantasembiringandika-star.github.io/portfolio</a>', body),
    *section("PROFIL"),
    Paragraph("Kreator visual dengan latar belakang pendidikan Televisi dan Film di Institut Seni Indonesia Padang "
              "Panjang. Berpengalaman dalam video editing, videografi, produksi konten digital, operasional TikTok "
              "Live, teaser production, serta visual storytelling.", body),
    Paragraph("Terbiasa bekerja dengan kebutuhan konten media sosial, video promosi, teaser, hingga konten edukasi. "
              "Terus mengembangkan kemampuan dalam visual storytelling, motion graphics, dan post-production.", body),
    # Isi harus sama dengan experiences, productions, dan independentProjects di src/data/portfolioData.js
    *section("PENGALAMAN PROFESIONAL"),
    *entry("Video Editor &amp; Camera Operator", "Graha Mualaf (Dondy Tan) | Januari 2024 – Juli 2024", [
        "Mengedit lebih dari 20 video dokumentasi dan konten edukatif.",
        "Melakukan pengambilan gambar untuk kebutuhan produksi video.",
        "Menyusun alur cerita, ritme editing, serta tampilan visual sesuai kebutuhan konten.",
        "Menyesuaikan warna, musik, dan audio untuk menjaga konsistensi hasil produksi."]),
    *entry("Video Editor &amp; Videographer", "Noviiitann — TikTok Content Creator | Mei 2026 – November 2026", [
        "Mengedit video teaser dan materi promosi untuk kebutuhan konten media sosial.",
        "Melakukan pengambilan gambar untuk kebutuhan konten digital dan dokumentasi.",
        "Mengoperasikan live streaming TikTok serta memastikan kesiapan teknis selama sesi siaran.",
        "Menyesuaikan hasil produksi dengan konsep, karakter konten, dan kebutuhan kreator."]),
    *entry("Video Editor — Internship", "Vocasia | Februari 2023 – Juli 2023", [
        "Mengedit materi video untuk kebutuhan kursus online dan konten edukatif.",
        "Membuat bumper serta animasi 2D untuk pengenalan platform dan promosi digital."]),
    *section("PENGALAMAN PROYEK &amp; PRODUKSI"),
    *entry("Sutradara", "Dokumenter “Risking it to Alive” | November 2022", [
        "Memimpin riset dan penyusunan treatment film bertema perjuangan hidup.",
        "Mengarahkan tim produksi dalam proses pengambilan gambar."]),
    *entry("Editor", "Dokumenter “Larangan Sungai Sariak” | Mei 2022", [
        "Menyusun struktur cerita dan melakukan editing offline–online.",
        "Menangani color grading dan audio mixing."]),
    *entry("Video Tape Recorder (VTR)", "“Restore Music” | Mei 2022", [
        "Menangani grafis siaran seperti opening, lower third, credit title, dan iklan.",
        "Mendukung kelancaran siaran serta konsistensi identitas visual program."]),
    *entry("Divisi Publikasi", "Minang Screening | Maret 2022", [
        "Mendesain animasi videotron dan materi promosi acara.",
        "Membantu koordinasi jadwal pemain untuk mendukung kelancaran produksi."]),
    *section("PROYEK KREATIF INDEPENDEN"),
    *entry("Founder &amp; Video Creator", "FrameLab", [
        "Mengembangkan identitas visual channel edukasi perfilman.",
        "Mengembangkan ide, riset, dan naskah konten.",
        "Menyusun storyline dan visual direction.",
        "Mengembangkan animasi 3D bergaya voxel dengan AI-assisted workflow.",
        "Melakukan editing, sound design, dan post-production.",
        "Memproduksi YouTube Shorts dan video edukasi berdurasi panjang."]),
    *section("PENDIDIKAN"),
    Paragraph("Institut Seni Indonesia Padang Panjang", job),
    Paragraph("Program Studi Televisi dan Film", sub),
    *section("KEAHLIAN"),
    Paragraph("<b>Software:</b> Adobe Premiere Pro, Adobe After Effects, Adobe Photoshop, Adobe Audition, "
              "DaVinci Resolve, CapCut", body),
    Paragraph("<b>Produksi:</b> Videography, Visual Storytelling, Cinematography, Motion Graphics, "
              "Content Production, Basic 3D Animation", body),
]

SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm, topMargin=17 * mm,
                  bottomMargin=15 * mm, title="CV Andika Pialanta Sembiring", author="Andika Pialanta Sembiring",
                  lang="id").build(story)
print(OUT)
