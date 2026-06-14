import os
import json
import logging
from typing import Dict, Any, List

logger = logging.getLogger(__name__)

# Mock vector database in-memory fallback
VIRTUAL_FAISS_DATABASE: Dict[str, List[Dict[str, str]]] = {
    "vendor-1": [
        {"text": "Chennai Fresh Mart is open from 9 AM to 9 PM daily.", "doc": "hours.txt"},
        {"text": "Ponni Rice costs 340 Rupees for a 5kg bag.", "doc": "catalog.csv"},
        {"text": "Free home delivery is available for orders above 500 Rupees.", "doc": "policy.txt"}
    ]
}

def detect_language(text: str) -> str:
    """Classify user text language (English, Tamil, Hindi)."""
    text_lower = text.lower()
    # Basic unicode range / keyword heuristics
    if any(char in text for char in ["அ", "ஆ", "இ", "ஈ", "உ", "ஊ"]):
        return "Tamil"
    # Basic Tamil keywords in Tanglish transliteration
    if any(word in text_lower for word in ["varuma", "iruka", "aachu", "pannunga", "agala"]):
        return "Tamil"
    # Hindi keywords
    if any(word in text_lower for word in ["kya", "hai", "kitna", "chahiye", "kab"]):
        return "Hindi"
    return "English"

def detect_intent(text: str) -> str:
    """Map natural query to intent category."""
    text_lower = text.lower()
    if any(word in text_lower for word in ["price", "cost", "rupees", "kitna", "vilai", "விலை"]):
        return "Pricing Question"
    if any(word in text_lower for word in ["buy", "order", "purchase", "vanganum", "kharidna"]):
        return "Order Placement"
    if any(word in text_lower for word in ["book", "appointment", "schedule", "neram"]):
        return "Booking Request"
    if any(word in text_lower for word in ["open", "close", "time", "hours", "eppa"]):
        return "Store Information"
    return "FAQ"

def query_rag_context(vendor_id: str, query: str) -> str:
    """Retrieve semantically matched document chunk from vendor specific index."""
    chunks = VIRTUAL_FAISS_DATABASE.get(vendor_id, [])
    if not chunks:
        return ""
    
    # Simple semantic overlap simulation for MVP
    query_words = set(query.lower().split())
    best_chunk = chunks[0]["text"]
    max_overlap = 0

    for chunk in chunks:
        overlap = len(query_words.intersection(set(chunk["text"].lower().split())))
        if overlap > max_overlap:
            max_overlap = overlap
            best_chunk = chunk["text"]

    return best_chunk

def generate_ai_assistant_response(vendor_id: str, customer_id: str, message: str) -> Dict[str, Any]:
    """
    Main pipeline combining Language, Intent, RAG context, and LLM to build response structures.
    """
    lang = detect_language(message)
    intent = detect_intent(message)
    context = query_rag_context(vendor_id, message)

    # Simulated LLM output based on context & lang
    if lang == "Tamil":
        reply = f"வணக்கம்! I detected your inquiry as '{intent}'. Context: '{context}'"
    elif lang == "Hindi":
        reply = f"नमस्ते! I detected your inquiry as '{intent}'. Context: '{context}'"
    else:
        reply = f"Hello! I detected your inquiry as '{intent}'. Context retrieved: '{context}'"

    return {
        "reply": reply,
        "language": lang,
        "intent": intent,
        "context_used": context,
        "session_details": {
            "vendor_id": vendor_id,
            "customer_id": customer_id
        }
    }
