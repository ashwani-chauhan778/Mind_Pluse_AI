from datetime import datetime, timedelta, timezone

import jwt

from jwt.exceptions import InvalidTokenError

from config.settings import settings


def get_secret_key() -> str:

    secret_key = settings.JWT_SECRET_KEY

    if not secret_key or len(secret_key) < 32:

        raise RuntimeError(
            "JWT secret key is missing or too short"
        )

    return secret_key


def create_access_token(user_id: str) -> str:

    current_time = datetime.now(timezone.utc)

    expire_time = current_time + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {

        "sub": user_id,

        "iat": current_time,

        "exp": expire_time,

        "type": "access"

    }

    token = jwt.encode(

        payload,

        get_secret_key(),

        algorithm=settings.JWT_ALGORITHM

    )

    return token


def decode_access_token(token: str):

    try:

        payload = jwt.decode(

            token,

            get_secret_key(),

            algorithms=[settings.JWT_ALGORITHM],

            options={
                "require": ["sub", "iat", "exp"]
            }

        )

        if payload.get("type") != "access":

            return None

        return payload

    except InvalidTokenError:

        return None