from fastapi import HTTPException, status

from pymongo.errors import DuplicateKeyError

from config.database import get_database

from models.user import (
    create_user_document,
    serialize_user
)

from schemas.auth_schema import (
    RegisterRequest,
    LoginRequest
)

from utils.password import (
    hash_password,
    verify_password
)

from utils.jwt_handler import create_access_token


# Used to reduce timing differences when a user does not exist
DUMMY_PASSWORD_HASH = hash_password(
    "dummy-password-not-used-for-login"
)


def register_user(data: RegisterRequest):

    db = get_database()

    users = db["users"]

    email = data.email.strip().lower()

    existing_user = users.find_one({
        "email": email
    })

    if existing_user:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered"
        )

    hashed_password = hash_password(
        data.password
    )

    user_document = create_user_document(
        name=data.name,
        email=email,
        hashed_password=hashed_password
    )

    try:

        result = users.insert_one(user_document)

    except DuplicateKeyError:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered"
        )

    user_document["_id"] = result.inserted_id

    return {
        "message": "User registered successfully",
        "user": serialize_user(user_document)
    }


def login_user(data: LoginRequest):

    db = get_database()

    users = db["users"]

    email = data.email.strip().lower()

    user = users.find_one({
        "email": email
    })

    stored_hash = (
        user["password"]
        if user
        else DUMMY_PASSWORD_HASH
    )

    password_valid = verify_password(
        data.password,
        stored_hash
    )

    if not user or not password_valid:

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )

    if not user["is_active"]:

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is inactive"
        )

    access_token = create_access_token(
        str(user["_id"])
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": serialize_user(user)
    }