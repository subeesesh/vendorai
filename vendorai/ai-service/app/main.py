import logging
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.services.ai_pipeline import generate_ai_assistant_response

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="VendorAI Engine",
    description="Multilingual AI pipeline for virtual business assistants",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/ai/chat")
async def chat_interaction(
    message: str = Form(...),
    vendor_id: str = Form(...),
    customer_id: str = Form("customer-default")
):
    try:
        response = generate_ai_assistant_response(vendor_id, customer_id, message)
        return response
    except Exception as e:
        logger.error(f"Error processing AI query: {e}")
        raise HTTPException(status_code=500, detail="Error executing AI completion.")

@app.post("/ai/speech-to-text")
async def speech_to_text(
    audio: UploadFile = File(...),
    vendor_id: str = Form(...)
):
    # Simulate Whisper transcription output for MVP
    logger.info(f"Simulating Whisper transcription for file: {audio.filename}")
    return {
        "text": "Ponni rice rate enna?",
        "confidence": 0.98
    }

@app.post("/ai/text-to-speech")
async def text_to_speech(
    text: str = Form(...),
    language: str = Form("en")
):
    # Simulate TTS payload
    logger.info(f"Synthesizing speech for: '{text}' in lang: {language}")
    return {
        "audio_url": "http://localhost:8001/static/sample.mp3",
        "format": "mp3",
        "length_seconds": 3.5
    }

@app.get("/")
def health_check():
    return {"status": "healthy", "service": "VendorAI Engine"}
