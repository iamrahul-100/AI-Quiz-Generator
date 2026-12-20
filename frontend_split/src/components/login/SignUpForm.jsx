function SignUpForm({
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  loading,
  setError,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5"
    >

      {/* Name */}

      <div>

        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          required
          className="w-full border border-slate-300 rounded-xl px-4 py-3.5 text-slate-800 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
        />

      </div>

      {/* Email */}

      <div>

        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Email address
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          required
          className="w-full border border-slate-300 rounded-xl px-4 py-3.5 text-slate-800 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
        />

      </div>

      {/* Password */}

      <div>

        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Create Password
        </label>

        <input
          type="password"
          placeholder="Minimum 6 characters"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          required
          minLength={6}
          className="w-full border border-slate-300 rounded-xl px-4 py-3.5 text-slate-800 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
        />

      </div>

      {/* Send OTP */}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Sending OTP..." : "Create Account & Send OTP"}
      </button>

    </form>
  );
}

export default SignUpForm;
