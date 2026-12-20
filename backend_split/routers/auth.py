import random

from datetime import datetime, timedelta

from fastapi import APIRouter, HTTPException

from models import (
    EmailRequest,
    OtpVerifyRequest,
    SignupRequest,
    LoginRequest,
)
from storage import users, save_users
from auth_utils import hash_password, send_otp_email, otp_store


router = APIRouter()


# =========================================================
# CHECK EMAIL
# =========================================================

@router.post("/check-email")
def check_email(
    request: EmailRequest
):

    email = request.email.lower().strip()

    if email in users:

        return {
            "exists": True,
            "message": "Email is registered"
        }

    return {
        "exists": False,
        "message": "Email is not registered"
    }


# =========================================================
# SIGN UP
# =========================================================

@router.post("/signup")
def signup(
    request: SignupRequest
):

    email = request.email.lower().strip()

    name = request.name.strip()

    password = request.password


    # -----------------------------------------------------
    # CHECK EMAIL
    # -----------------------------------------------------

    if email in users:

        raise HTTPException(
            status_code=400,
            detail=(
                "This email is already registered. "
                "Please sign in."
            )
        )


    # -----------------------------------------------------
    # PASSWORD VALIDATION
    # -----------------------------------------------------

    if len(password) < 6:

        raise HTTPException(
            status_code=400,
            detail="Password must be at least 6 characters."
        )


    # -----------------------------------------------------
    # NAME VALIDATION
    # -----------------------------------------------------

    if not name:

        raise HTTPException(
            status_code=400,
            detail="Please enter your name."
        )


    # -----------------------------------------------------
    # SAVE USER
    # -----------------------------------------------------

    users[email] = {

        "name": name,

        "password":
        hash_password(password),

        "created_at":
        datetime.now().isoformat()
    }


    save_users(users)


    return {

        "message":
        "Account created successfully",

        "name":
        name,

        "email":
        email
    }


# =========================================================
# NORMAL LOGIN
# =========================================================

@router.post("/login")
def login(
    request: LoginRequest
):

    email = request.email.lower().strip()

    password = request.password


    # -----------------------------------------------------
    # EMAIL DOES NOT EXIST
    # -----------------------------------------------------

    if email not in users:

        raise HTTPException(
            status_code=404,
            detail=(
                "This email is not registered. "
                "Please sign up first."
            )
        )


    user = users[email]


    # -----------------------------------------------------
    # WRONG PASSWORD
    # -----------------------------------------------------

    if user["password"] != hash_password(password):

        raise HTTPException(
            status_code=401,
            detail="Incorrect password. Please try again."
        )


    return {

        "message":
        "Login successful",

        "email":
        email,

        "name":
        user["name"]
    }


# =========================================================
# SEND OTP
# =========================================================

@router.post("/send-otp")
def send_otp(
    request: EmailRequest
):

    email = request.email.lower().strip()


    # -----------------------------------------------------
    # EXISTING USER
    # -----------------------------------------------------

    if email in users:

        raise HTTPException(
            status_code=400,
            detail=(
                "This email is already registered. "
                "Please sign in with your password."
            )
        )


    # -----------------------------------------------------
    # GENERATE OTP
    # -----------------------------------------------------

    otp = str(
        random.randint(
            100000,
            999999
        )
    )


    expiry = (
        datetime.now()
        + timedelta(minutes=5)
    )


    otp_store[email] = {

        "otp":
        otp,

        "expiry":
        expiry
    }


    # -----------------------------------------------------
    # SEND EMAIL
    # -----------------------------------------------------

    try:

        send_otp_email(
            email,
            otp
        )

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=(
                f"Failed to send email: {str(e)}"
            )
        )


    return {

        "message":
        "OTP sent successfully"
    }


# =========================================================
# VERIFY OTP
# =========================================================

@router.post("/verify-otp")
def verify_otp(
    request: OtpVerifyRequest
):

    email = request.email.lower().strip()

    record = otp_store.get(email)


    # -----------------------------------------------------
    # OTP NOT FOUND
    # -----------------------------------------------------

    if not record:

        raise HTTPException(
            status_code=400,
            detail=(
                "No OTP found for this email. "
                "Please request a new OTP."
            )
        )


    # -----------------------------------------------------
    # OTP EXPIRED
    # -----------------------------------------------------

    if datetime.now() > record["expiry"]:

        del otp_store[email]

        raise HTTPException(
            status_code=400,
            detail="OTP expired. Please request a new one."
        )


    # -----------------------------------------------------
    # WRONG OTP
    # -----------------------------------------------------

    if request.otp != record["otp"]:

        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid OTP. "
                "Please check your email and try again."
            )
        )


    # -----------------------------------------------------
    # OTP VERIFIED
    # -----------------------------------------------------

    del otp_store[email]


    return {

        "message":
        "OTP verified successfully"
    }
