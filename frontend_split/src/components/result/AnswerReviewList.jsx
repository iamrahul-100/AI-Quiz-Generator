function AnswerReviewList({ questions, answers }) {
  return (
    <div className="mt-4 space-y-4">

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

              <div className="flex justify-between items-start gap-4 mb-5">

                <div className="flex gap-3">

                  <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-slate-700 text-white text-xs font-bold">
                    {index + 1}
                  </span>

                  <h2 className="font-bold text-slate-800 leading-relaxed">
                    {question.question}
                  </h2>

                </div>

                <span
                  className={`flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded-full ${
                    isCorrect
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {isCorrect
                    ? "✓ Correct"
                    : "✕ Wrong"}
                </span>

              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">

                <p className="text-xs text-slate-500 mb-1">
                  Your answer
                </p>

                <p className="text-sm font-medium text-slate-700">
                  {userAnswer ||
                    "Not answered"}
                </p>

              </div>

              {!isCorrect && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-3">

                  <p className="text-xs text-green-600 mb-1">
                    Correct answer
                  </p>

                  <p className="text-sm font-semibold text-green-700">
                    {
                      question.correctAnswer
                    }
                  </p>

                </div>
              )}

            </div>
          );
        }
      )}

    </div>
  );
}

export default AnswerReviewList;
