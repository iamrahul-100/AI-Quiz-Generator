import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateQuiz } from "../api";
import BackgroundDecorations from "../components/dashboard/BackgroundDecorations";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import QuizUploadCard from "../components/dashboard/QuizUploadCard";
import RecentQuizzesList from "../components/dashboard/RecentQuizzesList";

function Dashboard() {
  const navigate = useNavigate();

  const userEmail = localStorage.getItem("userEmail");
  const userName = localStorage.getItem("userName");

  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recentQuizzes, setRecentQuizzes] = useState([]);

  // =====================================================
  // QUIZ SETTINGS
  // =====================================================

  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState("medium");

  // =====================================================
  // LOAD RECENT QUIZZES
  // =====================================================

  useEffect(() => {
    if (!userEmail) return;

    const historyKey = `quizHistory_${userEmail}`;
    const savedHistory = localStorage.getItem(historyKey);

    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);

        if (Array.isArray(parsedHistory)) {
          setRecentQuizzes(parsedHistory);
        } else {
          setRecentQuizzes([]);
        }
      } catch (error) {
        console.error(
          "History loading error:",
          error
        );

        setRecentQuizzes([]);
      }
    } else {
      setRecentQuizzes([]);
    }
  }, [userEmail]);

  // =====================================================
  // EDIT NAME
  // =====================================================

  const handleEditName = () => {
    const newName = window.prompt(
      "Enter your new name:",
      userName || ""
    );

    if (!newName || !newName.trim()) {
      return;
    }

    const trimmedName = newName.trim();

    localStorage.setItem(
      "userName",
      trimmedName
    );

    if (userEmail) {
      localStorage.setItem(
        `userName_${userEmail}`,
        trimmedName
      );
    }

    window.location.reload();
  };

  // =====================================================
  // VALIDATE PDF
  // =====================================================

  const validatePdf = (selectedFile) => {
    if (!selectedFile) {
      return false;
    }

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name
        .toLowerCase()
        .endsWith(".pdf")
    ) {
      alert("Please select a PDF file only.");
      return false;
    }

    // 20 MB
    if (
      selectedFile.size >
      20 * 1024 * 1024
    ) {
      alert(
        "PDF size must be less than 20MB."
      );

      return false;
    }

    return true;
  };

  // =====================================================
  // SELECT PDF
  // =====================================================

  const handleFileChange = (e) => {
    const selectedFile =
      e.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    if (!validatePdf(selectedFile)) {
      return;
    }

    setFile(selectedFile);
  };

  // =====================================================
  // DROP PDF
  // =====================================================

  const handleDrop = (e) => {
    e.preventDefault();

    setDragActive(false);

    const droppedFile =
      e.dataTransfer.files?.[0];

    if (!droppedFile) {
      return;
    }

    if (!validatePdf(droppedFile)) {
      return;
    }

    setFile(droppedFile);
  };

  // =====================================================
  // GENERATE QUIZ
  // =====================================================

  const handleGenerateQuiz = async () => {
    if (!file) {
      alert("Please select a PDF first.");
      return;
    }

    if (!(file instanceof File)) {
      alert(
        "Invalid PDF file. Please select the PDF again."
      );

      return;
    }

    setLoading(true);

    try {
      console.log(
        "Uploading PDF:",
        file.name
      );

      console.log(
        "File type:",
        file.type
      );

      console.log(
        "File size:",
        file.size
      );

      console.log(
        "Number of questions:",
        numQuestions
      );

      console.log(
        "Difficulty:",
        difficulty
      );

      // =================================================
      // SEND PDF + SETTINGS
      // =================================================

      const data = await generateQuiz(
        file,
        numQuestions,
        difficulty
      );

      console.log(
        "Quiz API response:",
        data
      );

      if (
        !data ||
        !data.questions
      ) {
        throw new Error(
          "The server did not return quiz questions."
        );
      }

      if (
        !Array.isArray(
          data.questions
        ) ||
        data.questions.length === 0
      ) {
        throw new Error(
          "No questions were generated from this PDF."
        );
      }

      // =================================================
      // SAVE GENERATED QUIZ
      // =================================================

      localStorage.setItem(
        "quiz",
        JSON.stringify(data)
      );

      // =================================================
      // SAVE PDF NAME
      // =================================================

      localStorage.setItem(
        "currentQuizFileName",
        file.name
      );

      // =================================================
      // SAVE QUIZ SETTINGS
      // =================================================

      localStorage.setItem(
        "currentQuizQuestionCount",
        String(numQuestions)
      );

      localStorage.setItem(
        "currentQuizDifficulty",
        difficulty
      );

      // =================================================
      // REMOVE OLD ANSWERS
      // =================================================

      localStorage.removeItem(
        "quizAnswers"
      );

      // =================================================
      // CREATE NEW QUIZ SESSION
      // =================================================

      localStorage.removeItem(
        "currentQuizSessionId"
      );

      localStorage.setItem(
        "currentQuizSessionId",
        `${Date.now()}-${Math.random()
          .toString(36)
          .substring(2, 10)}`
      );

      // =================================================
      // GO TO QUIZ
      // =================================================

      navigate("/quiz");

    } catch (error) {
      console.error(
        "Quiz generation error:",
        error
      );

      console.error(
        "Server response:",
        error.response?.data
      );

      const detail =
        error.response?.data?.detail;

      if (typeof detail === "string") {
        alert(detail);
      } else if (detail) {
        alert(
          JSON.stringify(detail)
        );
      } else if (error.message) {
        alert(error.message);
      } else {
        alert(
          "Quiz generation failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // VIEW HISTORY QUIZ
  // =====================================================

  const handleViewHistory = (quiz) => {
    if (!quiz) {
      return;
    }

    localStorage.setItem(
      "historyQuiz",
      JSON.stringify(quiz)
    );

    navigate("/history");
  };

  // =====================================================
  // DELETE SINGLE HISTORY QUIZ
  // =====================================================

  const handleDeleteHistory = (index) => {
    const quiz =
      recentQuizzes[index];

    if (!quiz) {
      return;
    }

    const confirmDelete =
      window.confirm(
        `Delete "${
          quiz.fileName ||
          quiz.title ||
          "this quiz"
        }" from history?`
      );

    if (!confirmDelete) {
      return;
    }

    const updatedHistory =
      recentQuizzes.filter(
        (_, i) => i !== index
      );

    const historyKey =
      `quizHistory_${userEmail}`;

    localStorage.setItem(
      historyKey,
      JSON.stringify(
        updatedHistory
      )
    );

    setRecentQuizzes(
      updatedHistory
    );

    localStorage.removeItem(
      "historyQuiz"
    );
  };

  // =====================================================
  // DELETE ALL HISTORY
  // =====================================================

  const handleDeleteAllHistory = () => {
    if (
      recentQuizzes.length === 0
    ) {
      return;
    }

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete ALL quiz history?"
      );

    if (!confirmDelete) {
      return;
    }

    const historyKey =
      `quizHistory_${userEmail}`;

    localStorage.removeItem(
      historyKey
    );

    localStorage.removeItem(
      "historyQuiz"
    );

    setRecentQuizzes([]);
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem(
      "isLoggedIn"
    );

    localStorage.removeItem(
      "userEmail"
    );

    localStorage.removeItem(
      "userName"
    );

    localStorage.removeItem(
      "quiz"
    );

    localStorage.removeItem(
      "quizAnswers"
    );

    localStorage.removeItem(
      "currentQuizFileName"
    );

    localStorage.removeItem(
      "currentQuizQuestionCount"
    );

    localStorage.removeItem(
      "currentQuizDifficulty"
    );

    localStorage.removeItem(
      "currentQuizSessionId"
    );

    localStorage.removeItem(
      "historyQuiz"
    );

    navigate("/");
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 px-4 py-10">

      <BackgroundDecorations />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="relative z-10 max-w-3xl mx-auto">

        <DashboardHeader
          userName={userName}
          onEditName={handleEditName}
          onLogout={handleLogout}
        />

        <QuizUploadCard
          numQuestions={numQuestions}
          setNumQuestions={setNumQuestions}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          file={file}
          setFile={setFile}
          dragActive={dragActive}
          setDragActive={setDragActive}
          loading={loading}
          onFileChange={handleFileChange}
          onDrop={handleDrop}
          onGenerateQuiz={handleGenerateQuiz}
        />

        <RecentQuizzesList
          recentQuizzes={recentQuizzes}
          onViewHistory={handleViewHistory}
          onDeleteHistory={handleDeleteHistory}
          onDeleteAllHistory={handleDeleteAllHistory}
        />

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <p className="text-center text-slate-300/80 text-xs mt-6">
          AI Quiz Generator • Your Quiz Dashboard
        </p>

      </div>

    </div>
  );
}

export default Dashboard;
