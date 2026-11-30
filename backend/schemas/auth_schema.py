from datetime import datetime

from pydantic import (
    BaseModel,
    EmailStr,
    Field,
    field_validator
)


class RegisterRequest(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128
    )

    @field_validator("name", mode="before")
    @classmethod
    def validate_name(cls, value):

        if isinstance(value, str):
            return value.strip()

        return value

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value):

        return value.strip().lower()


class LoginRequest(BaseModel):

    email: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128
    )


class UserResponse(BaseModel):

    id: str

    name: str

    email: EmailStr

    role: str

    is_active: bool

    created_at: datetime


class RegisterResponse(BaseModel):

    message: str

    user: UserResponse


class TokenResponse(BaseModel):

    access_token: str

    token_type: str = "bearer"

    user: UserResponse