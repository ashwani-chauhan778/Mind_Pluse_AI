from fastapi import (
    APIRouter,
    Depends,
    status
)

from schemas.auth_schema import (
    RegisterRequest,
    LoginRequest,
    RegisterResponse,
    TokenResponse,
    UserResponse
)

from services.auth_service import (
    register_user,
    login_user
)

from middleware.auth_middleware import (
    get_current_user
)


router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    response_model=RegisterResponse,
    status_code=status.HTTP_201_CREATED
)
def register(data: RegisterRequest):

    return register_user(data)


@router.post(
    "/login",
    response_model=TokenResponse
)
def login(data: LoginRequest):

    return login_user(data)


@router.get(
    "/me",
    response_model=UserResponse
)
def get_profile(
    current_user: dict = Depends(get_current_user)
):

    return current_user