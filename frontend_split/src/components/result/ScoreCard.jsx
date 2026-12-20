function ScoreCard({
  score,
  total,
  percentage,
  performanceMessage,
  onNewQuiz,
}) {
  return (
    <div className="bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-8 border border-white/20 text-center">

      <div className="text-5xl mb-4">
        🏆
      </div>

      <div className="text-5xl font-bold text-slate-700 mb-2">
        {score}/{total}
      </div>

      <p className="text-slate-500 mb-2">
        You scored {percentage}%
      </p>

      <p className="text-slate-700 font-semibold mb-6">
        {performanceMessage}
      </p>

      <div className="w-full bg-slate-200 rounded-full h-3 mb-7 overflow-hidden">

        <div
          className="bg-gradient-to-r from-slate-700 to-gray-600 h-3 rounded-full transition-all duration-700"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

      {/* STATS */}

      <div className="grid grid-cols-3 gap-3 mb-7">

        <div className="bg-slate-100 rounded-xl p-4">

          <p className="text-2xl font-bold text-slate-700">
            {total}
          </p>

          <p className="text-xs text-slate-500 mt-1">
            Total
          </p>

        </div>

        <div className="bg-slate-100 rounded-xl p-4">

          <p className="text-2xl font-bold text-slate-700">
            {score}
          </p>

          <p className="text-xs text-slate-500 mt-1">
            Correct
          </p>

        </div>

        <div className="bg-slate-100 rounded-xl p-4">

          <p className="text-2xl font-bold text-slate-700">
            {total - score}
          </p>

          <p className="text-xs text-slate-500 mt-1">
            Wrong
          </p>

        </div>

      </div>

      <button
        onClick={onNewQuiz}
        className="w-full bg-gradient-to-r from-slate-700 to-gray-600 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:from-slate-800 hover:to-gray-700 active:scale-[0.98] transition-all"
      >
        🚀 Generate New Quiz
      </button>

    </div>
  );
}

export default ScoreCard;
