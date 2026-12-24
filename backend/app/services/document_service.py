import os
try:
    import pymupdf as fitz
except ImportError:
    import fitz
import docx
from PIL import Image
import io
import logging
from typing import List, Dict, Any, Tuple

logger = logging.getLogger(__name__)

class DocumentService:
    @staticmethod
    def extract_text(file_path: str, file_type: str) -> str:
        """Extract plain text from uploaded file based on file_type."""
        file_type = file_type.lower()
        if file_type == "pdf":
            return DocumentService._extract_pdf(file_path)
        elif file_type in ["docx", "doc"]:
            return DocumentService._extract_docx(file_path)
        elif file_type == "txt":
            return DocumentService._extract_txt(file_path)
        elif file_type in ["png", "jpg", "jpeg", "webp"]:
            return DocumentService._extract_image_info(file_path)
        else:
            raise ValueError(f"Unsupported file type for text extraction: {file_type}")

    @staticmethod
    def _extract_pdf(file_path: str) -> str:
        text_content = []
        try:
            doc = fitz.open(file_path)
            for page_num in range(len(doc)):
                page = doc[page_num]
                page_text = page.get_text()
                if page_text:
                    text_content.append(f"--- Page {page_num + 1} ---\n" + page_text)
            doc.close()
            return "\n\n".join(text_content)
        except Exception as e:
            logger.error(f"Error reading PDF {file_path}: {e}")
            raise RuntimeError(f"Failed to extract PDF text: {str(e)}")

    @staticmethod
    def _extract_docx(file_path: str) -> str:
        try:
            doc = docx.Document(file_path)
            full_text = []
            for para in doc.paragraphs:
                if para.text.strip():
                    full_text.append(para.text.strip())
            return "\n\n".join(full_text)
        except Exception as e:
            logger.error(f"Error reading DOCX {file_path}: {e}")
            raise RuntimeError(f"Failed to extract DOCX text: {str(e)}")

    @staticmethod
    def _extract_txt(file_path: str) -> str:
        try:
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                return f.read()
        except Exception as e:
            logger.error(f"Error reading TXT {file_path}: {e}")
            raise RuntimeError(f"Failed to extract TXT text: {str(e)}")

    @staticmethod
    def _extract_image_info(file_path: str) -> str:
        try:
            img = Image.open(file_path)
            return f"[Uploaded Image File: {os.path.basename(file_path)}, Format: {img.format}, Size: {img.size[0]}x{img.size[1]}px]"
        except Exception as e:
            return f"[Uploaded Image File: {os.path.basename(file_path)}]"

    @staticmethod
    def chunk_text(text: str, chunk_size: int = 1500, overlap: int = 200) -> List[Dict[str, Any]]:
        """Splits long document text into chunks with index and overlap."""
        if not text or len(text) <= chunk_size:
            return [{"index": 0, "content": text, "token_count": len(text.split())}]

        chunks = []
        start = 0
        chunk_idx = 0

        while start < len(text):
            end = start + chunk_size
            chunk_content = text[start:end]

            # Try splitting at newline or period if possible
            if end < len(text):
                last_newline = chunk_content.rfind("\n")
                if last_newline > chunk_size // 2:
                    end = start + last_newline + 1
                    chunk_content = text[start:end]

            chunks.append({
                "index": chunk_idx,
                "content": chunk_content.strip(),
                "token_count": len(chunk_content.split())
            })
            chunk_idx += 1
            start = end - overlap if end - overlap > start else end

        return chunks

document_service = DocumentService()
