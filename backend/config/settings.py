import os
from pathlib import Path
from dotenv import load_dotenv


BASE_DIR = Path(__file__).resolve().parent.parent

ENV_PATH = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_PATH)


class Settings:

    # Application Configuration

    APP_NAME = os.getenv("APP_NAME", "MindPulse AI")

    APP_VERSION = os.getenv("APP_VERSION", "1.0.0")

    APP_ENV = os.getenv("APP_ENV", "development")


    # Database Configuration

    MONGODB_URI = os.getenv("MONGODB_URI")

    DATABASE_NAME = os.getenv(
        "DATABASE_NAME",
        "mindpulse_ai"
    )


    # JWT Configuration

    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

    JWT_ALGORITHM = os.getenv(
        "JWT_ALGORITHM",
        "HS256"
    )

    ACCESS_TOKEN_EXPIRE_MINUTES = int(
        os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
    )


settings = Settings()