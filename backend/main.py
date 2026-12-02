from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from routes.auth_routes import router as auth_router
from routes.face_routes import router as face_router

from starlette.concurrency import run_in_threadpool

from config.settings import settings

from config.database import (
    connect_to_mongodb,
    close_mongodb_connection,
    check_database_health
)


# Application Lifecycle

@asynccontextmanager
async def lifespan(app: FastAPI):

    print("Starting MindPulse AI Backend...")

    await run_in_threadpool(connect_to_mongodb)

    try:

        yield

    finally:

        await run_in_threadpool(close_mongodb_connection)

        print("MindPulse AI Backend Stopped")


# FastAPI Application

app = FastAPI(

    title=settings.APP_NAME,

    description=(
        "AI-Based Emotion Recognition "
        "and Mental Wellness Monitoring System"
    ),

    version=settings.APP_VERSION,

    lifespan=lifespan

)


# CORS Configuration

app.add_middleware(

    CORSMiddleware,

    allow_origins=["http://localhost:5173"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)
app.include_router(auth_router)
app.include_router(face_router)


# Home Endpoint

@app.get("/")
def home():

    return {

        "message": "Welcome to MindPulse AI",

        "status": "Backend Running Successfully"

    }


# Application Health Check

@app.get("/health")
def health_check():

    return {

        "status": "healthy",

        "application": settings.APP_NAME,

        "version": settings.APP_VERSION

    }


# Database Health Check

@app.get("/health/database")
def database_health():

    is_connected = check_database_health()

    if not is_connected:

        return JSONResponse(

            status_code=503,

            content={
                "status": "unhealthy",
                "database": "MongoDB",
                "connected": False
            }

        )

    return {

        "status": "healthy",

        "database": "MongoDB",

        "connected": True

    }


# Application Features

@app.get("/api/features")
def get_features():

    return {

        "features": [

            "Facial Expression Analysis",

            "Text Emotion Analysis",

            "Voice Emotion Analysis",

            "Mood Tracking",

            "AI Wellness Assistant",

            "Mental Wellness Analytics"

        ]

    }