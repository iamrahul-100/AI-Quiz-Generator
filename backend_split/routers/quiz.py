import uuid

from datetime import datetime

from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import EmailStr

from config import ALLOWED_QUESTION_COUNTS, ALLOWED_DIFFICULTIES, MAX_PDF_SIZE
from storage import users
from quiz_engine import extract_text_from_pdf, generate_quiz_from_text


router = APIRouter()


# =========================================================
# GENERATE QUIZ
# =========================================================

@router.post("/generate-quiz")
async def generate_quiz(

    email: EmailStr,

    num_questions: int = 10,

    difficulty: str = "medium",

    file: UploadFile = File(...)
):

    email = str(email).lower().strip()


    # =====================================================
    # CHECK USER
    # =====================================================

    if email not in users:

        raise HTTPException(
            status_code=404,
            detail="User not found. Please login first."
        )


    # =====================================================
    # VALIDATE QUESTION COUNT
    # =====================================================

    if num_questions not in ALLOWED_QUESTION_COUNTS:

        raise HTTPException(
            status_code=400,
            detail=(
                "Please select 10, 15, 20, 25, or 30 questions."
            )
        )


    # =====================================================
    # VALIDATE DIFFICULTY
    # =====================================================

    difficulty = difficulty.lower().strip()


    if difficulty not in ALLOWED_DIFFICULTIES:

        raise HTTPException(
            status_code=400,
            detail=(
                "Difficulty must be Easy, Medium, or Hard."
            )
        )


    # =====================================================
    # CHECK PDF TYPE
    # =====================================================

    is_pdf = (

        file.content_type == "application/pdf"

        or (

            file.filename
            and file.filename.lower().endswith(".pdf")
        )
    )


    if not is_pdf:

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )


    # =====================================================
    # CHECK PDF SIZE
    # =====================================================

    file_content = await file.read()


    if len(file_content) > MAX_PDF_SIZE:

        raise HTTPException(
            status_code=400,
            detail="PDF size must be 20MB or less."
        )


    if len(file_content) == 0:

        raise HTTPException(
            status_code=400,
            detail="The uploaded PDF is empty."
        )


    # =====================================================
    # RESET FILE POINTER
    # =====================================================

    await file.seek(0)


    # =====================================================
    # EXTRACT PDF TEXT
    # =====================================================

    try:

        text = extract_text_from_pdf(
            file.file
        )

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=(
                f"Failed to read PDF: {str(e)}"
            )
        )


    # =====================================================
    # CHECK TEXT
    # =====================================================

    if not text.strip():

        raise HTTPException(
            status_code=400,
            detail=(
                "No readable text found in this PDF."
            )
        )


    # =====================================================
    # GENERATE QUESTIONS
    # =====================================================

    try:

        questions = generate_quiz_from_text(

            text,

            num_questions,

            difficulty
        )

    except HTTPException:

        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=(
                f"Failed to generate quiz: {str(e)}"
            )
        )


    # =====================================================
    # CREATE QUIZ ID
    # =====================================================

    quiz_id = str(
        uuid.uuid4()
    )


    # =====================================================
    # QUIZ DATA
    # =====================================================

    quiz_data = {

        "id":
        quiz_id,

        "title":
        file.filename
        if file.filename
        else "AI Generated Quiz",

        "created_at":
        datetime.now().isoformat(),

        "num_questions":
        num_questions,

        "difficulty":
        difficulty,

        "questions":
        questions
    }


    # =====================================================
    # IMPORTANT
    # =====================================================
    #
    # Quiz history is NOT saved here.
    #
    # The completed quiz should be saved after the user
    # finishes it.
    #
    # =====================================================


    return {

        "message":
        "Quiz generated successfully",

        "quiz_id":
        quiz_id,

        "title":
        quiz_data["title"],

        "num_questions":
        num_questions,

        "difficulty":
        difficulty,

        "questions":
        questions
    }
