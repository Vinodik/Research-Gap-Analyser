import os
import re
import logging
from typing import Dict, Any, List, Optional
from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from app.config import settings

logger = logging.getLogger(__name__)

class ReportService:
    """Service to create and export research gap and literature review reports into PDF format."""

    def __init__(self):
        self.output_dir = settings.GENERATED_REPORTS_DIR
        os.makedirs(self.output_dir, exist_ok=True)

    def _convert_markdown_inline_to_reportlab_xml(self, text: str) -> str:
        """Converts Markdown inline syntax into ReportLab-compatible XML tags."""
        if not text:
            return ""

        # 1. Escape XML reserved characters
        text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

        # 2. Inline code blocks `code` -> <font name="Courier">code</font>
        text = re.sub(r"`([^`]+)`", r'<font name="Courier" color="#312e81">\1</font>', text)

        # 3. Bold **text** or __text__ -> <b>text</b>
        text = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", text)
        text = re.sub(r"__([^_]+)__", r"<b>\1</b>", text)

        # 4. Italic *text* or _text_ -> <i>text</i>
        text = re.sub(r"\*([^*]+)\*", r"<i>\1</i>", text)
        text = re.sub(r"_([^_]+)_", r"<i>\1</i>", text)

        return text

    def generate_pdf_report(
        self,
        report_id: str,
        title: str,
        report_type: str,
        markdown_content: str,
        user_name: str = "ResearchGap AI User"
    ) -> str:
        pdf_filename = f"report_{report_id}.pdf"
        file_path = os.path.join(self.output_dir, pdf_filename)

        try:
            doc = SimpleDocTemplate(
                file_path,
                pagesize=letter,
                rightMargin=45,
                leftMargin=45,
                topMargin=45,
                bottomMargin=45
            )

            styles = getSampleStyleSheet()

            # Custom Report Styles
            title_style = ParagraphStyle(
                'ReportTitle',
                parent=styles['Heading1'],
                fontSize=20,
                leading=24,
                textColor=colors.HexColor("#0f172a"),
                spaceAfter=8,
                fontName="Helvetica-Bold"
            )

            subtitle_style = ParagraphStyle(
                'ReportSubtitle',
                parent=styles['Normal'],
                fontSize=9,
                leading=13,
                textColor=colors.HexColor("#475569"),
                spaceAfter=14
            )

            h1_style = ParagraphStyle(
                'ReportH1',
                parent=styles['Heading1'],
                fontSize=14,
                leading=18,
                textColor=colors.HexColor("#1e3a8a"),
                spaceBefore=14,
                spaceAfter=6,
                fontName="Helvetica-Bold"
            )

            h2_style = ParagraphStyle(
                'ReportH2',
                parent=styles['Heading2'],
                fontSize=12,
                leading=16,
                textColor=colors.HexColor("#1d4ed8"),
                spaceBefore=10,
                spaceAfter=4,
                fontName="Helvetica-Bold"
            )

            body_style = ParagraphStyle(
                'ReportBody',
                parent=styles['Normal'],
                fontSize=9.5,
                leading=14.5,
                textColor=colors.HexColor("#334155"),
                spaceAfter=6
            )

            bullet_style = ParagraphStyle(
                'ReportBullet',
                parent=styles['Normal'],
                fontSize=9.5,
                leading=14.5,
                textColor=colors.HexColor("#334155"),
                spaceAfter=4,
                leftIndent=15
            )

            story = []

            # Document Header Banner
            story.append(Paragraph("<b>RESEARCHGAP AI</b> &nbsp;|&nbsp; <i>Scholarly Literature Review & Gap Synthesis Engine</i>", ParagraphStyle('Logo', fontSize=9, textColor=colors.HexColor("#2563eb"))))
            story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor("#2563eb"), spaceBefore=4, spaceAfter=12))

            # Report Title & Metadata
            safe_title = self._convert_markdown_inline_to_reportlab_xml(title)
            story.append(Paragraph(safe_title, title_style))
            story.append(Paragraph(f"<b>Type:</b> {report_type.replace('_', ' ').title()} &nbsp;&bull;&nbsp; <b>Generated:</b> {datetime.now().strftime('%B %d, %Y')} &nbsp;&bull;&nbsp; <b>Author:</b> {user_name}", subtitle_style))
            story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#cbd5e1"), spaceAfter=12))

            # Process Markdown lines
            lines = markdown_content.split('\n')
            for line in lines:
                line_str = line.strip()
                if not line_str:
                    story.append(Spacer(1, 4))
                    continue

                if line_str.startswith("# "):
                    clean_text = self._convert_markdown_inline_to_reportlab_xml(line_str[2:])
                    story.append(Paragraph(clean_text, h1_style))
                elif line_str.startswith("## "):
                    clean_text = self._convert_markdown_inline_to_reportlab_xml(line_str[3:])
                    story.append(Paragraph(clean_text, h2_style))
                elif line_str.startswith("### "):
                    clean_text = self._convert_markdown_inline_to_reportlab_xml(line_str[4:])
                    story.append(Paragraph(clean_text, h2_style))
                elif line_str.startswith("- ") or line_str.startswith("* "):
                    clean_text = self._convert_markdown_inline_to_reportlab_xml(line_str[2:])
                    story.append(Paragraph(f"&bull; {clean_text}", bullet_style))
                elif re.match(r"^\d+\.\s", line_str):
                    clean_text = self._convert_markdown_inline_to_reportlab_xml(re.sub(r"^\d+\.\s", "", line_str))
                    story.append(Paragraph(f"&bull; {clean_text}", bullet_style))
                else:
                    clean_text = self._convert_markdown_inline_to_reportlab_xml(line_str)
                    story.append(Paragraph(clean_text, body_style))

            story.append(Spacer(1, 15))
            story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e2e8f0"), spaceBefore=10, spaceAfter=8))
            story.append(Paragraph("<i>Authored and exported via ResearchGap AI Engine. All citations grounded on verified academic literature.</i>", ParagraphStyle('Footer', fontSize=8, textColor=colors.HexColor("#94a3b8"))))

            doc.build(story)
            logger.info(f"PDF Report generated successfully at {file_path}")
            return file_path

        except Exception as e:
            logger.error(f"Failed to generate PDF report: {e}", exc_info=True)
            return ""

report_service = ReportService()
