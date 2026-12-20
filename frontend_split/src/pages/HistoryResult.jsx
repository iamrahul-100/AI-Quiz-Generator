import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);

  // =====================================================
  // LOAD PREVIOUS QUIZ
  // =====================================================

  useEffect(() => {
    const savedHistoryQuiz =
      localStorage.getItem("historyQuiz");

    if (!savedHistoryQuiz) {
      navigate("/dashboard");
      return;
    }

    try {
      const data =
        JSON.parse(savedHistoryQuiz);

      if (
        !data.questions ||
        data.questions.length === 0
      ) {
        navigate("/dashboard");
        return;
      }

      setQuiz(data);

    } catch (error) {

      console.error(
        "History quiz error:",
        error
      );

      navigate("/dashboard");
    }

  }, [navigate]);


  // =====================================================
  // LOADING
  // =====================================================

  if (!quiz) {

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 flex items-center justify-center">

        <div className="bg-slate-800/90 rounded-2xl px-8 py-6 shadow-2xl">

          <p className="text-white font-semibold">
            Loading Previous Quiz...
          </p>

        </div>

      </div>
    );
  }


  const questions =
    quiz.questions || [];

  const answers =
    quiz.answers || [];


  // =====================================================
  // MAIN
  // =====================================================

  return (

    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-700 via-slate-600 to-gray-500 px-4 py-10">


      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">

        <span className="absolute top-[5%] left-[3%] text-[110px] opacity-[0.25] grayscale">
          📚
        </span>

        <span className="absolute top-[20%] right-[4%] text-[100px] opacity-[0.25] grayscale">
          📖
        </span>

        <span className="absolute bottom-[10%] left-[5%] text-[100px] opacity-[0.25] grayscale">
          ✏️
        </span>

        <span className="absolute bottom-[15%] right-[8%] text-[110px] font-black text-slate-950 opacity-[0.25]">
          ?
        </span>

      </div>


      <div className="relative z-10 max-w-3xl mx-auto">


        {/* =================================================
            HEADER
        ================================================= */}

        <div className="bg-slate-800/90 backdrop-blur-md border border-slate-600/50 shadow-2xl rounded-3xl p-7 mb-6">

          <div className="flex items-center justify-between gap-4">

            <div>

              <h1 className="text-2xl font-bold text-white">
                Previous Quiz
              </h1>

              <p className="text-slate-300 text-sm mt-2">
                📄 {quiz.fileName}
              </p>

              <p className="text-slate-400 text-xs mt-1">
                {quiz.date}
              </p>

            </div>


            <div className="text-right">

              <p className="text-white text-2xl font-bold">
                {quiz.score}/{quiz.total}
              </p>

              <p className="text-slate-300 text-sm">
                {quiz.percentage}%
              </p>

            </div>

          </div>

        </div>


        {/* =================================================
            BACK BUTTON
        ================================================= */}

        <button
          onClick={() => {

            localStorage.removeItem(
              "historyQuiz"
            );

            navigate("/dashboard");

          }}
          className="mb-5 bg-slate-800/90 hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl border border-slate-600 shadow-lg text-sm font-semibold transition-all"
        >
          ← Back to Dashboard
        </button>


        {/* =================================================
            QUESTIONS
        ================================================= */}

        <div className="space-y-5">

          {questions.map(
            (question, index) => {

              const userAnswer =
                answers[index];

              const isCorrect =
                userAnswer ===
                question.correctAnswer;


              return (

                <div
                  key={index}
                  className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl border border-white/20"
                >


                  {/* QUESTION */}

                  <div className="flex gap-3 mb-5">

                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-slate-700 text-white text-xs font-bold">
                      {index + 1}
                    </span>

                    <h2 className="font-bold text-slate-800 leading-relaxed">
                      {question.question}
                    </h2>

                  </div>


                  {/* OPTIONS */}

                  <div className="space-y-2">

                    {question.options.map(
                      (option, optionIndex) => {

                        const isUserAnswer =
                          option ===
                          userAnswer;

                        const isCorrectAnswer =
                          option ===
                          question.correctAnswer;


                        return (

                          <div
                            key={optionIndex}
                            className={`px-4 py-3 rounded-xl border-2 ${
                              isCorrectAnswer
                                ? "border-green-300 bg-green-50"
                                : isUserAnswer
                                ? "border-red-300 bg-red-50"
                                : "border-slate-200 bg-slate-50"
                            }`}
                          >

                            <div className="flex items-center gap-3">

                              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border bg-white text-xs font-bold text-slate-600">
                                {String.fromCharCode(
                                  65 + optionIndex
                                )}
                              </span>


                              <span className="flex-1 text-sm font-medium text-slate-700">
                                {option}
                              </span>


                              {isCorrectAnswer && (

                                <span className="text-green-600 text-xs font-bold">
                                  ✓ Correct
                                </span>

                              )}


                              {isUserAnswer &&
                                !isCorrectAnswer && (

                                  <span className="text-red-600 text-xs font-bold">
                                    ✕ Your Answer
                                  </span>

                                )}

                            </div>

                          </div>

                        );

                      }
                    )}

                  </div>


                  {/* RESULT */}

                  <div
                    className={`mt-4 px-4 py-3 rounded-xl text-sm font-semibold ${
                      isCorrect
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >

                    {isCorrect
                      ? "✓ You answered correctly"
                      : "✕ Your answer was incorrect"}

                  </div>

                </div>

              );

            }
          )}

        </div>


        {/* FOOTER */}

        <p className="text-center text-slate-300/80 text-xs mt-6">
          AI Quiz Generator • Previous Quiz Review
        </p>

      </div>

    </div>
  );
}

export default History;