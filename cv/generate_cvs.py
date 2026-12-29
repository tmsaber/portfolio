"""Generate clean, single-page, ATS-friendly EN and FR CVs using ReportLab."""

from __future__ import annotations

import json
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer


ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = Path(__file__).resolve().parent / "cv_data.json"

TEXT_DARK = colors.HexColor("#111827")
TEXT_MUTED = colors.HexColor("#4B5563")
LINK_BLUE = colors.HexColor("#1D4ED8")
RULE_GRAY = colors.HexColor("#D1D5DB")


def build_styles() -> dict[str, ParagraphStyle]:
    """Create readable, ATS-friendly typography styles."""
    return {
        "name": ParagraphStyle(
            "CVName",
            fontName="Helvetica-Bold",
            fontSize=18.5,
            leading=21.5,
            textColor=TEXT_DARK,
            spaceAfter=1.5,
        ),
        "headline": ParagraphStyle(
            "CVHeadline",
            fontName="Helvetica",
            fontSize=10.5,
            leading=13.5,
            textColor=TEXT_MUTED,
            spaceAfter=3.5,
        ),
        "contact": ParagraphStyle(
            "CVContact",
            fontName="Helvetica",
            fontSize=8.8,
            leading=11.8,
            textColor=TEXT_MUTED,
            spaceAfter=1.5,
        ),
        "section": ParagraphStyle(
            "CVSection",
            fontName="Helvetica-Bold",
            fontSize=9.8,
            leading=12.0,
            textColor=TEXT_DARK,
            spaceBefore=4.8,
            spaceAfter=1.5,
        ),
        "body": ParagraphStyle(
            "CVBody",
            fontName="Helvetica",
            fontSize=8.7,
            leading=11.4,
            textColor=TEXT_DARK,
            spaceAfter=2.0,
        ),
        "item_title": ParagraphStyle(
            "CVItemTitle",
            fontName="Helvetica-Bold",
            fontSize=9.0,
            leading=11.4,
            textColor=TEXT_DARK,
            spaceBefore=2.0,
            spaceAfter=0.5,
        ),
        "item_meta": ParagraphStyle(
            "CVItemMeta",
            fontName="Helvetica",
            fontSize=8.3,
            leading=10.6,
            textColor=TEXT_MUTED,
            spaceAfter=1.2,
        ),
        "bullet": ParagraphStyle(
            "CVBullet",
            fontName="Helvetica",
            fontSize=8.6,
            leading=11.1,
            textColor=TEXT_DARK,
            leftIndent=10,
            firstLineIndent=-7,
            spaceAfter=1.2,
        ),
        "skill": ParagraphStyle(
            "CVSkill",
            fontName="Helvetica",
            fontSize=8.7,
            leading=11.3,
            textColor=TEXT_DARK,
            spaceAfter=1.5,
        ),
    }


def section_header(title: str, styles: dict[str, ParagraphStyle]) -> list:
    """Return a section heading followed by a clean thin divider rule."""
    return [
        Paragraph(escape(title), styles["section"]),
        HRFlowable(
            width="100%",
            thickness=0.6,
            color=RULE_GRAY,
            spaceBefore=0,
            spaceAfter=3.5,
        ),
    ]


class PageCountCanvas(Canvas):
    """Track rendered page count to enforce strict single-page output."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._page_count = 0

    def showPage(self):
        self._page_count += 1
        super().showPage()


def render_cv(lang_key: str, data: dict, out_path: Path) -> int:
    """Build a single-page PDF from structured CV data and return page count."""
    styles = build_styles()
    story: list = []

    # Header
    story.append(Paragraph(escape(data["name"]), styles["name"]))
    story.append(Paragraph(escape(data["headline"]), styles["headline"]))
    contact_html = (
        f'{escape(data["contact_line"]).replace(escape("tmsaber221@gmail.com"), f"<a href=\"mailto:tmsaber221@gmail.com\" color=\"#1D4ED8\">tmsaber221@gmail.com</a>")}'
    )
    story.append(Paragraph(contact_html, styles["contact"]))

    links_parts = []
    for link in data["links"]:
        links_parts.append(
            f'{escape(link["prefix"])}<a href="{escape(link["url"])}" color="#1D4ED8">{escape(link["label"])}</a>'
        )
    story.append(Paragraph("  |  ".join(links_parts), styles["contact"]))

    sec = data["sections"]

    # Profile
    story.extend(section_header(sec["profile"], styles))
    story.append(Paragraph(escape(data["profile"]), styles["body"]))

    # Education
    story.extend(section_header(sec["education"], styles))
    for edu in data["education"]:
        story.append(Paragraph(escape(edu["title"]), styles["item_title"]))
        story.append(Paragraph(escape(edu["meta"]), styles["item_meta"]))
        if edu.get("detail"):
            story.append(Paragraph(escape(edu["detail"]), styles["body"]))

    # Experience
    story.extend(section_header(sec["experience"], styles))
    for exp in data["experience"]:
        story.append(Paragraph(escape(exp["title"]), styles["item_title"]))
        story.append(Paragraph(escape(exp["meta"]), styles["item_meta"]))
        for b in exp["bullets"]:
            story.append(Paragraph(f"•  {escape(b)}", styles["bullet"]))

    # Hackathons & Competitions
    if data.get("hackathons"):
        story.extend(section_header(sec["hackathons"], styles))
        for hack in data["hackathons"]:
            story.append(Paragraph(escape(hack["title"]), styles["item_title"]))
            story.append(Paragraph(escape(hack["meta"]), styles["item_meta"]))
            for b in hack["bullets"]:
                story.append(Paragraph(f"•  {escape(b)}", styles["bullet"]))

    # Projects
    story.extend(section_header(sec["projects"], styles))
    for proj in data["projects"]:
        story.append(Paragraph(escape(proj["title"]), styles["item_title"]))
        story.append(Paragraph(escape(proj["meta"]), styles["item_meta"]))
        for b in proj["bullets"]:
            story.append(Paragraph(f"•  {escape(b)}", styles["bullet"]))

    # Skills
    story.extend(section_header(sec["skills"], styles))
    colon = " :" if lang_key == "fr" else ":"
    for sk in data["skills"]:
        story.append(
            Paragraph(
                f'<b>{escape(sk["label"])}{colon}</b> {escape(sk["items"])}',
                styles["skill"],
            )
        )

    # Languages
    story.extend(section_header(sec["languages"], styles))
    story.append(Paragraph(escape(data["languages"]), styles["body"]))

    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=13 * mm,
        rightMargin=13 * mm,
        topMargin=10 * mm,
        bottomMargin=9.5 * mm,
        title=data["pdf_title"],
        author=data["name"],
    )
    holder = {}

    def make_canvas(*args, **kwargs):
        c = PageCountCanvas(*args, **kwargs)
        holder["canvas"] = c
        return c

    doc.build(story, canvasmaker=make_canvas)
    return holder["canvas"]._page_count


def main() -> None:
    all_data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    outputs = {
        "en": ROOT_DIR / "cv_en.pdf",
        "fr": ROOT_DIR / "cv_fr.pdf",
    }
    for lang, out_path in outputs.items():
        pages = render_cv(lang, all_data[lang], out_path)
        print(f"{out_path.name}: {pages} page(s), {out_path.stat().st_size} bytes")
        if pages != 1:
            raise RuntimeError(f"{out_path.name} rendered {pages} pages instead of 1.")


if __name__ == "__main__":
    main()
