function AuthTabs({ mode, otpSent, onChangeMode }) {
  if (otpSent) {
    return null;
  }

  return (
    <div className="flex bg-slate-100 rounded-xl p-1 mb-7">

      <button
        type="button"
        onClick={() => onChangeMode("signin")}
        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition ${
          mode === "signin"
            ? "bg-white text-blue-600 shadow-sm"
            : "text-slate-500 hover:text-slate-700"
        }`}
      >
        Sign In
      </button>

      <button
        type="button"
        onClick={() => onChangeMode("signup")}
        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition ${
          mode === "signup"
            ? "bg-white text-blue-600 shadow-sm"
            : "text-slate-500 hover:text-slate-700"
        }`}
      >
        Sign Up
      </button>

    </div>
  );
}

export default AuthTabs;
