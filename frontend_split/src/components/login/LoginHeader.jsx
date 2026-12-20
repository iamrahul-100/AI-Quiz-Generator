function LoginHeader() {
  return (
    <>
      {/* Logo */}

      <div className="flex justify-center mb-6">

        <div className="relative">

          <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full"></div>

          <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>

          </div>
        </div>
      </div>

      {/* Heading */}

      <div className="text-center mb-7">

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          AI Quiz Generator
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-500">
          Turn your PDFs into interactive quizzes with AI
        </p>

      </div>
    </>
  );
}

export default LoginHeader;
