"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Mail,
  MailCheck,
  CircleAlert,
} from "lucide-react";

import AuthLayout from "@/components/auth/AuthLayout";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    // Temporary UI preview.
    // Supabase integration will be added in Step 14.
    setShowPreview(true);
  }

  return (
    <AuthLayout>
      <div className="w-full">
        {!showPreview ? (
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
                No worries! Enter your registered email
                address and we'll send you a link to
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
                <CircleAlert size={18} />
                {error}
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

              {/* Reset link button */}
              <button
                type="submit"
                className="group flex w-full
                cursor-pointer items-center
                justify-center gap-2 rounded-xl
                bg-linear-to-r from-purple-500
                to-violet-700 py-3.5
                text-sm font-semibold text-white
                shadow-lg shadow-purple-900/25
                transition-all duration-300
                hover:-translate-y-0.5
                hover:shadow-xl
                hover:shadow-purple-700/30
                hover:brightness-110"
              >
                Send reset link

                <ArrowRight
                  size={18}
                  className="transition-transform
                  duration-300
                  group-hover:translate-x-1"
                />
              </button>
            </form>
          </>
        ) : (
          <>
            {/* Email confirmation preview */}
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
                Your password reset link will be sent to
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
                Follow the instructions in the email
                to create a new password.
              </p>

              <p
                className="mt-4 rounded-xl
                border border-amber-400/20
                bg-amber-400/5 p-3
                text-xs text-amber-300"
              >
                Preview mode — No email has been sent yet.
              </p>

              {/* Resend email */}
              <div className="mt-6">
                <p className="text-sm text-slate-400">
                  Didn't receive the email?{" "}

                  <button
                    type="button"
                    disabled
                    className="font-semibold
                    text-purple-400
                    disabled:cursor-not-allowed"
                  >
                    Resend email
                  </button>
                </p>
              </div>

              {/* Change email */}
              <button
                type="button"
                onClick={() => {
                  setShowPreview(false);
                  setError("");
                }}
                className="mt-4 cursor-pointer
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