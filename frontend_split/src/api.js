import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

// =====================================================
// SEND OTP
// =====================================================

export const sendOtp = async (email) => {
  const response = await axios.post(
    `${API_BASE_URL}/send-otp`,
    {
      email,
    }
  );

  return response.data;
};

// =====================================================
// VERIFY OTP
// =====================================================

export const verifyOtp = async (email, otp) => {
  const response = await axios.post(
    `${API_BASE_URL}/verify-otp`,
    {
      email,
      otp,
    }
  );

  return response.data;
};

// =====================================================
// GENERATE QUIZ
// =====================================================
// Sends:
// 1. PDF file
// 2. Number of questions
// 3. Difficulty
// 4. User email
//
// Allowed questions:
// 10, 15, 20, 25, 30
//
// Allowed difficulty:
// easy, medium, hard
// =====================================================

export const generateQuiz = async (
  file,
  numQuestions = 10,
  difficulty = "medium"
) => {
  const email = localStorage.getItem("userEmail");

  if (!email) {
    throw new Error(
      "User email not found. Please login again."
    );
  }

  if (!file) {
    throw new Error(
      "Please select a PDF file."
    );
  }

  const allowedQuestionCounts = [
    10,
    15,
    20,
    25,
    30,
  ];

  if (
    !allowedQuestionCounts.includes(
      Number(numQuestions)
    )
  ) {
    throw new Error(
      "Please select 10, 15, 20, 25, or 30 questions."
    );
  }

  const allowedDifficulties = [
    "easy",
    "medium",
    "hard",
  ];

  if (
    !allowedDifficulties.includes(
      difficulty.toLowerCase()
    )
  ) {
    throw new Error(
      "Difficulty must be Easy, Medium, or Hard."
    );
  }

  const formData = new FormData();

  formData.append(
    "file",
    file
  );

  // ===================================================
  // SEND REQUEST
  // ===================================================

  const response = await axios.post(
    `${API_BASE_URL}/generate-quiz`,
    formData,
    {
      params: {
        email: email,
        num_questions: Number(
          numQuestions
        ),
        difficulty:
          difficulty.toLowerCase(),
      },

      headers: {
        "Content-Type":
          "multipart/form-data",
      },

      timeout: 120000,
    }
  );

  return response.data;
};

// =====================================================
// GET QUIZ HISTORY
// =====================================================

export const getQuizHistory = async () => {
  const email = localStorage.getItem(
    "userEmail"
  );

  if (!email) {
    throw new Error(
      "User email not found. Please login again."
    );
  }

  const response = await axios.get(
    `${API_BASE_URL}/quiz-history/${encodeURIComponent(
      email
    )}`
  );

  return response.data;
};

// =====================================================
// GET SINGLE HISTORY QUIZ
// =====================================================

export const getSingleQuiz = async (
  quizId
) => {
  const email = localStorage.getItem(
    "userEmail"
  );

  if (!email) {
    throw new Error(
      "User email not found. Please login again."
    );
  }

  if (!quizId) {
    throw new Error(
      "Quiz ID is required."
    );
  }

  const response = await axios.get(
    `${API_BASE_URL}/quiz-history/${encodeURIComponent(
      email
    )}/${encodeURIComponent(quizId)}`
  );

  return response.data;
};

// =====================================================
// DELETE ONE HISTORY QUIZ
// =====================================================

export const deleteQuizHistory = async (
  quizId
) => {
  const email = localStorage.getItem(
    "userEmail"
  );

  if (!email) {
    throw new Error(
      "User email not found. Please login again."
    );
  }

  if (!quizId) {
    throw new Error(
      "Quiz ID is required."
    );
  }

  const response = await axios.delete(
    `${API_BASE_URL}/quiz-history/${encodeURIComponent(
      email
    )}/${encodeURIComponent(quizId)}`
  );

  return response.data;
};

// =====================================================
// DELETE ALL HISTORY
// =====================================================

export const deleteAllQuizHistory = async () => {
  const email = localStorage.getItem(
    "userEmail"
  );

  if (!email) {
    throw new Error(
      "User email not found. Please login again."
    );
  }

  const response = await axios.delete(
    `${API_BASE_URL}/quiz-history/${encodeURIComponent(
      email
    )}`
  );

  return response.data;
};
