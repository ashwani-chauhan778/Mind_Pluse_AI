import logging

from pymongo import MongoClient
from config.settings import settings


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
            serverSelectionTimeoutMS=30000,
            connectTimeoutMS=20000,
            maxPoolSize=50,
            minPoolSize=0
        )

        print("Checking MongoDB connectivity...")

        client.admin.command("ping")

        print("MongoDB ping successful")

        db = client[settings.DATABASE_NAME]

        print("Database selected successfully")

        # Create unique email index

        print("Creating unique email index...")

        db["users"].create_index(
            "email",
            unique=True,
            name="unique_user_email"
        )

        print("Unique email index created successfully")

        logger.info("MongoDB connected successfully")

        print("MongoDB connected successfully")
        print(f"Database: {settings.DATABASE_NAME}")

    except Exception as e:

        if client is not None:
            client.close()

        client = None
        db = None

        logger.error(
            "MongoDB operation failed: %s",
            type(e).__name__
        )

        raise RuntimeError(
            f"MongoDB operation failed: {type(e).__name__}"
        ) from None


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