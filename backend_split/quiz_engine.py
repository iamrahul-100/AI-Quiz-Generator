import json

import pdfplumber
from fastapi import HTTPException

from config import (
    groq_client,
    ALLOWED_QUESTION_COUNTS,
    ALLOWED_DIFFICULTIES,
)


# =========================================================
# PDF TEXT EXTRACTION
# =========================================================

def extract_text_from_pdf(file) -> str:

    text = ""

    with pdfplumber.open(file) as pdf:

        for page in pdf.pages:

            page_text = page.extract_text()

            if page_text:

                text += page_text + "\n"

    return text


# =========================================================
# AI QUIZ GENERATION
# =========================================================

def generate_quiz_from_text(
    text: str,
    num_questions: int = 10,
    difficulty: str = "medium"
):

    # -----------------------------------------------------
    # VALIDATE QUESTION COUNT
    # -----------------------------------------------------

    if num_questions not in ALLOWED_QUESTION_COUNTS:

        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid number of questions. "
                "Please select 10, 15, 20, 25, or 30."
            )
        )


    # -----------------------------------------------------
    # VALIDATE DIFFICULTY
    # -----------------------------------------------------

    difficulty = difficulty.lower().strip()

    if difficulty not in ALLOWED_DIFFICULTIES:

        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid difficulty. "
                "Please select Easy, Medium, or Hard."
            )
        )


    # -----------------------------------------------------
    # PDF TEXT LIMIT
    # -----------------------------------------------------

    max_chars = 12000

    trimmed_text = text[:max_chars]


    # -----------------------------------------------------
    # DIFFICULTY DESCRIPTION
    # -----------------------------------------------------

    difficulty_description = {

        "easy":
            "Use simple concepts, direct facts, and straightforward questions.",

        "medium":
            "Use moderate conceptual understanding, interpretation, and some reasoning.",

        "hard":
            "Use deeper conceptual understanding, comparisons, reasoning, application-based questions, and challenging concepts."
    }


    difficulty_instruction = (
        difficulty_description[difficulty]
    )


    # -----------------------------------------------------
    # AI PROMPT
    # -----------------------------------------------------

    prompt = f"""
Read the following educational text and generate exactly
{num_questions} multiple-choice questions.

Difficulty level: {difficulty.upper()}

Difficulty instructions:
{difficulty_instruction}

IMPORTANT REQUIREMENTS:

1. Generate exactly {num_questions} questions.
2. Every question must be based ONLY on the provided educational text.
3. Each question must have exactly 4 options.
4. Only ONE option must be correct.
5. The correctAnswer must exactly match one of the four options.
6. Do not repeat questions.
7. Questions should be clear and meaningful.
8. Follow the requested difficulty level.
9. Return ONLY valid JSON.
10. Do not include markdown.
11. Do not include explanations.
12. Do not include text outside the JSON array.

Return exactly this format:

[
    {{
        "question": "Question text",
        "options": [
            "Option A",
            "Option B",
            "Option C",
            "Option D"
        ],
        "correctAnswer": "Option A"
    }}
]

Educational Text:

{trimmed_text}
"""


    # -----------------------------------------------------
    # CALL GROQ
    # -----------------------------------------------------

    response = groq_client.chat.completions.create(

        model="openai/gpt-oss-120b",

        messages=[

            {
                "role": "system",
                "content": (
                    "You are an expert quiz generation assistant. "
                    "Always return valid JSON only."
                )
            },

            {
                "role": "user",
                "content": prompt
            }

        ],

        temperature=0.5
    )


    # -----------------------------------------------------
    # GET AI RESPONSE
    # -----------------------------------------------------

    raw_content = (
        response
        .choices[0]
        .message
        .content
        .strip()
    )


    # -----------------------------------------------------
    # REMOVE MARKDOWN CODE BLOCK
    # -----------------------------------------------------

    if raw_content.startswith("```"):

        lines = raw_content.splitlines()

        cleaned_lines = []

        for line in lines:

            if line.strip().startswith("```"):
                continue

            cleaned_lines.append(line)

        raw_content = "\n".join(
            cleaned_lines
        ).strip()


    # -----------------------------------------------------
    # PARSE JSON
    # -----------------------------------------------------

    try:

        questions = json.loads(
            raw_content
        )

    except json.JSONDecodeError:

        raise HTTPException(
            status_code=500,
            detail=(
                "AI response could not be parsed. "
                "Please try again."
            )
        )


    # -----------------------------------------------------
    # CHECK ARRAY
    # -----------------------------------------------------

    if not isinstance(
        questions,
        list
    ):

        raise HTTPException(
            status_code=500,
            detail="AI returned an invalid quiz format."
        )


    # -----------------------------------------------------
    # CHECK QUESTION COUNT
    # -----------------------------------------------------

    if len(questions) != num_questions:

        raise HTTPException(
            status_code=500,
            detail=(
                f"AI generated {len(questions)} questions "
                f"instead of {num_questions}. "
                "Please try again."
            )
        )


    # -----------------------------------------------------
    # VALIDATE EACH QUESTION
    # -----------------------------------------------------

    for index, question in enumerate(questions):

        question_number = index + 1


        # Check object

        if not isinstance(
            question,
            dict
        ):

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Invalid question format at "
                    f"question {question_number}."
                )
            )


        # Check question text

        if "question" not in question:

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Question {question_number} "
                    "is missing question text."
                )
            )


        # Check options

        if "options" not in question:

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Question {question_number} "
                    "is missing options."
                )
            )


        # Check correct answer

        if "correctAnswer" not in question:

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Question {question_number} "
                    "is missing correct answer."
                )
            )


        options = question["options"]


        # Exactly 4 options

        if not isinstance(
            options,
            list
        ) or len(options) != 4:

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Question {question_number} "
                    "must have exactly 4 options."
                )
            )


        # Check duplicate options

        if len(set(options)) != 4:

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Question {question_number} "
                    "contains duplicate options."
                )
            )


        # Correct answer must be one of options

        if question["correctAnswer"] not in options:

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Question {question_number} "
                    "has an invalid correct answer."
                )
            )


    return questions
