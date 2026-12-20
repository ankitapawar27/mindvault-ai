"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Mail,
  MailCheck,
  CircleAlert,
  LoaderCircle,
  RefreshCw,
  Clock,
} from "lucide-react";

import AuthLayout from "@/components/auth/AuthLayout";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Resend countdown
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  // Send password reset email
  async function sendResetEmail() {
    if (isLoading || countdown > 0) return;

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();

      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim().toLowerCase(),
          {
            redirectTo:
              `${window.location.origin}/auth/callback?type=recovery`,
          }
        );

      if (error) {
        if (error.status === 429) {
          setError(
            "Too many requests. Please wait before trying again."
          );

          setCountdown(60);
        } else {
          setError(error.message);
        }

        return;
      }

      setEmailSent(true);
      setCountdown(60);

    } catch {
      setError(
        "Unable to send reset email. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    void sendResetEmail();
  }

  return (
    <AuthLayout>
      <div className="w-full">
        {!emailSent ? (
          <>
            {/* Key icon */}
            <div
              className="mx-auto mb-6 flex h-16 w-16
              items-center justify-center rounded-2xl
              border border-purple-400/20
              bg-purple-500/10
              shadow-lg shadow-purple-500/10"
            >
              <KeyRound
                size={30}
                className="text-purple-400"
              />
            </div>

            {/* Heading */}
            <div className="mb-7 text-center">
              <h1
                className="text-3xl font-bold
                tracking-tight text-white"
              >
                Forgot password?
              </h1>

              <p
                className="mt-3 text-sm
                leading-6 text-slate-400"
              >
                Enter your registered email address
                and we&apos;ll send you a link to
                reset your password.
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-center
                gap-3 rounded-xl
                border border-red-500/20
                bg-red-500/10 px-4 py-3
                text-sm text-red-300"
              >
                <CircleAlert
                  size={18}
                  className="shrink-0"
                />

                <span>{error}</span>
              </div>
            )}

            {/* Forgot password form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm
                  font-medium text-slate-200"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="pointer-events-none
                    absolute left-4 top-1/2
                    -translate-y-1/2 text-slate-500"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    disabled={isLoading}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your registered email"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl
                    border border-white/10
                    bg-white/5 py-3.5 pl-11 pr-4
                    text-sm text-white outline-none
                    transition-all duration-300
                    placeholder:text-slate-500
                    focus:border-purple-500
                    focus:ring-4
                    focus:ring-purple-500/10"
                  />
                </div>
              </div>

              {/* Send reset link */}
              <button
                type="submit"
                disabled={isLoading || countdown > 0}
                className="group flex w-full
                cursor-pointer items-center
                justify-center gap-2 rounded-xl
                bg-linear-to-r from-purple-500
                to-violet-700 py-3.5
                text-sm font-semibold text-white
                shadow-lg shadow-purple-900/25
                transition-all duration-300
                enabled:hover:-translate-y-0.5
                enabled:hover:brightness-110
                disabled:cursor-not-allowed
                disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                    />

                    Sending reset link...
                  </>
                ) : countdown > 0 ? (
                  <>
                    <Clock size={18} />
                    Try again in {countdown}s
                  </>
                ) : (
                  <>
                    Send reset link

                    <ArrowRight
                      size={18}
                      className="transition-transform
                      duration-300
                      group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <>
            {/* Email confirmation */}
            <div className="text-center">
              <div
                className="mx-auto mb-6 flex h-16 w-16
                items-center justify-center
                rounded-2xl border
                border-purple-400/20
                bg-purple-500/10"
              >
                <MailCheck
                  size={32}
                  className="text-purple-400"
                />
              </div>

              <h1
                className="text-3xl font-bold
                tracking-tight text-white"
              >
                Check your email
              </h1>

              <p
                className="mt-4 text-sm
                leading-6 text-slate-400"
              >
                If an account exists for this email,
                a password reset link will be sent to
              </p>

              <p
                className="mt-2 wrap-anywhere
                text-sm font-semibold text-purple-400"
              >
                {email}
              </p>

              <p
                className="mt-5 text-sm
                leading-6 text-slate-400"
              >
                Follow the instructions in your email
                to create a new password.
              </p>

              {/* Error message */}
              {error && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl
                  border border-red-500/20
                  bg-red-500/10 p-3
                  text-sm text-red-300"
                >
                  {error}
                </div>
              )}

              {/* Resend button */}
              <button
                type="button"
                onClick={sendResetEmail}
                disabled={countdown > 0 || isLoading}
                className="mt-6 flex w-full
                cursor-pointer items-center
                justify-center gap-2 rounded-xl
                border border-purple-400/20
                bg-purple-500/10 py-3.5
                text-sm font-medium text-purple-300
                transition-all duration-300
                enabled:hover:bg-purple-500/20
                disabled:cursor-not-allowed
                disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                    />

                    Sending...
                  </>
                ) : countdown > 0 ? (
                  <>
                    <Clock size={18} />

                    Resend in {countdown}s
                  </>
                ) : (
                  <>
                    <RefreshCw size={18} />

                    Resend reset link
                  </>
                )}
              </button>

              {/* Change email */}
              <button
                type="button"
                disabled={isLoading}
                onClick={() => {
                  setEmailSent(false);
                  setError("");
                  setEmail("");
                }}
                className="mt-5 cursor-pointer
                text-sm text-slate-400
                transition-colors duration-300
                hover:text-white"
              >
                Use a different email
              </button>
            </div>
          </>
        )}

        {/* Back to login */}
        <div
          className="mt-7 border-t
          border-white/10 pt-6"
        >
          <Link
            href="/login"
            className="group flex items-center
            justify-center gap-2 text-sm
            font-medium text-slate-400
            transition-colors duration-300
            hover:text-purple-400"
          >
            <ArrowLeft
              size={17}
              className="transition-transform
              duration-300
              group-hover:-translate-x-1"
            />

            Back to login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}