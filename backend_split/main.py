from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import auth, quiz, quiz_history


# =========================================================
# FASTAPI APP
# =========================================================

app = FastAPI(
    title="AI Quiz Generator API",
    description="Backend for AI Quiz Generator",
    version="2.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# ROUTERS
# =========================================================

app.include_router(auth.router)
app.include_router(quiz.router)
app.include_router(quiz_history.router)


# =========================================================
# ROOT
# =========================================================

@app.get("/")
def read_root():

    return {
        "message":
        "AI Quiz Generator backend is running!"
    }
