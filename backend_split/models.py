from pydantic import BaseModel, EmailStr


# =========================================================
# REQUEST MODELS
# =========================================================

class EmailRequest(BaseModel):

    email: EmailStr


class OtpVerifyRequest(BaseModel):

    email: EmailStr
    otp: str


class SignupRequest(BaseModel):

    email: EmailStr
    password: str
    name: str


class LoginRequest(BaseModel):

    email: EmailStr
    password: str
