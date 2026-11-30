from fastapi import (
    Depends,
    HTTPException,
    status
)

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from bson import ObjectId

from config.database import get_database

from utils.jwt_handler import decode_access_token

from models.user import serialize_user


security = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    unauthorized_exception = HTTPException(

        status_code=status.HTTP_401_UNAUTHORIZED,

        detail="Invalid or expired authentication token",

        headers={
            "WWW-Authenticate": "Bearer"
        }

    )

    if credentials is None:

        raise unauthorized_exception

    token = credentials.credentials

    payload = decode_access_token(token)

    if payload is None:

        raise unauthorized_exception

    user_id = payload.get("sub")

    if not isinstance(user_id, str):

        raise unauthorized_exception

    if not ObjectId.is_valid(user_id):

        raise unauthorized_exception

    db = get_database()

    user = db["users"].find_one({
        "_id": ObjectId(user_id)
    })

    if user is None:

        raise unauthorized_exception

    if not user["is_active"]:

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is inactive"
        )

    return serialize_user(user)