import logging
from typing import Optional
from app.services.gemini_service import gemini_service

logger = logging.getLogger(__name__)

LANGUAGE_NAMES = {
    "en": "English",
    "kn": "Kannada (ಕನ್ನಡ)",
    "hi": "Hindi (हिंदी)",
    "te": "Telugu (తెలుగు)",
    "ta": "Tamil (தமிழ்)",
    "ml": "Malayalam (മലയാളം)"
}

class TranslationService:
    """Multilingual Translation & Response Localization Engine for ResearchGap AI."""

    async def translate_text(
        self,
        text: str,
        target_lang: str,
        source_lang: Optional[str] = "en"
    ) -> str:
        if target_lang == "en" and source_lang == "en":
            return text

        target_lang_name = LANGUAGE_NAMES.get(target_lang, "English")

        prompt = f"""
Translate the following academic/technical text into {target_lang_name}.
Preserve technical terms, model names, and paper citations appropriately while ensuring fluent natural expression in {target_lang_name}.

Text to translate:
{text}
"""
        return await gemini_service.generate_text(prompt, system_instruction=f"You are a professional multilingual translator for scientific literature in {target_lang_name}.")

    def get_system_language_instruction(self, lang_code: str) -> str:
        lang_name = LANGUAGE_NAMES.get(lang_code, "English")
        if lang_code == "en":
            return "Respond clearly in English using professional academic language."
        else:
            return f"Respond fluently in {lang_name}. Keep key technical/scientific terms in standard English in parentheses where helpful for academic clarity."

translation_service = TranslationService()
