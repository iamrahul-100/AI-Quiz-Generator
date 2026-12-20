import os

from groq import Groq
from dotenv import load_dotenv


load_dotenv()


# =========================================================
# ENVIRONMENT VARIABLES
# =========================================================

EMAIL_ADDRESS = os.getenv("EMAIL_ADDRESS")
EMAIL_APP_PASSWORD = os.getenv("EMAIL_APP_PASSWORD")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise RuntimeError("GROQ_API_KEY is missing from .env file")

groq_client = Groq(api_key=GROQ_API_KEY)


# =========================================================
# FILE STORAGE
# =========================================================

USERS_FILE = "users.json"
HISTORY_FILE = "quiz_history.json"


# =========================================================
# QUIZ SETTINGS
# =========================================================

ALLOWED_QUESTION_COUNTS = [
    10,
    15,
    20,
    25,
    30
]

ALLOWED_DIFFICULTIES = [
    "easy",
    "medium",
    "hard"
]

MAX_PDF_SIZE = 20 * 1024 * 1024
