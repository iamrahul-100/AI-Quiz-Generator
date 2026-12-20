from fastapi import APIRouter, HTTPException
from pydantic import EmailStr

from storage import users, quiz_history, save_history


router = APIRouter()


# =========================================================
# GET QUIZ HISTORY
# =========================================================

@router.get("/quiz-history/{email}")
def get_quiz_history(
    email: EmailStr
):

    email = str(email).lower().strip()


    if email not in users:

        raise HTTPException(
            status_code=404,
            detail="User not found."
        )


    history = quiz_history.get(
        email,
        []
    )


    history_summary = []


    for quiz in history:

        history_summary.append({

            "id":
            quiz.get("id"),

            "title":
            quiz.get(
                "title",
                "AI Generated Quiz"
            ),

            "created_at":
            quiz.get(
                "created_at",
                ""
            ),

            "question_count":
            len(
                quiz.get(
                    "questions",
                    []
                )
            ),

            "difficulty":
            quiz.get(
                "difficulty",
                "medium"
            ),

            "score":
            quiz.get(
                "score"
            ),

            "total":
            quiz.get(
                "total"
            ),

            "percentage":
            quiz.get(
                "percentage"
            )
        })


    return {

        "history":
        history_summary
    }


# =========================================================
# OPEN / VIEW ONE QUIZ FROM HISTORY
# =========================================================

@router.get(
    "/quiz-history/{email}/{quiz_id}"
)
def get_single_quiz(

    email: EmailStr,

    quiz_id: str
):

    email = str(email).lower().strip()


    if email not in users:

        raise HTTPException(
            status_code=404,
            detail="User not found."
        )


    history = quiz_history.get(
        email,
        []
    )


    for quiz in history:

        if quiz.get("id") == quiz_id:

            return {

                "id":
                quiz.get("id"),

                "title":
                quiz.get(
                    "title",
                    "AI Generated Quiz"
                ),

                "created_at":
                quiz.get(
                    "created_at",
                    ""
                ),

                "questions":
                quiz.get(
                    "questions",
                    []
                ),

                "answers":
                quiz.get(
                    "answers",
                    []
                ),

                "score":
                quiz.get(
                    "score"
                ),

                "total":
                quiz.get(
                    "total"
                ),

                "percentage":
                quiz.get(
                    "percentage"
                ),

                "difficulty":
                quiz.get(
                    "difficulty",
                    "medium"
                )
            }


    raise HTTPException(
        status_code=404,
        detail="Quiz not found."
    )


# =========================================================
# DELETE ONE QUIZ FROM HISTORY
# =========================================================

@router.delete(
    "/quiz-history/{email}/{quiz_id}"
)
def delete_quiz_history(

    email: EmailStr,

    quiz_id: str
):

    email = str(email).lower().strip()


    if email not in users:

        raise HTTPException(
            status_code=404,
            detail="User not found."
        )


    history = quiz_history.get(
        email,
        []
    )


    old_length = len(history)


    # -----------------------------------------------------
    # REMOVE SELECTED QUIZ
    # -----------------------------------------------------

    quiz_history[email] = [

        quiz

        for quiz in history

        if quiz.get("id") != quiz_id
    ]


    # -----------------------------------------------------
    # QUIZ NOT FOUND
    # -----------------------------------------------------

    if len(quiz_history[email]) == old_length:

        raise HTTPException(
            status_code=404,
            detail="Quiz not found."
        )


    save_history(
        quiz_history
    )


    return {

        "message":
        "Quiz deleted successfully",

        "quiz_id":
        quiz_id
    }


# =========================================================
# DELETE ALL QUIZ HISTORY
# =========================================================

@router.delete(
    "/quiz-history/{email}"
)
def delete_all_quiz_history(
    email: EmailStr
):

    email = str(email).lower().strip()


    if email not in users:

        raise HTTPException(
            status_code=404,
            detail="User not found."
        )


    quiz_history[email] = []


    save_history(
        quiz_history
    )


    return {

        "message":
        "All quiz history deleted successfully"
    }
