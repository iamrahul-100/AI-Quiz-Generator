function RecentQuizzesList({
  recentQuizzes,
  onViewHistory,
  onDeleteHistory,
  onDeleteAllHistory,
}) {
  return (
    <div className="mt-8 bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-600/50 shadow-2xl">

      <div className="flex items-center justify-between mb-4">

        <div>

          <h3 className="text-white font-semibold">
            Recent Quizzes
          </h3>

          {recentQuizzes.length > 0 && (

            <p className="text-slate-400 text-xs mt-1">
              {recentQuizzes.length} saved quiz
              {recentQuizzes.length !== 1
                ? "zes"
                : ""}
            </p>

          )}

        </div>

        {recentQuizzes.length > 0 && (

          <button
            onClick={onDeleteAllHistory}
            className="text-xs font-semibold text-red-300 hover:text-white bg-red-600/20 hover:bg-red-600/70 border border-red-500/40 px-3 py-1.5 rounded-lg transition-all"
          >
            🗑 Delete All
          </button>

        )}

      </div>

      {/* NO HISTORY */}

      {recentQuizzes.length === 0 ? (

        <div className="border border-slate-600/60 bg-slate-700/50 rounded-xl p-5 text-center">

          <p className="text-3xl mb-2">
            📚
          </p>

          <p className="text-slate-200 text-sm">
            No quizzes yet
          </p>

          <p className="text-slate-400 text-xs mt-1">
            Upload a PDF above to get started.
          </p>

        </div>

      ) : (

        <div className="space-y-3">

          {recentQuizzes.map(
            (quiz, index) => (

              <div
                key={
                  quiz.id ||
                  `${quiz.fileName}-${quiz.date}-${index}`
                }
                className="bg-slate-700/75 border border-slate-600/60 rounded-xl p-4 hover:bg-slate-700 transition-all"
              >

                <div className="flex items-center justify-between gap-4">

                  <div className="min-w-0 flex-1">

                    <p className="text-white font-medium truncate">

                      📄{" "}

                      {quiz.fileName ||
                        quiz.title ||
                        "Generated Quiz"}

                    </p>

                    <p className="text-slate-300 text-xs mt-1">
                      {quiz.date ||
                        quiz.created_at}
                    </p>

                    {quiz.difficulty && (

                      <p className="text-slate-400 text-xs mt-1 capitalize">
                        {quiz.difficulty} •{" "}
                        {quiz.total ||
                          quiz.question_count ||
                          quiz.questions?.length ||
                          0}{" "}
                        Questions
                      </p>

                    )}

                  </div>

                  <div className="text-right shrink-0">

                    {quiz.score !== undefined ? (

                      <>
                        <p className="text-white font-semibold">
                          {quiz.score}/
                          {quiz.total}
                        </p>

                        <p className="text-slate-300 text-xs">
                          {quiz.percentage}%
                        </p>
                      </>

                    ) : (

                      <p className="text-slate-300 text-xs">
                        {quiz.question_count ||
                          quiz.questions?.length ||
                          0}{" "}
                        Questions
                      </p>

                    )}

                  </div>

                </div>

                {/* ACTION BUTTONS */}

                <div className="flex gap-2 mt-4">

                  <button
                    onClick={() =>
                      onViewHistory(quiz)
                    }
                    className="flex-1 bg-slate-600 hover:bg-slate-500 text-white text-sm font-semibold py-2.5 rounded-lg border border-slate-500 transition-all"
                  >
                    👁 View Quiz
                  </button>

                  <button
                    onClick={() =>
                      onDeleteHistory(index)
                    }
                    className="px-4 bg-red-600/80 hover:bg-red-600 text-white text-sm font-semibold py-2.5 rounded-lg border border-red-500 transition-all"
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
}

export default RecentQuizzesList;
