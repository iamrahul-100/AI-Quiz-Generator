import hashlib
import smtplib

from email.mime.text import MIMEText

from config import EMAIL_ADDRESS, EMAIL_APP_PASSWORD


# =========================================================
# OTP IN-MEMORY STORE
# =========================================================

otp_store = {}


# =========================================================
# PASSWORD HASHING
# =========================================================

def hash_password(password: str):

    return hashlib.sha256(
        password.encode()
    ).hexdigest()


# =========================================================
# SEND OTP EMAIL
# =========================================================

def send_otp_email(
    receiver_email: str,
    otp: str
):

    if not EMAIL_ADDRESS or not EMAIL_APP_PASSWORD:

        raise RuntimeError(
            "EMAIL_ADDRESS or EMAIL_APP_PASSWORD is missing in .env"
        )

    subject = "Your AI Quiz Generator OTP"

    body = (
        f"Your OTP code is: {otp}\n\n"
        "This code will expire in 5 minutes.\n\n"
        "AI Quiz Generator"
    )

    msg = MIMEText(body)

    msg["Subject"] = subject
    msg["From"] = EMAIL_ADDRESS
    msg["To"] = receiver_email

    with smtplib.SMTP_SSL(
        "smtp.gmail.com",
        465
    ) as server:

        server.login(
            EMAIL_ADDRESS,
            EMAIL_APP_PASSWORD
        )

        server.sendmail(
            EMAIL_ADDRESS,
            receiver_email,
            msg.as_string()
        )
