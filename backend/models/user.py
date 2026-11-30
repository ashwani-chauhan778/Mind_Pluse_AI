from datetime import datetime, timezone


def create_user_document(
    name: str,
    email: str,
    hashed_password: str
) -> dict:

    current_time = datetime.now(timezone.utc)

    return {
        "name": name.strip(),
        "email": email.strip().lower(),
        "password": hashed_password,
        "role": "user",
        "is_active": True,
        "created_at": current_time,
        "updated_at": current_time
    }


def serialize_user(user: dict) -> dict:

    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "is_active": user["is_active"],
        "created_at": user["created_at"]
    }