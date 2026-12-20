import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ResultBackground from "../components/result/ResultBackground";
import ScoreCard from "../components/result/ScoreCard";
import AnswerReviewList from "../components/result/AnswerReviewList";

function Result() {
  const navigate = useNavigate();

  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  // Prevent duplicate history save
  // React StrictMode can run useEffect twice in development
  const historySaved = useRef(false);

  // =====================================================
  // LOAD RESULT
  // =====================================================

  useEffect(() => {
    // Prevent this effect from saving the same quiz twice
    if (historySaved.current) {
      return;
    }

    const savedQuiz = localStorage.getItem("quiz");
    const savedAnswers = localStorage.getItem("quizAnswers");
    const userEmail = localStorage.getItem("userEmail");

    if (!savedQuiz || !savedAnswers || !userEmail) {
      navigate("/dashboard");
      return;
    }

    try {
      const quizData = JSON.parse(savedQuiz);
      const userAnswers = JSON.parse(savedAnswers);

      const quizQuestions = quizData.questions || [];

      if (
        !Array.isArray(quizQuestions) ||
        quizQuestions.length === 0
      ) {
        navigate("/dashboard");
        return;
      }

      if (!Array.isArray(userAnswers)) {
        navigate("/dashboard");
        return;
      }

      // =================================================
      // CALCULATE SCORE
      // =================================================

      let correct = 0;

      quizQuestions.forEach((question, index) => {
        if (
          userAnswers[index] ===
          question.correctAnswer
        ) {
          correct++;
        }
      });

      setQuestions(quizQuestions);
      setAnswers(userAnswers);
      setScore(correct);

      // =================================================
      // SAVE QUIZ HISTORY
      // =================================================

      const historyKey =
        `quizHistory_${userEmail}`;

      let history = [];

      const oldHistory =
        localStorage.getItem(historyKey);

      if (oldHistory) {
        try {
          const parsedHistory =
            JSON.parse(oldHistory);

          if (Array.isArray(parsedHistory)) {
            history = parsedHistory;
          }
        } catch (error) {
          console.error(
            "History parse error:",
            error
          );

          history = [];
        }
      }

      const total =
        quizQuestions.length;

      const percentage =
        total > 0
          ? Math.round(
              (correct / total) * 100
            )
          : 0;

      const fileName =
        localStorage.getItem(
          "currentQuizFileName"
        ) || "Generated Quiz";

      // =================================================
      // CHECK IF THIS QUIZ IS ALREADY SAVED
      // =================================================

      /*
        quizSessionId is created when the quiz starts.
        If it doesn't exist, create one.
      */

      let quizSessionId =
        localStorage.getItem(
          "currentQuizSessionId"
        );

      if (!quizSessionId) {
        quizSessionId =
          `${Date.now()}-${Math.random()
            .toString(36)
            .substring(2, 9)}`;

        localStorage.setItem(
          "currentQuizSessionId",
          quizSessionId
        );
      }

      // Check if already saved
      const alreadySaved =
        history.some(
          (quiz) =>
            quiz.sessionId ===
            quizSessionId
        );

      if (!alreadySaved) {
        const newQuiz = {
          id: quizSessionId,
          sessionId: quizSessionId,

          fileName: fileName,

          score: correct,

          total: total,

          percentage: percentage,

          date: new Date().toLocaleString(),

          questions: quizQuestions,

          answers: userAnswers,
        };

        history.unshift(newQuiz);

        // Keep latest 10 quizzes
        history =
          history.slice(0, 10);

        localStorage.setItem(
          historyKey,
          JSON.stringify(history)
        );

        console.log(
          "Quiz saved to history successfully."
        );
      } else {
        console.log(
          "Quiz already exists in history. Skipping duplicate."
        );
      }

      // Mark history as saved
      historySaved.current = true;

    } catch (error) {
      console.error(
        "Result error:",
        error
      );

      navigate("/dashboard");
    }

  }, [navigate]);

  // =====================================================
  // CALCULATIONS
  // =====================================================

  const total =
    questions.length;

  const percentage =
    total > 0
      ? Math.round(
          (score / total) * 100
        )
      : 0;

  // =====================================================
  // PERFORMANCE MESSAGE
  // =====================================================

  const getPerformanceMessage = () => {
    if (percentage >= 80) {
      return "Excellent performance! 🎉";
    }

    if (percentage >= 60) {
      return "Great job! Keep it up! 👏";
    }

    if (percentage >= 40) {
      return "Good attempt! Keep practicing. 💪";
    }

    return "Keep learning and try again! 📚";
  };

  // =====================================================
  // NEW QUIZ
  // =====================================================

  const handleNewQuiz = () => {
    // Remove current quiz data
    localStorage.removeItem("quiz");

    localStorage.removeItem(
      "quizAnswers"
    );

    localStorage.removeItem(
      "currentQuizFileName"
    );

    // IMPORTANT:
    // Remove session ID so the next quiz
    // gets a new history entry
    localStorage.removeItem(
      "currentQuizSessionId"
    );

    navigate("/dashboard");
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 flex items-center justify-center">

        <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl px-8 py-6 shadow-2xl border border-slate-600">

          <p className="text-white font-semibold">
            Calculating Result...
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 px-4 py-10">

      <ResultBackground />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="bg-slate-800/90 backdrop-blur-md shadow-2xl rounded-3xl p-7 mb-8 border border-slate-600/50">

          <div className="flex items-center justify-between">

            <div>

              <h1 className="text-2xl font-bold text-white">
                Quiz Result
              </h1>

              <p className="text-slate-300 text-sm mt-2">
                Here is your quiz performance
              </p>

            </div>

            <div className="text-4xl">
              🏆
            </div>

          </div>

        </div>

        {/* =====================================================
            SCORE CARD
        ===================================================== */}

        <ScoreCard
          score={score}
          total={total}
          percentage={percentage}
          performanceMessage={getPerformanceMessage()}
          onNewQuiz={handleNewQuiz}
        />

        {/* =====================================================
            ANSWER REVIEW HEADER
        ===================================================== */}

        <div className="mt-8 bg-slate-800/90 backdrop-blur-md border border-slate-600/50 shadow-xl rounded-2xl px-6 py-5">

          <h2 className="text-white font-semibold">
            Answer Review
          </h2>

          <p className="text-slate-400 text-xs mt-1">
            Review your answers and correct responses
          </p>

        </div>

        {/* =====================================================
            ANSWER REVIEW
        ===================================================== */}

        <AnswerReviewList
          questions={questions}
          answers={answers}
        />

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <p className="text-center text-slate-300/80 text-xs mt-6">
          AI Quiz Generator • Result Summary
        </p>

      </div>

    </div>
  );
}

export default Result;
