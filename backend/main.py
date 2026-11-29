from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Initialize FastAPI
app = FastAPI(
    title="MindPulse AI",
    description="AI-Based Emotion Recognition and Mental Wellness Monitoring System",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to MindPulse AI",
        "status": "Backend Running Successfully"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "MindPulse AI"
    }

@app.get("/api/features")
def get_features():
    return {
        "features": [
            "Facial Emotion Recognition",
            "Text Emotion Analysis",
            "Voice Emotion Analysis",
            "Mood Tracking",
            "AI Wellness Assistant",
            "Mental Wellness Analytics"
        ]
    }