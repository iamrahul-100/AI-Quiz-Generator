function LoginFooter() {
  return (
    <div className="mt-8 pt-6 border-t border-slate-100">

      <div className="flex items-center justify-center gap-2 text-xs text-slate-400">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-7a2 2 0 00-2-2H6a2 2 0 00-2 2v7a2 2 0 002 2zm10-11V7a4 4 0 00-8 0v1h8z"
          />
        </svg>

        <span>
          Secure authentication with password & email OTP
        </span>

      </div>

    </div>
  );
}

export default LoginFooter;
