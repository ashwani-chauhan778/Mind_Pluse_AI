from pymongo import MongoClient
from config.settings import settings
import logging

logger = logging.getLogger(__name__)

client = None
db = None


def connect_to_mongodb():

    global client, db

    if not settings.MONGODB_URI:
        raise RuntimeError("MONGODB_URI is not configured")

    try:

        client = MongoClient(
            settings.MONGODB_URI,
            serverSelectionTimeoutMS=5000,
            maxPoolSize=50,
            minPoolSize=0
        )

        client.admin.command("ping")

        db = client[settings.DATABASE_NAME]

        logger.info("MongoDB connected successfully")

        print("MongoDB connected successfully")
        print(f"Database: {settings.DATABASE_NAME}")

    except Exception:

        if client is not None:
            client.close()

        client = None
        db = None

        logger.error("MongoDB connection failed")

        raise RuntimeError("Unable to connect to MongoDB") from None


def close_mongodb_connection():

    global client, db

    if client is not None:

        client.close()

        client = None
        db = None

        print("MongoDB connection closed")


def get_database():

    if db is None:
        raise RuntimeError("Database is not connected")

    return db


def check_database_health():

    if client is None:
        return False

    try:

        client.admin.command("ping")

        return True

    except Exception:

        return False