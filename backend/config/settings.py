import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")


class Settings:

    APP_NAME = os.getenv("APP_NAME", "MindPulse AI")

    APP_VERSION = os.getenv("APP_VERSION", "1.0.0")

    APP_ENV = os.getenv("APP_ENV", "development")

    MONGODB_URI = os.getenv("MONGODB_URI")

    DATABASE_NAME = os.getenv("DATABASE_NAME", "mindpulse_ai")


settings = Settings()