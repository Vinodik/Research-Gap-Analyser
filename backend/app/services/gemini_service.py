import json
import logging
import re
import warnings
from typing import AsyncGenerator, Dict, Any, List, Optional
from app.config import settings

# Suppress library deprecation warnings
warnings.filterwarnings("ignore", category=FutureWarning)
warnings.filterwarnings("ignore", category=UserWarning)

logger = logging.getLogger(__name__)

GEMINI_AVAILABLE = False
USE_NEW_SDK = False

try:
    from google import genai
    from google.genai import types
    GEMINI_AVAILABLE = True
    USE_NEW_SDK = True
except ImportError:
    try:
        import google.generativeai as genai
        GEMINI_AVAILABLE = True
        USE_NEW_SDK = False
    except ImportError:
        GEMINI_AVAILABLE = False

FALLBACK_MODELS = ["gemini-3.8-flash", "gemini-flash-latest", "gemini-flash-lite-latest", "gemini-2.5-flash-lite"]

class GeminiService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL or "gemini-3.8-flash"
        self.client = None
        self.is_configured = False

        if self.api_key and GEMINI_AVAILABLE:
            self._init_client()

    def _init_client(self):
        if not settings.GEMINI_API_KEY:
            return
        self.api_key = settings.GEMINI_API_KEY
        try:
            if USE_NEW_SDK:
                from google import genai
                self.client = genai.Client(api_key=self.api_key)
                self.is_configured = True
            else:
                import google.generativeai as genai_legacy
                genai_legacy.configure(api_key=self.api_key)
                self.is_configured = True
        except Exception as e:
            logger.error(f"Failed to configure Gemini API: {e}")

    async def generate_response_stream(
        self,
        messages: List[Dict[str, str]],
        system_instruction: Optional[str] = None
    ) -> AsyncGenerator[str, None]:
        """Stream chat responses chunk by chunk with automatic fallback models."""
        if not self.is_configured:
            self._init_client()

        if not self.is_configured:
            yield "AI service is running in offline mode because GEMINI_API_KEY is not configured."
            return

        latest_prompt = messages[-1]["content"] if messages else ""
        candidate_models = [self.model_name] + [m for m in FALLBACK_MODELS if m != self.model_name]

        success = False
        last_err = None

        for model_candidate in candidate_models:
            try:
                if USE_NEW_SDK and self.client:
                    from google.genai import types
                    config = types.GenerateContentConfig()
                    if system_instruction:
                        config.system_instruction = system_instruction

                    contents = []
                    for msg in messages[:-1]:
                        role = "user" if msg["role"] == "user" else "model"
                        contents.append(types.Content(role=role, parts=[types.Part.from_text(text=msg["content"])]))
                    contents.append(types.Content(role="user", parts=[types.Part.from_text(text=latest_prompt)]))

                    response = self.client.models.generate_content_stream(
                        model=model_candidate,
                        contents=contents,
                        config=config
                    )
                    for chunk in response:
                        if chunk.text:
                            yield chunk.text
                    success = True
                    break
                else:
                    import google.generativeai as genai_legacy
                    model = genai_legacy.GenerativeModel(
                        model_name=model_candidate,
                        system_instruction=system_instruction
                    )
                    history = []
                    for msg in messages[:-1]:
                        role = "user" if msg["role"] == "user" else "model"
                        history.append({"role": role, "parts": [msg["content"]]})

                    chat = model.start_chat(history=history)
                    response = chat.send_message(latest_prompt, stream=True)
                    for chunk in response:
                        if chunk.text:
                            yield chunk.text
                    success = True
                    break

            except Exception as e:
                last_err = e
                logger.warning(f"Model {model_candidate} failed with error: {e}. Trying fallback...")
                continue

        if not success:
            logger.error(f"All Gemini model candidates failed: {last_err}")
            yield f"\n[AI Service Error: {str(last_err)}. Please check your GEMINI_API_KEY and model configuration.]"

    async def generate_text(
        self,
        prompt: str,
        system_instruction: Optional[str] = None
    ) -> str:
        """Non-streaming text generation with fallback."""
        if not self.is_configured:
            self._init_client()

        if not self.is_configured:
            return "Gemini API key is missing. Please set GEMINI_API_KEY in backend .env file."

        candidate_models = [self.model_name] + [m for m in FALLBACK_MODELS if m != self.model_name]

        for model_candidate in candidate_models:
            try:
                if USE_NEW_SDK and self.client:
                    from google.genai import types
                    config = types.GenerateContentConfig()
                    if system_instruction:
                        config.system_instruction = system_instruction

                    response = self.client.models.generate_content(
                        model=model_candidate,
                        contents=prompt,
                        config=config
                    )
                    if response and response.text:
                        return response.text
                else:
                    import google.generativeai as genai_legacy
                    model = genai_legacy.GenerativeModel(
                        model_name=model_candidate,
                        system_instruction=system_instruction
                    )
                    res = model.generate_content(prompt)
                    if res and res.text:
                        return res.text
            except Exception as e:
                logger.warning(f"Model {model_candidate} failed: {e}")
                continue

        return "Error communicating with Gemini AI across all fallback models."

    async def generate_json(
        self,
        prompt: str,
        system_instruction: Optional[str] = None
    ) -> Dict[str, Any]:
        """Generate structured JSON response safely."""
        json_instruction = (system_instruction or "") + "\nIMPORTANT: You MUST respond ONLY with a valid JSON object. Do not include markdown code block syntax (like ```json) or any conversational text before/after."
        raw_text = await self.generate_text(prompt, system_instruction=json_instruction)

        clean_text = raw_text.strip()
        if clean_text.startswith("```"):
            clean_text = re.sub(r"^```(?:json)?\s*", "", clean_text)
            clean_text = re.sub(r"\s*```$", "", clean_text)

        try:
            return json.loads(clean_text)
        except json.JSONDecodeError:
            match = re.search(r"(\{.*\}|\[.*\])", clean_text, re.DOTALL)
            if match:
                try:
                    return json.loads(match.group(1))
                except Exception:
                    pass
            logger.warning(f"Failed to parse Gemini response as JSON: {clean_text[:200]}")
            return {"raw_output": raw_text, "error": "JSON_PARSE_FAILED"}

    async def analyze_multimodal(
        self,
        image_bytes: bytes,
        mime_type: str,
        prompt: str
    ) -> str:
        """Process image/vision inputs (e.g. diagrams, charts)."""
        if not self.is_configured:
            self._init_client()

        if not self.is_configured:
            return "Multimodal vision analysis unavailable without GEMINI_API_KEY."

        candidate_models = [self.model_name] + [m for m in FALLBACK_MODELS if m != self.model_name]

        for model_candidate in candidate_models:
            try:
                if USE_NEW_SDK and self.client:
                    from google.genai import types
                    part = types.Part.from_bytes(data=image_bytes, mime_type=mime_type)
                    response = self.client.models.generate_content(
                        model=model_candidate,
                        contents=[part, prompt]
                    )
                    if response and response.text:
                        return response.text
                else:
                    import google.generativeai as genai_legacy
                    model = genai_legacy.GenerativeModel(model_name=model_candidate)
                    image_part = {"mime_type": mime_type, "data": image_bytes}
                    res = model.generate_content([image_part, prompt])
                    if res and res.text:
                        return res.text
            except Exception as e:
                logger.warning(f"Multimodal with {model_candidate} failed: {e}")
                continue

        return "Failed to analyze image across all fallback models."

gemini_service = GeminiService()
