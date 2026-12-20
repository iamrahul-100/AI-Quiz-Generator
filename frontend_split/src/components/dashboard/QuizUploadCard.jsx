function QuizUploadCard({
  numQuestions,
  setNumQuestions,
  difficulty,
  setDifficulty,
  file,
  setFile,
  dragActive,
  setDragActive,
  loading,
  onFileChange,
  onDrop,
  onGenerateQuiz,
}) {
  return (
    <div className="bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-8 border border-white/20">

      <h2 className="text-xl font-bold text-slate-800 mb-1">
        Upload your PDF
      </h2>

      <p className="text-slate-500 text-sm mb-6">
        Notes, textbook chapters, or articles — we'll turn it into a quiz.
      </p>

      {/* =================================================
          QUIZ SETTINGS
      ================================================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">

        {/* QUESTIONS */}

        <div>

          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Number of Questions
          </label>

          <select
            value={numQuestions}
            onChange={(e) =>
              setNumQuestions(
                Number(e.target.value)
              )
            }
            className="w-full bg-slate-50 border border-slate-300 text-slate-700 font-medium rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-all"
          >
            <option value={10}>
              10 Questions
            </option>

            <option value={15}>
              15 Questions
            </option>

            <option value={20}>
              20 Questions
            </option>

            <option value={25}>
              25 Questions
            </option>

            <option value={30}>
              30 Questions
            </option>
          </select>

        </div>

        {/* DIFFICULTY */}

        <div>

          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Difficulty Level
          </label>

          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(
                e.target.value
              )
            }
            className="w-full bg-slate-50 border border-slate-300 text-slate-700 font-medium rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-all"
          >

            <option value="easy">
              Easy
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="hard">
              Hard
            </option>

          </select>

        </div>

      </div>

      {/* SELECTED SETTINGS */}

      <div className="mb-6 bg-slate-100 border border-slate-200 rounded-xl px-4 py-3">

        <p className="text-sm text-slate-600">

          <span className="font-semibold">
            Quiz Settings:
          </span>{" "}

          {numQuestions} Questions •{" "}

          <span className="capitalize">
            {difficulty}
          </span>{" "}
          Difficulty

        </p>

      </div>

      {/* =================================================
          PDF DROP AREA
      ================================================= */}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() =>
          setDragActive(false)
        }
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
          dragActive
            ? "border-slate-600 bg-slate-100"
            : "border-slate-300 bg-slate-50"
        }`}
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 mx-auto text-slate-600 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >

          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
          />

        </svg>

        {file ? (

          <div>

            <p className="text-slate-700 font-semibold">
              📄 {file.name}
            </p>

            <p className="text-xs text-slate-400 mt-1">
              {(
                file.size /
                (1024 * 1024)
              ).toFixed(2)}{" "}
              MB
            </p>

            <button
              type="button"
              onClick={() =>
                setFile(null)
              }
              className="mt-3 text-xs text-red-600 hover:text-red-700 font-semibold"
            >
              Remove PDF
            </button>

          </div>

        ) : (

          <p className="text-slate-500">

            Drag & drop your PDF here, or{" "}

            <label className="text-slate-800 font-semibold cursor-pointer hover:underline">

              browse

              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={onFileChange}
                className="hidden"
              />

            </label>

          </p>

        )}

        <p className="text-xs text-slate-400 mt-2">
          PDF only, max 20MB
        </p>

      </div>

      {/* =================================================
          GENERATE BUTTON
      ================================================= */}

      <button
        onClick={onGenerateQuiz}
        disabled={
          !file || loading
        }
        className="w-full mt-6 bg-gradient-to-r from-slate-700 to-gray-600 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg hover:from-slate-800 hover:to-gray-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >

        {loading
          ? `Generating ${numQuestions} Questions...`
          : "🚀 Generate Quiz"}

      </button>

    </div>
  );
}

export default QuizUploadCard;
