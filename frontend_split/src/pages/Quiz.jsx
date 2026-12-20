import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Quiz() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);

  // =====================================================
  // GET AI-GENERATED QUIZ FROM LOCAL STORAGE
  // =====================================================
  useEffect(() => {
    const savedQuiz = localStorage.getItem("quiz");

    if (savedQuiz) {
      try {
        const quizData = JSON.parse(savedQuiz);

        if (quizData.questions && quizData.questions.length > 0) {
          setQuestions(quizData.questions);
        } else {
          alert("No questions found.");
          navigate("/dashboard");
        }
      } catch (error) {
        console.error("Quiz data error:", error);
        alert("Invalid quiz data.");
        navigate("/dashboard");
      }
    } else {
      alert("No quiz found. Please generate a quiz first.");
      navigate("/dashboard");
    }
  }, [navigate]);

  // =====================================================
  // LOADING
  // =====================================================
  if (questions.length === 0) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 flex items-center justify-center">

        {/* Watermark */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <span className="absolute top-[8%] left-[5%] text-[120px] opacity-[0.18] grayscale rotate-[-12deg]">
            📚
          </span>

          <span className="absolute top-[20%] right-[7%] text-[110px] opacity-[0.18] grayscale rotate-[10deg]">
            📖
          </span>

          <span className="absolute bottom-[10%] left-[10%] text-[100px] font-black text-slate-900 opacity-[0.18] rotate-[-10deg]">
            ?
          </span>

          <span className="absolute bottom-[15%] right-[12%] text-[120px] font-black text-slate-900 opacity-[0.18] rotate-[10deg]">
            ?
          </span>
        </div>

        <div className="relative z-10 bg-slate-800/90 backdrop-blur-md border border-slate-600/50 shadow-2xl rounded-2xl px-8 py-6">
          <p className="text-white font-semibold text-lg">
            Loading Quiz...
          </p>
        </div>
      </div>
    );
  }

  const question = questions[current];
  const total = questions.length;

  const progress = ((current + 1) / total) * 100;

  // =====================================================
  // SELECT OPTION
  // =====================================================
  const handleSelect = (option) => {
    setSelected(option);
  };

  // =====================================================
  // NEXT / SUBMIT
  // =====================================================
  const handleNext = () => {
    if (!selected) return;

    const newAnswers = [...answers];

    newAnswers[current] = selected;

    setAnswers(newAnswers);
    setSelected(null);

    if (current + 1 < total) {
      setCurrent(current + 1);
    } else {
      localStorage.setItem(
        "quizAnswers",
        JSON.stringify(newAnswers)
      );

      navigate("/result");
    }
  };

  // =====================================================
  // MAIN UI
  // =====================================================
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 px-4 py-10">

      {/* =====================================================
          DARK WATERMARK BACKGROUND
      ====================================================== */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">

        {/* Books */}

        <span className="absolute top-[5%] left-[2%] text-[110px] opacity-[0.20] grayscale rotate-[-12deg]">
          📚
        </span>

        <span className="absolute top-[18%] right-[3%] text-[100px] opacity-[0.20] grayscale rotate-[12deg]">
          📖
        </span>

        <span className="absolute bottom-[8%] left-[3%] text-[110px] opacity-[0.20] grayscale rotate-[10deg]">
          📚
        </span>

        <span className="absolute bottom-[15%] right-[3%] text-[100px] opacity-[0.20] grayscale rotate-[-10deg]">
          📖
        </span>

        {/* Question Marks */}

        <span className="absolute top-[7%] left-[24%] text-[95px] font-black text-slate-950 opacity-[0.20] rotate-[8deg]">
          ?
        </span>

        <span className="absolute top-[38%] left-[3%] text-[115px] font-black text-slate-950 opacity-[0.20] rotate-[-10deg]">
          ?
        </span>

        <span className="absolute top-[48%] right-[5%] text-[105px] font-black text-slate-950 opacity-[0.20] rotate-[12deg]">
          ?
        </span>

        <span className="absolute bottom-[5%] left-[28%] text-[85px] font-black text-slate-950 opacity-[0.20] rotate-[-8deg]">
          ?
        </span>

        {/* Pencil */}

        <span className="absolute top-[55%] left-[9%] text-[75px] opacity-[0.20] grayscale rotate-[-20deg]">
          ✏️
        </span>

        <span className="absolute bottom-[27%] right-[23%] text-[70px] opacity-[0.20] grayscale rotate-[18deg]">
          ✏️
        </span>

        {/* Light Bulbs */}

        <span className="absolute top-[25%] right-[20%] text-[75px] opacity-[0.20] grayscale">
          💡
        </span>

        <span className="absolute bottom-[12%] right-[30%] text-[65px] opacity-[0.20] grayscale">
          💡
        </span>

        {/* Small Symbols */}

        <span className="absolute top-[25%] left-[15%] text-6xl font-black text-slate-950 opacity-[0.20]">
          +
        </span>

        <span className="absolute top-[70%] left-[16%] text-6xl font-black text-slate-950 opacity-[0.20]">
          ✦
        </span>

        <span className="absolute top-[15%] right-[30%] text-6xl font-black text-slate-950 opacity-[0.20]">
          ✦
        </span>

        <span className="absolute bottom-[20%] right-[15%] text-6xl font-black text-slate-950 opacity-[0.20]">
          +
        </span>

      </div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="relative z-10 w-full max-w-2xl mx-auto">

        {/* =====================================================
            QUIZ HEADER
        ====================================================== */}

        <div className="bg-slate-800/90 backdrop-blur-md border border-slate-600/50 shadow-2xl rounded-3xl px-7 py-5 mb-5">

          <div className="flex items-center justify-between gap-4">

            <div>
              <h1 className="text-xl font-bold text-white">
                AI Quiz
              </h1>

              <p className="text-slate-300 text-sm mt-1">
                Test your knowledge
              </p>
            </div>

            <div className="text-right">

              <p className="text-white font-semibold text-sm">
                {current + 1} / {total}
              </p>

              <p className="text-slate-400 text-xs mt-1">
                Question
              </p>

            </div>

          </div>

          {/* Progress Bar */}

          <div className="mt-5">

            <div className="flex justify-between text-xs text-slate-300 mb-2">

              <span>
                Progress
              </span>

              <span>
                {Math.round(progress)}%
              </span>

            </div>

            <div className="w-full h-2 bg-slate-600/80 rounded-full overflow-hidden">

              <div
                className="h-full bg-gradient-to-r from-slate-200 to-white rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                }}
              ></div>

            </div>

          </div>

        </div>

        {/* =====================================================
            QUESTION CARD
        ====================================================== */}

        <div className="bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-8 border border-white/20">

          {/* Question Number */}

          <div className="flex items-center gap-2 mb-4">

            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-700 text-white text-sm font-bold">
              {current + 1}
            </span>

            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Question
            </span>

          </div>

          {/* Question */}

          <h2 className="text-xl font-bold leading-relaxed text-slate-800 mb-7">
            {question.question}
          </h2>

          {/* =====================================================
              OPTIONS
          ====================================================== */}

          <div className="space-y-3">

            {question.options.map((option, idx) => {

              const isSelected = selected === option;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left px-4 py-4 rounded-xl border-2 transition-all duration-200 font-medium ${
                    isSelected
                      ? "border-slate-700 bg-slate-100 text-slate-900 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50 text-slate-700"
                  }`}
                >

                  <div className="flex items-center gap-4">

                    {/* A B C D */}

                    <span
                      className={`flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full text-sm font-bold border-2 transition ${
                        isSelected
                          ? "border-slate-700 bg-slate-700 text-white"
                          : "border-slate-300 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>

                    {/* Option */}

                    <span className="flex-1">
                      {option}
                    </span>

                    {/* Selected Tick */}

                    {isSelected && (
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-700 text-white text-xs font-bold">
                        ✓
                      </span>
                    )}

                  </div>

                </button>
              );
            })}

          </div>

          {/* =====================================================
              NEXT / SUBMIT BUTTON
          ====================================================== */}

          <button
            onClick={handleNext}
            disabled={!selected}
            className="w-full mt-7 bg-gradient-to-r from-slate-700 to-gray-600 hover:from-slate-800 hover:to-gray-700 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {current + 1 === total
              ? "✓ Submit Quiz"
              : "Next Question →"}
          </button>

          {/* Hint */}

          <p className="text-center text-xs text-slate-400 mt-4">
            Select an option to continue
          </p>

        </div>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <p className="text-center text-slate-300/80 text-xs mt-5">
          AI Quiz Generator • Question {current + 1} of {total}
        </p>

      </div>
    </div>
  );
}

export default Quiz;