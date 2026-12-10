
"use client";

import { useState } from "react";

export default function PasswordResetPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

  // STEP 1: SEND RESET OTP
  async function handleForgotPassword(event) {
    event.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(
        `${API_URL}/users/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to send reset OTP."
        );
      }

      // Directly move to OTP verification.
      // No email-sent confirmation screen.
      setStep(2);
      setSuccess("");
    } catch (err) {
      console.error("Forgot password error:", err);

      setError(
        err.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  // STEP 2: VERIFY RESET OTP
  async function handleVerifyOtp(event) {
    event.preventDefault();

    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(
        `${API_URL}/users/verify-reset-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            otp: otp.trim(),
          }),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message || "Invalid or expired OTP."
        );
      }

      if (
        data.success === false ||
        data.verified === false ||
        data.valid === false
      ) {
        throw new Error(
          data.message || "Invalid or expired OTP."
        );
      }

      // OTP verified successfully.
      setStep(3);
      setSuccess("");
    } catch (err) {
      console.error("OTP verification error:", err);

      setError(
        err.message || "OTP verification failed."
      );
    } finally {
      setLoading(false);
    }
  }

  // STEP 3: RESET PASSWORD
  async function handleResetPassword(event) {
    event.preventDefault();

    if (!newPassword || !confirmPassword) {
      setError("Please enter and confirm your new password.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(
        `${API_URL}/users/reset-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            newPassword: newPassword,
          }),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to reset password."
        );
      }

      if (data.success === false) {
        throw new Error(
          data.message || "Failed to reset password."
        );
      }

      setSuccess(
        "Your password has been reset successfully."
      );

      // Clear sensitive values.
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");

      // Show success screen.
      setStep(4);
    } catch (err) {
      console.error("Reset password error:", err);

      setError(
        err.message || "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  }

  // COMMON INPUT STYLES
  const inputClass =
    "w-full rounded-full border-[1.5px] border-[#ede8e2] bg-[#fefcf9] px-5 py-3.5 text-[0.95rem] text-[#1e1e1e] placeholder:text-[#b7aea5] outline-none transition focus:border-[#f57c00] focus:bg-white focus:shadow-[0_0_0_4px_rgba(245,124,0,0.12)] disabled:opacity-60";

  const buttonClass =
    "flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#f57c00] to-[#e06b00] px-6 py-3.5 text-base font-semibold text-white shadow-[0_12px_18px_-8px_rgba(245,124,0,0.45)] transition hover:-translate-y-0.5 hover:from-[#ff8a1f] hover:to-[#f57c00] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70";

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#faf7f2] px-4 py-12 font-sans antialiased">
      <section className="w-full max-w-[460px] rounded-[32px] bg-white p-6 sm:p-10 shadow-[0_20px_40px_-12px_rgba(245,124,0,0.18),0_8px_24px_-6px_rgba(0,0,0,0.06),0_0_0_1px_rgba(245,124,0,0.08)]">

        {/* LOGO */}
        <div className="flex justify-center mb-7">
          <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-[#ff9f4b] via-[#f57c00] to-[#e06b00] shadow-[0_12px_20px_-8px_rgba(245,124,0,0.4)]">
            <span
              className="text-[2.9rem] leading-none text-white"
              style={{
                textShadow: "0 3px 6px rgba(0,0,0,0.15)",
              }}
            >
              ↻
            </span>
          </div>
        </div>

        {/* STEP INDICATOR */}
        {step !== 4 && (
          <div className="mb-8 flex items-center justify-center gap-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step >= item
                    ? "w-12 bg-[#f57c00]"
                    : "w-8 bg-[#ede8e2]"
                }`}
              />
            ))}
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h1 className="text-center text-[1.9rem] font-semibold tracking-[-0.02em] text-[#1e1e1e]">
              Forgot password?
            </h1>

            <p className="mt-2 mb-8 text-center text-[0.95rem] leading-relaxed text-[#5e5e5e]">
              Enter your registered email address to receive
              a password reset OTP.
            </p>

            <form
              onSubmit={handleForgotPassword}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[0.85rem] font-medium uppercase tracking-[0.3px] text-[#3d3d3d]"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              {error && <ErrorMessage message={error} />}

              <button
                type="submit"
                disabled={loading}
                className={buttonClass}
              >
                {loading ? "Sending OTP..." : "Send Reset OTP"}
              </button>
            </form>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h1 className="text-center text-[1.9rem] font-semibold tracking-[-0.02em] text-[#1e1e1e]">
              Verify OTP
            </h1>

            <p className="mt-2 mb-8 text-center text-[0.95rem] leading-relaxed text-[#5e5e5e]">
              Enter the OTP sent to{" "}
              <span className="font-semibold break-all text-[#f57c00]">
                {email}
              </span>
            </p>

            <form
              onSubmit={handleVerifyOtp}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="otp"
                  className="mb-2 block text-[0.85rem] font-medium uppercase tracking-[0.3px] text-[#3d3d3d]"
                >
                  Reset OTP
                </label>

                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  maxLength={6}
                  pattern="[0-9]{6}"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  disabled={loading}
                  className={`${inputClass} text-center text-2xl font-semibold tracking-[0.5rem]`}
                />
              </div>

              {error && <ErrorMessage message={error} />}

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className={buttonClass}
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setStep(1);
                  setOtp("");
                  setError("");
                }}
                className="w-full text-sm font-medium text-[#f57c00] hover:text-[#d45f00]"
              >
                Change email address
              </button>
            </form>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <h1 className="text-center text-[1.9rem] font-semibold tracking-[-0.02em] text-[#1e1e1e]">
              Create new password
            </h1>

            <p className="mt-2 mb-8 text-center text-[0.95rem] leading-relaxed text-[#5e5e5e]">
              Your OTP has been verified. Create a new secure password.
            </p>

            <form
              onSubmit={handleResetPassword}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="newPassword"
                  className="mb-2 block text-[0.85rem] font-medium uppercase tracking-[0.3px] text-[#3d3d3d]"
                >
                  New password
                </label>

                <input
                  id="newPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-[0.85rem] font-medium uppercase tracking-[0.3px] text-[#3d3d3d]"
                >
                  Confirm password
                </label>

                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              {error && <ErrorMessage message={error} />}

              <button
                type="submit"
                disabled={loading}
                className={buttonClass}
              >
                {loading ? "Resetting password..." : "Reset Password"}
              </button>
            </form>
          </>
        )}

        {/* STEP 4: SUCCESS */}
        {step === 4 && (
          <div className="py-4 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#fef7ed]">
              <svg
                className="h-10 w-10 text-[#f57c00]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h1 className="text-center text-[1.9rem] font-semibold text-[#1e1e1e]">
              Password reset!
            </h1>

            <p className="mt-3 mb-8 text-[0.95rem] leading-relaxed text-[#5e5e5e]">
              {success}
              <br />
              You can now sign in using your new password.
            </p>

            <a
              href="/login"
              className={`${buttonClass} no-underline`}
            >
              Back to Sign In
            </a>
          </div>
        )}

        {/* FOOTER */}
        {step !== 4 && (
          <>
            <div className="mt-8 flex items-center text-xs text-[#ddd5cc]">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#ede8e2] to-transparent" />
              <span className="px-3">or</span>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#ede8e2] to-transparent" />
            </div>

            <div className="mt-7 text-center text-[0.9rem]">
              <a
                href="/login"
                className="inline-flex items-center gap-1.5 font-medium text-[#f57c00] transition hover:text-[#d45f00] hover:underline hover:underline-offset-[3px]"
              >
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>

                Back to sign in
              </a>
            </div>
          </>
        )}

        <p className="mt-4 text-center text-xs text-[#aaa29a]">
          Secure password reset powered by LiaisonBank
        </p>
      </section>
    </main>
  );
}

// ERROR MESSAGE COMPONENT
function ErrorMessage({ message }) {
  return (
    <p
      role="alert"
      className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-600"
    >
      {message}
    </p>
  );
}
