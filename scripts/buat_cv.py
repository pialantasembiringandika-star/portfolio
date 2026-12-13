"""Membuat CV PDF satu kolom (ramah ATS). Jalankan: python scripts/buat_cv.py"""
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, ListFlowable, ListItem, Paragraph, SimpleDocTemplate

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


story = [
    Paragraph("ANDIKA PIALANTA SEMBIRING", name),
    Paragraph("Video Editor | Videographer | Content Creator", title),
    Paragraph('Email: <a href="mailto:sembiringandikapialanta@gmail.com">sembiringandikapialanta@gmail.com</a> | '
              'WhatsApp: <a href="https://wa.me/6283821873087">083821873087</a><br/>'
              'Portofolio: <a href="https://pialantasembiringandika-star.github.io/portfolio/">'
              'pialantasembiringandika-star.github.io/portfolio</a>', body),
    *section("PROFIL"),
    Paragraph("Kreator visual dengan latar belakang pendidikan Televisi dan Film di Institut Seni Indonesia Padang "
              "Panjang. Berpengalaman dalam video editing, videografi, produksi konten digital, operasional TikTok "
              "Live, teaser production, serta visual storytelling.", body),
    Paragraph("Terbiasa bekerja dengan kebutuhan konten media sosial, video promosi, teaser, hingga konten edukasi. "
              "Terus mengembangkan kemampuan dalam visual storytelling, motion graphics, dan post-production.", body),
    *section("PENGALAMAN"),
    Paragraph("TikTok Live Operator, Videographer &amp; Video Editor", job),
    Paragraph("Kolaborasi dengan kreator TikTok noviiitann", sub),
    bullets(["Mengoperasikan TikTok Live.", "Mengambil footage video.", "Editing konten.", "Membuat teaser.",
             "Menyiapkan materi visual untuk media sosial."]),
    Paragraph("Founder &amp; Video Creator", ParagraphStyle("job2", parent=job, spaceBefore=10)),
    Paragraph("FrameLab", sub),
    bullets(["Mengembangkan identitas visual.", "Mengembangkan konsep dan naskah.", "Storyboard dan visual direction.",
             "Produksi animasi 3D voxel.", "Video editing dan post-production.",
             "Memproduksi konten pendek dan panjang."]),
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
