function OtpForm({
  email,
  otp,
  setOtp,
  loading,
  onSubmit,
  onChangeDetails,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5"
    >

      <div className="text-center bg-blue-50 border border-blue-100 rounded-xl px-4 py-4">

        <p className="text-sm text-slate-500">
          Verification code sent to
        </p>

        <p className="font-semibold text-slate-800 mt-1 break-all">
          {email}
        </p>

      </div>

      {/* OTP */}

      <div>

        <label className="block text-sm font-semibold text-slate-700 mb-2 text-center">
          Enter 6-digit OTP
        </label>

        <input
          type="text"
          inputMode="numeric"
          placeholder="• • • • • •"
          value={otp}
          onChange={(e) =>
            setOtp(
              e.target.value
                .replace(/\D/g, "")
                .slice(0, 6)
            )
          }
          maxLength={6}
          required
          className="w-full border border-slate-300 rounded-xl px-4 py-4 text-center text-2xl tracking-[0.6em] font-bold text-slate-800 placeholder-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
        />

      </div>

      {/* Verify */}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading
          ? "Creating Account..."
          : "Verify OTP & Create Account"}
      </button>

      {/* Change email */}

      <button
        type="button"
        onClick={onChangeDetails}
        className="w-full text-sm font-medium text-slate-500 hover:text-blue-600 transition"
      >
        ← Change details
      </button>

    </form>
  );
}

export default OtpForm;
