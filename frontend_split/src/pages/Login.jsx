import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../api";
import LoginBackground from "../components/login/LoginBackground";
import LoginHeader from "../components/login/LoginHeader";
import AuthTabs from "../components/login/AuthTabs";
import AlertMessages from "../components/login/AlertMessages";
import SignInForm from "../components/login/SignInForm";
import SignUpForm from "../components/login/SignUpForm";
import OtpForm from "../components/login/OtpForm";
import LoginFooter from "../components/login/LoginFooter";

function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("signin");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================================
  // CHECK IF ALREADY LOGGED IN
  // =====================================================

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  // =====================================================
  // CHANGE MODE
  // =====================================================

  const changeMode = (newMode) => {
    setMode(newMode);

    setName("");
    setEmail("");
    setPassword("");
    setOtp("");

    setOtpSent(false);
    setError("");
    setSuccess("");
  };

  // =====================================================
  // SIGN IN
  // =====================================================

  const handleSignIn = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Login failed. Please try again."
        );
      }

      // Save login information
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("userName", data.name);

      localStorage.setItem(
        `userName_${data.email}`,
        data.name
      );

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.message ||
          "Unable to login. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // SIGN UP - SEND OTP
  // =====================================================

  const handleSendOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await sendOtp(email.trim());

      setOtpSent(true);

      setSuccess(
        "OTP has been sent to your email. Please check your inbox."
      );

    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Failed to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // SIGN UP - VERIFY OTP
  // =====================================================

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (otp.length !== 6) {
      setError("Please enter the 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      // First verify OTP
      await verifyOtp(email.trim(), otp);

      // Then create account
      const response = await fetch(
        "http://localhost:8000/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Account creation failed."
        );
      }

      // Automatically login after successful signup
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("userName", data.name);

      localStorage.setItem(
        `userName_${data.email}`,
        data.name
      );

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.message ||
          "Invalid OTP or account creation failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">

      <LoginBackground />

      {/* Main */}

      <div className="relative w-full max-w-lg">

        {/* Card */}

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/30">

          <LoginHeader />

          <AuthTabs
            mode={mode}
            otpSent={otpSent}
            onChangeMode={changeMode}
          />

          <AlertMessages
            error={error}
            success={success}
          />

          {/* =================================================
              SIGN IN FORM
          ================================================= */}

          {mode === "signin" && !otpSent && (
            <SignInForm
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              loading={loading}
              setError={setError}
              onSubmit={handleSignIn}
            />
          )}

          {/* =================================================
              SIGN UP FORM - BEFORE OTP
          ================================================= */}

          {mode === "signup" && !otpSent && (
            <SignUpForm
              name={name}
              setName={setName}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              loading={loading}
              setError={setError}
              onSubmit={handleSendOtp}
            />
          )}

          {/* =================================================
              OTP FORM
          ================================================= */}

          {mode === "signup" && otpSent && (
            <OtpForm
              email={email}
              otp={otp}
              setOtp={setOtp}
              loading={loading}
              onSubmit={handleVerifyOtp}
              onChangeDetails={() => {
                setOtpSent(false);
                setOtp("");
                setError("");
                setSuccess("");
              }}
            />
          )}

          <LoginFooter />

        </div>

        <p className="text-center text-xs text-slate-400 mt-5">
          AI-powered learning made simple
        </p>

      </div>

    </div>
  );
}

export default Login;
